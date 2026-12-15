"""Geometry and picking checks for the locally generated models and 2D fallback."""
import ast
import re
import json
import os
from pathlib import Path
import struct
import numpy as np
from PIL import Image

repo = Path(os.getenv('REPO', '../neuroanatomy'))
raw = (repo / 'public/brain.glb').read_bytes()
end = 20 + struct.unpack_from('<I', raw, 12)[0]
scene = json.loads(raw[20:end])
parcels = json.loads((repo / 'src/parcels.json').read_text())
labels = np.fromfile(repo / 'public/parcels.bin', np.uint8)

def decode(idx):
    a = scene['accessors'][idx]
    v = scene['bufferViews'][a['bufferView']]
    buf = raw[end + 8 + v['byteOffset']:][:v['byteLength']]
    return np.frombuffer(buf, dtype={5126: '<f4', 5123: '<u2'}[a['componentType']]).reshape(a['count'], -1)

def mesh(name):
    p = next(m for m in scene['meshes'] if m['name'] == name)['primitives'][0]
    return decode(p['attributes']['POSITION']), decode(p['indices']).reshape(-1, 3)

def verify_source():
    vertices = np.concatenate([mesh(m['name'])[0] for m in scene['meshes']])
    model = Path(os.getenv('EYES','eyes.js')).read_text()
    def coordinates(pattern):
        return ast.literal_eval(re.search(pattern, model).group(1))
    origin = coordinates(r'const centre = (\[.*?\])')
    radius = coordinates(r'limbus = [\d.]+, radius = ([\d.]+)')
    nerve_root = coordinates(r'const nerveCentres=(\[\[.+?\]\])')[0]
    lgn = coordinates(r'lgn:(\[.*?\])')
    ends = [coordinates(r'const ends=side>0\?(\[\[.+?\]\])'), coordinates(r'\n +:(\[\[.+?\]\])')]
    for suffix, sign, targets in zip(['_L', '_R'], [1, -1], ends):
        centre = np.multiply(origin, [1, 1, sign])
        nerve = np.multiply(nerve_root, [1, 1, sign])
        clearance = np.linalg.norm(vertices - centre, axis=1).min() - radius
        assert clearance > 0
        assert np.linalg.norm(np.subtract(nerve, centre)) < radius
        print('Eye', suffix, 'nearest brain vertex minus globe radius', round(float(clearance), 3))
        thalamus, _ = mesh('thalamus' + suffix)
        d = np.linalg.norm((thalamus - np.multiply(lgn, [1, 1, sign])) / [4.3, 2.7, 3.1], axis=1)
        assert (d < 1).any()
        print('LGN', suffix, 'contacts', int((d < 1).sum()), 'thalamus vertices')
        name = 'occipital' + suffix
        p = parcels['meshes'][name]
        ids = labels[p['offset']:p['offset']+p['count']]
        v, f = mesh(name)
        centres = v[f[ids == parcels['ids'].index('pericalcarine')]].mean(axis=1)
        distances = [np.linalg.norm(centres - [x, y, z * sign], axis=1).min() for x, y, z in targets]
        assert max(distances) < .1
        print('Radiation', suffix, 'max distance to pericalcarine face centre', round(float(max(distances)), 4))

def verify_fallback():
    coords = json.loads(Path('eyes.json').read_text())
    ids = 'eye optic chiasm tract lgn radiation iris cornea lens retina disc'.split()
    for mode, expected in [('cut', {1, 2, 7, 8, 9, 10, 11}), ('path', set(range(1, 7)))]:
        target = Image.open(mode + '.webp').convert('RGBA')
        mask = Image.open(mode + '-map.png').convert('L')
        assert target.size == mask.size == (900, 800)
        assert set(np.unique(mask)) == expected | {0}
        assert len(coords[mode]) == len(expected)
        for key, (x, y) in coords[mode].items():
            pixel = (int(mask.width * x / 100), int(mask.height * y / 100))
            assert mask.getpixel(pixel) == ids.index(key) + 1, key
            assert target.getpixel(pixel)[3] > 0, key
        print(mode, len(expected), 'distinct pickable IDs, all anchor points verified')

if __name__ == '__main__':
    verify_source()
    verify_fallback()
