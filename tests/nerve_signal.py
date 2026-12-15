"""Measure the rendered signal against the nerve during each camera change.
Run a preview server first. Requires Python Playwright and Chromium.
"""
import os
from playwright.sync_api import sync_playwright

BASE = os.getenv("BASE", "http://127.0.0.1:4277/")
# Drive the browser's frame callbacks without depending on GPU or CI speed.
# A camera change is deliberately queued after the signal requests a frame.
CHECK = r"""drag => {
 const canvas = document.querySelector('#body3d')
 const button = key => document.querySelector('[data-body="'+key+'"]')
 const pulse = document.querySelector('.pulse')
 const clock = performance.now(), queue = new Map()
 const original = [window.requestAnimationFrame, window.cancelAnimationFrame]
 let serial = 0
 window.requestAnimationFrame = fn => {queue.set(++serial,fn);return serial}
 window.cancelAnimationFrame = n => queue.delete(n)
 const errors = [], positions = [], paths = new Set()
 function frame(ms) {
   const list = Array.from(queue.values())
   queue.clear()
   list.forEach(fn=>fn(clock+ms))
 }
 function measure() {
   // Centre of the visible light, in the coordinates of the painted white line.
   const r = pulse.getBoundingClientRect()
   if(!r.width || !r.height)throw Error('Signal disappeared')
   const line = document.querySelector('.nerve-lines path[stroke-width="1.55"]')
   const p = new DOMPoint(r.x+r.width/2,r.y+r.height/2).matrixTransform(line.getScreenCTM().inverse())
   positions.push([p.x,p.y])
   const path = line.getAttribute('d')
   paths.add(path)
   let min = Infinity
   for(const branch of path.split('M').slice(1)){
     const points = branch.split('L').map(pt=>pt.trim().split(/[ ,]+/).map(Number))
     for(let i=1;i<points.length;i++){
       const [x,y]=points[i-1], dx=points[i][0]-x, dy=points[i][1]-y
       const t=Math.max(0,Math.min(1,((p.x-x)*dx+(p.y-y)*dy)/(dx*dx+dy*dy||1)))
       min=Math.min(min,Math.hypot(p.x-x-t*dx,p.y-y-t*dy))
     }
   }
   errors.push(min)
 }
 if(drag){
   button('play').click()
   window.dragFrame = ms=>{
     frame(ms)
     measure()
     return {maxError:Math.max(...errors),paths:paths.size}
   }
   window.resetClock = ()=>{
     [window.requestAnimationFrame, window.cancelAnimationFrame] = original
     delete window.dragFrame
   }
   return
 }
 try {
   button('play').click()
   frame(75);measure()
   const moves=['ArrowRight','ArrowRight','ArrowLeft','plus','flip','minus','flip','ArrowLeft']
   for(let i=0;i<moves.length;i++){
     const key=moves[i]
     if(key.startsWith('Arrow'))canvas.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}))
     else button(key).click()
     frame(320+i*450);measure()
   }
   frame(4100);measure()
   frame(4600)
   if(pulse.getBoundingClientRect().width)throw Error('Signal not hidden after playback')
   return {maxError:Math.max(...errors),paths:paths.size,movement:Math.hypot(positions[0][0]-positions[1][0],positions[0][1]-positions[1][1])}
 } finally {
   [window.requestAnimationFrame,window.cancelAnimationFrame] = original
 }
}"""

with sync_playwright() as runtime:
    for fixed in (True, False):
        browser = runtime.chromium.launch(
            executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"),
            args=["--no-sandbox", "--enable-unsafe-swiftshader"] + (["--disable-webgl"] if fixed else []))
        page = browser.new_page(viewport={"width":390,"height":844}, is_mobile=True,
                                has_touch=True, device_scale_factor=1.5)
        errors = []
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(BASE + "#vucut/median")
        page.wait_for_selector('.nerve-lines path[stroke-width="1.55"]')
        assert page.locator(".body-still").count()==int(fixed)
        page.evaluate("()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))")
        result = page.evaluate(CHECK, False)
        print("fixed" if fixed else "WebGL",result,flush=True)
        assert result["paths"] >= 3 and result["movement"] > 2
        assert result["maxError"] < .1, result
        if not fixed:
            # Replay a real horizontal pointer drag while the selected signal runs.
            box = page.locator('#body3d').bounding_box()
            cx, cy = box["x"]+box["width"]*.5, box["y"]+box["height"]*.5
            page.mouse.move(cx,cy)
            page.evaluate(CHECK, True)
            page.evaluate("dragFrame(100)")
            page.mouse.down()
            for index, dx in enumerate([35, 95, 124, 87, 22, -26, -83, -125, -20, 6]):
                page.mouse.move(cx+dx,cy)
                result = page.evaluate("dragFrame("+str(250+index*320)+")")
            page.mouse.up()
            page.evaluate("resetClock()")
            print("WebGL pointer drag",result,flush=True)
            assert result["paths"] >= 8 and result["maxError"] < .1, result
        assert not errors,errors
        browser.close()
