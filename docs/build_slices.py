"""Build the teaching slices from the same public template as build_brain.py.

Usage: python build_slices.py /path/to/fsaverage.zip
Needs nibabel, numpy and Pillow. Writes slices.png to the current directory.
The PNG is a lossless data texture. Red stores T1, green stores aseg.
"""

from pathlib import Path
from tempfile import TemporaryDirectory
import hashlib
import sys
import zipfile

from PIL import Image
import numpy as np
import nibabel as nib

SHA256 = "17b579e5102c75ce1b8b6a1194abdee9ee75aea5bcac33ad77acf3d77b232c16"
AFFINE = np.array([[-1, 0, 0, 128], [0, 0, 1, -128], [0, -1, 0, 128], [0, 0, 0, 1]])
EDGE = 192
COLS = 12
ROWS = 10


def load_data(path):
    assert hashlib.sha256(path.read_bytes()).hexdigest() == SHA256
    result = []
    with TemporaryDirectory() as tmp, zipfile.ZipFile(path) as z:
        for name in ("T1", "aseg"):
            source = z.extract(f"fsaverage/mri/{name}.mgz", tmp)
            img = nib.load(source)
            assert img.shape == (256, 256, 256)
            np.testing.assert_array_equal(img.header.get_vox2ras_tkr(), AFFINE)
            arr = np.asarray(img.dataobj)
            assert np.min(arr) >= 0 and np.max(arr) <= 255
            arr8 = arr.astype(np.uint8)
            assert np.array_equal(arr8, arr)
            result.append(arr8)
    return result


def frames(a):
    # Voxel coordinates (i,j,k) increase towards left, inferior, anterior.
    # Axial from below. Columns go right to left, rows anterior to posterior.
    for j in range(188, 51, -4):
        yield a[32:224, j, 207:15:-1].T
    # Coronal from the front. Rows superior to inferior.
    for k in range(196, 23, -4):
        yield a[32:224, 28:220, k].T
    # Sagittal from patient's left. Columns anterior to posterior.
    for i in range(60, 197, 4):
        yield a[i, 28:220, 207:15:-1]


def build(path):
    t1, aseg = load_data(path)
    data = np.zeros((ROWS * EDGE, COLS * EDGE, 3), np.uint8)
    for n, (gray, ids) in enumerate(zip(frames(t1), frames(aseg), strict=True)):
        y, x = (n // COLS) * EDGE, (n % COLS) * EDGE
        tile = data[y : y + EDGE, x : x + EDGE]
        tile[:, :, 0] = gray
        tile[:, :, 1] = ids
        assert ids.any()
        assert not ids[[0, -1], :].any() and not ids[:, [0, -1]].any()
    assert n + 1 == 114
    assert set(np.unique(data[..., 1])) == set(np.unique(aseg))
    Image.fromarray(data).save("slices.png", compress_level=9)
    np.testing.assert_array_equal(np.asarray(Image.open("slices.png")), data)
    print("114 frames, 43 nonzero FreeSurfer labels, lossless PNG")


if __name__ == "__main__":
    build(Path(sys.argv[1]))
