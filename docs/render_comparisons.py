"""Create the 24 paired views and matching hit maps in the current directory.
Run npm run dev in the repository. Supply its URL as the first argument.
Python dependencies: Playwright and Pillow. Set CHROMIUM to a Chromium binary.
"""
from base64 import b64decode
from io import BytesIO
from itertools import permutations
import os
from pathlib import Path
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

# Instrument only the local renderer in this browser, never the published app.
CAPTURE = """
window.captureGroups = (diff,group,reference)=>{
  Object.assign(view,{diff,group,reference})
  previousRender=null
  draw()
  const image=canvas.toDataURL('image/webp',.93).split(',')[1]
  const hidden=[],colored=[]
  world.traverse(m=>{
    if(!m.isMesh||!m.visible)return
    if(diffPart(key(m))&&!m.shaded?.transparent){
      colored.push(m)
      m.material=idMaterials[key(m)]
    }else{hidden.push(m);m.visible=false}
  })
  renderer.setRenderTarget(idTarget)
  renderer.render(world,camera)
  renderer.readRenderTargetPixels(idTarget,0,0,sampleW,sampleH,sample)
  renderer.setRenderTarget(null)
  for(const m of hidden)m.visible=true
  for(const m of colored)m.material=m.shaded
  return [image,sampleW,sampleH,Array.from(sample.filter((_,i)=>i%4===0))]
}
"""

def setup(route):
    res = route.fetch()
    route.fulfill(response=res, body=res.text() + '\n' + CAPTURE)

with sync_playwright() as session:
    chromium = session.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"),
                                       args=["--enable-unsafe-swiftshader"])
    page = chromium.new_page(viewport={"width": 1330, "height": 810}, reduced_motion="reduce")
    page.route("**/src/brain.js*", setup)
    page.goto(sys.argv[1])
    page.wait_for_selector(".tag")
    page.click('[for=group-tw]')
    page.click('[data-action=diff]')
    page.add_style_tag(content='#scene{height:640px!important;width:720px!important}')
    page.wait_for_function("document.querySelector('#brain').width===720")
    for kind in ("deep", "area"):
        for group, ref in permutations(("cw", "cm", "tw", "tm"), 2):
            name = f"diff-{kind}-{group}-{ref}"
            img, width, height, ids = page.evaluate("args=>captureGroups(...args)", [kind, group, ref])
            raw = b64decode(img)
            assert len(set(ids)) > 1 and Image.open(BytesIO(raw)).size == (720, 640)
            Path(name + ".webp").write_bytes(raw)
            mask = Image.frombytes("L", (width, height), bytes(ids)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            # Store exact red IDs. Do not allow grayscale color correction.
            empty = Image.new("L", mask.size)
            rgb = Image.merge("RGB", (mask, empty, empty))
            rgb.save(name + "-map.png")
            print(name, sorted(set(ids)))
    chromium.close()
