"""Raycast 2D fallback images and exact picking masks from the local brain.glb.

Usage: python render_brain.py path/to/src/atlas.js
Requires Pillow, numpy, scipy and embreex. Inputs must follow build_brain.py.
The grayscale maps contain 0 outside the brain, and 1 + region index elsewhere.
"""

import sys
import os, numpy as np, json, struct
from pathlib import Path
from PIL import Image
from embreex import rtcore_scene as ec
from embreex.mesh_construction import TriangleMesh

raw = Path(os.getenv("MODEL", "brain.glb")).read_bytes()
end = 20 + struct.unpack_from("<I", raw, 12)[0]
g = json.loads(raw[20:end])


def dec(i):
    a = g["accessors"][i]
    v = g["bufferViews"][a["bufferView"]]
    arr = np.frombuffer(
        raw[end + 8 + v["byteOffset"] : end + 8 + v["byteOffset"] + v["byteLength"]],
        dtype={5126: "<f4", 5121: "u1", 5123: "<u2"}[a["componentType"]],
    ).reshape((a["count"], -1))
    if a.get("normalized"):
        arr = arr / 255
    return arr


def norm(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-8)


import re

src = Path(sys.argv[1]).read_text(encoding="utf-8")
pal = dict(
    re.findall(
        r"([a-z]+)\s*:\s*area\(\s*[^,]+,[^,]+,\s*['\"]#([a-fA-F0-9]{6})['\"]", src
    )
)
pal["basal"] = pal["striatum"]
print(pal)
assert len(pal) == 14
meshes = []
for m in g["meshes"]:
    prim = m["primitives"][0]
    name = m["name"]
    v, n, c = [dec(prim["attributes"][k]) for k in ["POSITION", "NORMAL", "COLOR_0"]]
    f = dec(prim["indices"]).reshape(-1, 3).astype(np.int32)
    color = np.array(list(bytes.fromhex(pal[name.split("_")[0]]))) / 255
    meshes.append((name, v, n, f, c[:, :3] * color**2.2))
    print(
        name, len(v), f.shape, v.min(0).round(1), v.max(0).round(1), v.mean(0).round(1)
    )


def draw(yaw, pitch, file="view.png", width=900, height=800, span=200, mode="all"):
    scene = ec.EmbreeScene()
    items = []
    names = []
    for name, v, n, f, c in meshes:
        if mode == "left" and name.endswith("_L"):
            continue
        if mode == "deep" and name.split("_")[0] in (
            "frontal",
            "temporal",
            "parietal",
            "occipital",
            "cerebellum",
            "brainstem",
            "insula",
        ):
            continue
        if mode == "deep" and name == "cingulate_L":
            continue
        v = v - np.array([-9, 1, 0] if mode == "deep" else [0, 0, 0], dtype=np.float32)
        tri = TriangleMesh(scene, v, f)
        items.append((tri, v, n, f, c))
        names.append(name.split("_")[0].replace("basal", "striatum"))
    y, p = np.deg2rad([yaw, pitch])
    axis_z = np.array([np.sin(y) * np.cos(p), np.sin(p), np.cos(y) * np.cos(p)])
    axis_x = np.array([np.cos(y), 0, -np.sin(y)])
    axis_y = np.cross(axis_z, axis_x)
    iy, ix = np.mgrid[:height, :width]
    orig = (
        (ix.ravel()[:, None] - width * 0.5) * span / width * axis_x
        - (iy.ravel()[:, None] - height * 0.5) * span / width * axis_y
        + axis_z * 300
    )
    rays = np.repeat(-axis_z[None], len(orig), axis=0)
    hits = scene.run(orig.astype("f"), rays.astype("f"), output=1)
    image = np.full_like(orig, 0.15**2.2)
    for i, (_, v, n, f, c) in enumerate(items):
        m = hits["geomID"] == i
        tri = f[hits["primID"][m]]
        u = hits["u"][m]
        w = hits["v"][m]
        b = np.stack([1 - u - w, u, w], 1)[:, None, :]
        N = norm((b @ n[tri])[:, 0])
        albedo = (b @ c[tri])[:, 0]
        key = norm(-axis_x * 0.72 + axis_y * 0.9 + axis_z)
        light = (
            0.33
            + 0.85 * np.clip(N @ key, 0, 1)
            + 0.28 * np.clip(N @ (axis_z * 0.25 + axis_x), 0, 1)
        )
        image[m] = (
            albedo * light[:, None]
            + (0.2 * np.clip(N @ norm(key + axis_z), 0, 1) ** 25)[:, None]
        )
    rgb = np.clip(255 * image.reshape(height, width, 3) ** (1 / 2.2), 0, 255).astype(
        "u1"
    )
    alpha = (255 * (hits["geomID"].reshape(height, width) != -1)).astype("u1")
    render = Image.fromarray(np.dstack((rgb, alpha))).resize(
        (width // 2, height // 2), Image.Resampling.LANCZOS
    )
    render.save(file, quality=93, method=6)

    from scipy.ndimage import distance_transform_edt

    mask = np.zeros((height, width), dtype=np.uint8)
    ids = hits["geomID"].reshape(height, width)
    for i, name in enumerate(names):
        mask[ids == i] = list(pal).index(name) + 1
    Image.fromarray(mask[::6, ::6]).save(
        file.replace(".webp", "-map.png"), optimize=True
    )
    positions = {}
    for num in np.unique(mask):
        if not num:
            continue
        d = distance_transform_edt(mask[::4, ::4] == num)
        y, x = np.unravel_index(d.argmax(), d.shape)
        positions[list(pal)[num - 1]] = [
            round(400 * x / width, 1),
            round(400 * y / height, 1),
        ]
    Path(file.replace(".webp", ".json")).write_text(json.dumps(positions, indent=2))


draw(-8, 6, "lateral.webp", 2160, 1920, 190)
draw(9, -10, "deep.webp", 2160, 1920, 122, mode="deep")
draw(0, 0, "medial.webp", 2160, 1920, 190, mode="left")
