"""Regenerate whole and whole-split WebPs, PNG pick maps and label JSON files.

All six assets are written to the current directory.

Run npm ci in the app. Install numpy, scipy, Pillow and playwright in a Python
environment, then install the Playwright Chromium browser with
python -m playwright install chromium or set CHROMIUM to an installed binary.

Usage: python /path/to/docs/render_whole.py /path/to/neuroanatomy
The model, shaders and scene come from a temporary copy of the app.
"""

from base64 import b64decode
from io import BytesIO
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
from scipy.ndimage import distance_transform_edt

# Use the app's actual materials, preset, camera, mesh visibility and IDs.
# Adjust orthographic framing only, leaving a small transparent margin.
CAPTURE = """
export async function capture() {
  await start(()=>{},()=>{})
  if (view.flat || !ready) throw new Error('WebGL 2 renderer required')
  const width=1080, height=960
  w=width*2; h=height*2
  renderer.setPixelRatio(1)
  renderer.setSize(w,h,false)
  view.tags=false
  stopSignals()
  return [captureLayer(false),captureLayer(true)]
}

function captureLayer(split) {
  const width=1080, height=960
  view.split=split
  previousRender=null
  setView('oblique')
  if(spread!==Number(split)||!eyes.root.visible)throw new Error('Unexpected eye or spread state')
  const visible=visibleMeshes()
  const bounds=new T.Box3(), v=new T.Vector3(), transform=new T.Matrix4()
  for(const m of visible){
    const geom=m.geometry, xyz=geom.attributes.position
    transform.multiplyMatrices(camera.matrixWorldInverse,m.matrixWorld)
    for(let i=0;i<xyz.count;i++){
      v.fromBufferAttribute(xyz,i).applyMatrix4(transform)
      bounds.expandByPoint(v)
    }
  }
  const size=bounds.getSize(new T.Vector3()), center=bounds.getCenter(new T.Vector3())
  const scale=Math.max(size.x/width,size.y/height)*1.065
  camera.left=center.x-width*scale/2;camera.right=center.x+width*scale/2
  camera.top=center.y+height*scale/2;camera.bottom=center.y-height*scale/2
  camera.updateProjectionMatrix()
  renderer.render(world,camera)
  const image=canvas.toDataURL('image/png')
  const eyeXY=[1,-1].map(side=>{
    const eye=new T.Vector3().fromArray(eyes.anchors.eye)
    eye.z*=side
    eye.applyMatrix4(eyes.root.matrixWorld).project(camera)
    return [(eye.x+1)*width/2,(1-eye.y)*height/2]
  })
  // The WebGL target is linear with no multisampling. Never gamma-correct IDs.
  const target=new T.WebGLRenderTarget(width,height)
  const bytes=new Uint8Array(width*height*4)
  for(const m of visible)m.material=idMaterials[key(m)]
  renderer.setRenderTarget(target)
  renderer.render(world,camera)
  renderer.readRenderTargetPixels(target,0,0,width,height,bytes)
  renderer.setRenderTarget(null)
  for(const m of visible)m.material=m.shaded
  target.dispose()
  // WebGL reads bottom-up, whereas the PNG origin is at the top left.
  const map=document.createElement('canvas')
  map.width=width; map.height=height
  const ctx=map.getContext('2d'), raw=ctx.createImageData(width,height)
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=(y*width+x)*4
    raw.data[i]=bytes[((height-1-y)*width+x)*4]
    raw.data[i+3]=255
  }
  ctx.putImageData(raw,0,0)
  return {image, map:map.toDataURL('image/png'), indices, eyeXY, yaw, pitch, split}
}
"""
SERVER = """
import {createServer} from 'vite'
const server=await createServer({
  configFile:false,cacheDir:'./cache',logLevel:'error',
  server:{host:'127.0.0.1',port:0,hmr:false}
})
await server.listen()
console.log(server.resolvedUrls.local[0])
"""
PAGE = """
<link rel="icon" href="data:,">
<div id="scene" style="width:1080px;height:960px">
<canvas id="brain"></canvas><svg id="leaders"></svg>
<div id="labels"></div><div id="load"></div></div>
"""


def capture(project):
    with TemporaryDirectory(prefix="atlas-render-", dir=Path.cwd()) as tmp:
        folder = Path(tmp)
        shutil.copytree(project / "src", folder / "src")
        (folder / "node_modules").symlink_to(
            project / "node_modules", target_is_directory=True
        )
        (folder / "public").mkdir()
        for name in ("brain.glb", "volumes.glb", "parcels.bin"):
            shutil.copyfile(project / "public" / name, folder / "public" / name)
        for layer in ("whole", "whole-split"):
            coords = folder / "src" / (layer + ".json")
            if not coords.exists():
                coords.write_text("{}")
        with (folder / "src/brain.js").open("a", encoding="utf-8") as fp:
            fp.write(CAPTURE)
        (folder / "serve.mjs").write_text(SERVER)
        (folder / "index.html").write_text(PAGE)
        server = subprocess.Popen(
            ["node", "serve.mjs"], cwd=folder, stdout=subprocess.PIPE, text=True
        )
        try:
            url = server.stdout.readline().strip()
            assert url.startswith("http://127.0.0.1:"), url
            with sync_playwright() as p:
                browser = p.chromium.launch(
                    executable_path=os.getenv("CHROMIUM"),
                    args=["--enable-unsafe-swiftshader"],
                )
                page = browser.new_page(reduced_motion="reduce", device_scale_factor=1)
                page.on(
                    "console",
                    lambda m: print(m.text) if m.type in ("warning", "error") else None,
                )
                page.goto(url)
                result = page.evaluate(
                    "async()=> (await import('/src/brain.js')).capture()"
                )
                browser.close()
                return result
        finally:
            server.terminate()
            server.wait(timeout=15)


def decode(url):
    return Image.open(BytesIO(b64decode(url.split(",", 1)[1])))


def save(result):
    layer = "whole-split" if result["split"] else "whole"
    ids = result["indices"]
    assert np.allclose([result["yaw"], result["pitch"]], [-0.74, -0.07])
    print(layer)
    print("Yaw and pitch", result["yaw"], result["pitch"])
    mask = decode(result["map"]).getchannel("R")
    image = decode(result["image"]).resize(mask.size, Image.Resampling.LANCZOS)
    assert mask.size == (1080, 960)
    labels = np.array(mask)
    assert labels.max() <= len(ids)
    assert not labels[[0, -1], :].any() and not labels[:, [0, -1]].any()
    assert np.mean((np.array(image.getchannel("A")) > 127) == (labels != 0)) > 0.995
    width, height = mask.size
    positions = {}
    for code in np.unique(labels):
        if not code:
            continue
        key = ids[code - 1]
        dist = distance_transform_edt(labels == code)
        if key == "eye":
            for x, y in result["eyeXY"]:
                assert dist[int(y), int(x)] > 16, "Occluded eye"
            x, y = map(int, result["eyeXY"][1])
        else:
            y, x = np.unravel_index(dist.argmax(), dist.shape)
        if dist[y, x] < 4:
            continue
        pos = [round(100 * (x + 0.5) / width, 2), round(100 * (y + 0.5) / height, 2)]
        assert labels[int(pos[1] * height / 100), int(pos[0] * width / 100)] == code
        positions[key] = pos
        print(key, code, round(dist[y, x]), pos)
    assert {
        "frontal",
        "parietal",
        "occipital",
        "temporal",
        "cerebellum",
        "brainstem",
        "eye",
    } <= positions.keys()
    image.save(layer + ".webp", quality=95, method=6)
    mask.save(layer + "-map.png", optimize=True)
    Path(layer + ".json").write_text(json.dumps(positions, indent=2) + "\n")


if __name__ == "__main__":
    whole, split = capture(Path(sys.argv[1]).resolve())
    assert whole["indices"] == split["indices"] and whole["map"] != split["map"]
    save(whole)
    save(split)
