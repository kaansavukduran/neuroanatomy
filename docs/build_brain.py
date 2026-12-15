"""Produce a compact derivative of fsaverage, for visual education only.
Run using Python 3 with NumPy, SciPy, nibabel, scikit-image, embreex, fast-simplification.
This script obtains only the pial surfaces, DK labels and aseg it needs.
Default: build brain.glb using the checked fsaverage archive.
Optional: python build_brain.py --volumes fsaverage/mri/aseg.mgz
Produce volumes.glb and volumes.json in brain.glb coordinates from the same aseg.
"""

from pathlib import Path
import argparse, hashlib, json, struct, zipfile, subprocess
import numpy as np
from nibabel import load, freesurfer as fs, affines
from scipy import ndimage, sparse
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
from fast_simplification import simplify
from embreex import rtcore_scene as ec
from embreex.mesh_construction import TriangleMesh

SRC = "https://github.com/mne-tools/mne-data/releases/download/fsaverage-1.1/fsaverage-root.zip"
SHA = "17b579e5102c75ce1b8b6a1194abdee9ee75aea5bcac33ad77acf3d77b232c16"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--volumes", type=Path, metavar="ASEG", help="Build only the 10 comparison surfaces.")
args = parser.parse_args()

if args.volumes:
    if hashlib.sha256(args.volumes.read_bytes()).hexdigest() != (
        "b55ef817e5e5bd1a3d76d4a2305283eef16fbff199ead3d840dd4b0fa8205e48"
    ):
        raise ValueError("Expected the fsaverage/mri/aseg.mgz used to generate brain.glb")
else:
    archive = Path("fsaverage.zip")
    if not archive.exists():
        subprocess.run(["curl", "-fL", SRC, "-o", str(archive)], check=True)
    if hashlib.sha256(archive.read_bytes()).hexdigest() != SHA:
        raise ValueError("fsaverage archive checksum mismatch")
    with zipfile.ZipFile(archive) as z:
        for path in ["mri/aseg.mgz"] + [
            path for h in "lr" for path in [f"surf/{h}h.pial", f"label/{h}h.aparc.annot"]
        ]:
            z.extract("fsaverage/" + path)

# Desikan–Killiany parcellation grouped for this teaching surface.
DK = {
    "frontal": "caudalmiddlefrontal lateralorbitofrontal medialorbitofrontal paracentral parsopercularis parsorbitalis parstriangularis precentral rostralmiddlefrontal superiorfrontal frontalpole",
    "parietal": "inferiorparietal postcentral precuneus superiorparietal supramarginal",
    "temporal": "bankssts entorhinal fusiform inferiortemporal middletemporal parahippocampal superiortemporal temporalpole transversetemporal",
    "occipital": "cuneus lateraloccipital lingual pericalcarine",
    "cingulate": "caudalanteriorcingulate isthmuscingulate posteriorcingulate rostralanteriorcingulate",
    "insula": "insula",
}
ASEG = {
    "cerebellum": ([7, 8], [46, 47], 17500),
    "thalamus": ([10], [49], 2800),
    "hippocampus": ([17], [53], 3300),
    "amygdala": ([18], [54], 1600),
    "basal": ([11, 12, 13, 26], [50, 51, 52, 58], 5000),
    "brainstem": ([16], [], 6100),
    "callosum": ([251, 252, 253, 254, 255], [], 3800),
}

if args.volumes:
    ASEG = {
        "caudate": ([11], [50], 3200),
        "putamen": ([12], [51], 3000),
        **{k: ASEG[k] for k in ("thalamus", "hippocampus", "amygdala")},
    }


def volume_record(v, n, f):
    """Validate orientable, closed surfaces and measure the final float32 mesh."""
    f = f.astype(np.int32).reshape(-1, 3)
    edges = np.stack([f.ravel(), np.roll(f, -1, 1).ravel()], axis=1)
    pairs, cnt = np.unique(np.sort(edges, axis=1), axis=0, return_counts=True)
    if np.any(cnt != 2) or len(np.unique(edges, axis=0)) != len(edges):
        raise ValueError("Open edge, nonmanifold edge or inconsistent winding")
    if len(v) - len(pairs) + len(f) != 2:
        raise ValueError("Unexpected surface topology")
    center = (v.min(0).astype(float) + v.max(0)) / 2
    a, b, c = np.moveaxis((v.astype(float) - center)[f], 1, 0)
    cross = np.cross(b - a, c - a)
    ml = float((a * cross).sum() / 6000)  # signed tetrahedra in mm³ to mL
    if ml <= 0 or np.any((cross * n[f].mean(1)).sum(1) <= 0):
        raise ValueError("Inverted or degenerate surface")
    if not np.allclose(np.linalg.norm(n, axis=1), 1, atol=1e-5):
        raise ValueError("Invalid vertex normals")
    return {"center": center.round(5).tolist(), "ml": round(ml, 5)}


def norm(v):
    return v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-8)


def average_matrix(v, f):
    s = sparse.csr_matrix(
        (np.ones(f.size), (f.ravel(), np.roll(f, 1, 1).ravel())), shape=(len(v), len(v))
    )
    a = s + s.T
    return sparse.diags(1 / np.maximum(1, np.asarray(a.sum(axis=1)).ravel())) @ a


def smooth(v, adj, t=0.45, n=1):
    for i in range(n):
        v += (adj @ v - v) * t
    return v


def normals(v, f, adj):
    v1, v2, v3 = np.moveaxis(v[f], 1, 0)
    facenorm = np.cross(v2 - v1, v3 - v1)
    n = np.zeros_like(v)
    for ids in f.T:
        np.add.at(n, ids, facenorm)
    return norm(smooth(norm(n), adj, 0.32))


def ao_bake(v, n, f, ns=48, dist=11):
    """Cosine-weighted occlusion, local neighborhood only. One surface at a time."""
    scene = ec.EmbreeScene()
    surf = TriangleMesh(
        scene, np.ascontiguousarray(v, np.float32), np.ascontiguousarray(f, np.int32)
    )
    p = np.ascontiguousarray(v + 0.08 * n, np.float32)
    axis = np.zeros_like(n)
    axis[np.arange(len(n)), np.argmin(np.abs(n), axis=1)] = 1.0
    t = norm(np.cross(n, axis))
    b = np.cross(n, t)
    occ = np.zeros(len(n))
    seed = np.random.default_rng(42).uniform(0, 2 * np.pi, len(n))
    for idx in range(ns):
        r = np.sqrt((idx + 0.5) / ns)
        phi = 2.39996322973 * idx + seed
        direction = (
            r * np.cos(phi)[:, None] * t
            + r * np.sin(phi)[:, None] * b
            + np.sqrt(1 - r * r) * n
        )
        hits = scene.run(p, np.ascontiguousarray(direction, np.float32), output=1)[
            "tfar"
        ].astype(float)
        occ += 1 - np.clip(hits / dist, 0, 1) ** 2
    return 1 - occ / ns


def smooth_borders(v, f, labels):
    """De-jag each shared label boundary while retaining vertex correspondence.
    Only slide tangentially. Reject any displacement that would invert a face.
    """
    edges = np.sort(np.stack([f.ravel(), np.roll(f, 1, axis=1).ravel()], 1), axis=1)
    cols = np.repeat(labels, 3)
    order = np.argsort(edges[:, 0] * len(v) + edges[:, 1])
    sorted_edges = edges[order]
    isolates = np.all(sorted_edges[1:] == sorted_edges[:-1], axis=1)
    i, j = order[:-1][isolates], order[1:][isolates]
    a, b = (i // 3, j // 3)
    # Replace islands one triangle wide by their local majority.
    adjface = sparse.csr_matrix((np.ones(len(a)), (a, b)), shape=(len(f), len(f)))
    adjface = adjface + adjface.T
    for _ in range(2):
        counts = adjface @ np.eye(labels.max() + 1)[labels]
        first = np.argmax(counts, 1)
        strong = counts.max(1) >= 2
        labels[strong] = first[strong]
    cuts = edges[i[labels[a] != labels[b]]]
    mat = sparse.csr_matrix((np.ones(len(cuts)), tuple(cuts.T)), shape=(len(v), len(v)))
    mat += mat.T
    degree = np.asarray(mat.sum(axis=1)).ravel()
    move = np.where(degree == 2)[0]
    j = mat[move]
    local = f[np.any(np.isin(f, move), 1)]
    n = normals(v, f, average_matrix(v, f))

    def normals_raw(w):
        a, b, c = np.moveaxis(w[local], 1, 0)
        return np.cross(b - a, c - a)

    start = normals_raw(v)
    threshold = 0.18 * np.square(start).sum(1)
    for t in [0.68, 0.54, 0.48, 0.44, 0.40]:
        shift = t * (0.5 * (j @ v) - v[move])
        shift -= n[move] * (shift * n[move]).sum(1)[:, None]
        w = v.copy()
        w[move] += shift
        for _ in range(4):
            bad = (normals_raw(w) * start).sum(1) < threshold
            if not np.any(bad):
                break
            w[local[bad]] = v[local[bad]]
        if not np.any((normals_raw(w) * start).sum(1) < threshold):
            v[:] = w
    return v


parts = []


def add(name, v, n, f, ao):
    ids, local = np.unique(f.ravel(), return_inverse=True)
    if len(ids) > 65535:
        raise ValueError("uint16 overflow")
    points = np.ascontiguousarray(v[ids][:, [1, 2, 0]] * [-1, 1, -1], dtype="<f4")
    ns = np.ascontiguousarray(n[ids][:, [1, 2, 0]] * [-1, 1, -1], dtype="<f4")
    parts.append((name, points, ns, local.astype("<u2"), np.clip(ao[ids], 0.03, 1)))
    print(
        name,
        len(ids),
        len(f),
        np.round(np.percentile(ao[ids], [0, 20, 50, 80, 100]), 2),
        flush=True,
    )


for h in ("" if args.volumes else "lr"):
    v0, f0 = fs.read_geometry(f"fsaverage/surf/{h}h.pial")
    labels, _, names = fs.read_annot(f"fsaverage/label/{h}h.aparc.annot")
    grp = {
        name: i
        for i, labels_g in enumerate(DK.values(), 1)
        for name in labels_g.split()
    }
    idx = np.array([grp.get(row.decode(), 0) for row in names] + [0])[labels]
    v, f = simplify(v0, f0.astype(np.int32), target_count=103000, agg=5)
    adj = average_matrix(v, f)
    # Majority face assignment; sparse, short smoothing only at label boundaries.
    index = idx[cKDTree(v0).query(v)[1]]
    prob = smooth(np.eye(len(DK) + 1)[index], adj, 0.60, 2)
    fidx = prob[f].sum(1).argmax(1)
    v = smooth_borders(v, f, fidx)
    n = normals(v, f, adj)
    ao = smooth(ao_bake(v, n, f), adj, 0.34)
    ao = 0.20 + 0.80 * ao**1.60
    for i, k in enumerate(DK, 1):
        add(k + "_" + h.upper(), v, n, f[fidx == i], ao)

img = load(args.volumes or "fsaverage/mri/aseg.mgz")
seg = np.asarray(img.dataobj, dtype=np.uint8)
for name, (left, right, count) in ASEG.items():
    for group, side in [(left, "_L" if right else ""), (right, "_R")]:
        if not group:
            continue
        mask = np.isin(seg, group)
        ids = np.asarray(np.nonzero(mask))
        start = ids.min(1) - 4
        end = ids.max(1) + 5
        crop = mask[tuple(slice(a, b) for a, b in zip(start, end))]
        vol = ndimage.gaussian_filter(crop.astype("f"), sigma=0.75)
        v, f, _, _ = marching_cubes(vol, 0.5)
        v = affines.apply_affine(img.header.get_vox2ras_tkr(), v + start)
        # Determine orientation from signed volume.
        if np.linalg.det(v[f]).sum() < 0:
            f = f[:, ::-1]
        if len(f) > count:
            v, f = simplify(v, np.ascontiguousarray(f), target_count=count, agg=5)
        adj = average_matrix(v, f)
        v = smooth(v, adj, 0.4, 2)
        n = normals(v, f, adj)
        ao = 0.29 + 0.71 * smooth(ao_bake(v, n, f, ns=32), adj, 0.42) ** 1.5
        add(name + side, v, n, f, ao)

# Additional short-range contact shadows in the assembled view.
# Keep most of the light when adjacent regions are hidden or separated.
all_v = np.vstack([p[1] for p in parts])
all_n = np.vstack([p[2] for p in parts])
lengths = [len(p[1]) for p in parts]
offsets = np.cumsum([0] + lengths)
all_f = np.vstack(
    [p[3].reshape(-1, 3).astype("i") + offsets[i] for i, p in enumerate(parts)]
)
combined = ao_bake(all_v, all_n, all_f, ns=48, dist=20)
combined = smooth(combined, average_matrix(all_v, all_f), 0.6, n=2)
for i, (name, v, n, f, ao) in enumerate(parts):
    col = combined[offsets[i] : offsets[i + 1]]
    ao *= 0.65 + 0.35 * col

cent = (
    np.min([p[1].min(0) for p in parts], 0) + np.max([p[1].max(0) for p in parts], 0)
) / 2
if args.volumes:
    # Full atlas bounding-box center before translation, computed by this script
    # for brain.glb SHA-256 3f4a6ff6bf5732ead639feb5e9c65d825c35653e83150e42cd47c80c5f7dd778.
    cent = np.array([17.729, 4.5892067, -0.63863754], dtype=np.float32)
    records = {}
print("cent", cent)
g = {
    "asset": {
        "version": "2.0",
        "generator": "build_brain.py • Neuroanatomy, modified fsaverage",
        "copyright": "Modified from FreeSurfer data licensed by The General Hospital Corporation (MGH). See FreeSurfer.txt.",
    },
    "scene": 0,
    "scenes": [{"nodes": list(range(len(parts)))}],
    "nodes": [],
    "meshes": [],
    "materials": [
        {
            "doubleSided": True,
            "pbrMetallicRoughness": {"metallicFactor": 0.0, "roughnessFactor": 0.73},
        }
    ],
    "bufferViews": [],
    "accessors": [],
}
buff = bytearray()


def accessor(arr, kind, ctype, target, **attrs):
    while len(buff) % 4:
        buff.append(0)
    i = len(g["bufferViews"])
    g["bufferViews"].append(
        dict(buffer=0, byteOffset=len(buff), byteLength=arr.nbytes, target=target)
    )
    g["accessors"].append(
        dict(bufferView=i, componentType=ctype, type=kind, count=len(arr), **attrs)
    )
    buff.extend(arr.tobytes())
    return i


for i, (name, v, n, f, ao) in enumerate(parts):
    v -= cent
    if args.volumes:
        records[name] = volume_record(v, n, f)
    rgba = np.repeat(np.rint(255 * ao[:, None]).astype("u1"), 4, 1)
    rgba[:, 3] = 255
    attrs = {
        "POSITION": accessor(
            v, "VEC3", 5126, 34962, min=v.min(0).tolist(), max=v.max(0).tolist()
        ),
        "NORMAL": accessor(n, "VEC3", 5126, 34962),
        "COLOR_0": accessor(rgba, "VEC4", 5121, 34962, normalized=True),
    }
    inds = accessor(f, "SCALAR", 5123, 34963)
    g["nodes"].append(dict(name=name, mesh=i))
    g["meshes"].append(
        dict(name=name, primitives=[dict(attributes=attrs, indices=inds, material=0)])
    )
while len(buff) % 4:
    buff.append(0)
g["buffers"] = [dict(byteLength=len(buff))]
header = json.dumps(g, separators=(",", ":")).encode("utf8")
header += b" " * (-len(header) % 4)
with open("volumes.glb" if args.volumes else "brain.glb", "wb") as out:
    out.write(
        struct.pack(
            "<4sIII4s", b"glTF", 2, len(header) + len(buff) + 28, len(header), b"JSON"
        )
    )
    out.write(header)
    out.write(struct.pack("<I4s", len(buff), b"BIN\0"))
    out.write(buff)

if args.volumes:
    Path("volumes.json").write_text(json.dumps(records, indent=2) + "\n", encoding="utf8")
