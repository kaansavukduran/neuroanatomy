"""Build the same labeled views for devices without WebGL 2. Run after npm ci."""
import base64
import json
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/anatomy"
OUT.mkdir(exist_ok=True)

HTML = """<!doctype html><script type="importmap">
{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}
</script><script type="module">
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createGeneralModel} from '/src/generalModel.js'
import {createEyeModel} from '/src/eyeModel.js'
import {frames} from '/src/specimen.js'
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
const brain=await new GLTFLoader().loadAsync('./public/brain.glb')
const skin=await fetch('./public/body.bin').then(r=>r.arrayBuffer())
const jobs=new Map()
for(const eye of [false,true]){
 const model=eye?createEyeModel():createGeneralModel(brain.scene,skin)
 const scene=new T.Scene()
 scene.add(model.root)
 scene.add(new T.HemisphereLight(0xfffaff,0xffe0dc,1.55))
 for(const [x,y,z,color,power] of [[-4,6,5,0xfff2dc,2],[3,4,-5,0x99cbff,2.2],[4,1,3,0xffeadf,.88]]){
   const lamp=new T.DirectionalLight(color,power)
   lamp.position.set(x,y,z);scene.add(lamp)
 }
 if(eye)window.beams=model.rays.map(({scene,start,end,path,head})=>({
   scene,start,end,color:'#'+head.material.color.getHexString(),
   points:path.getSpacedPoints(80).map(p=>[+p.x.toFixed(4),+p.y.toFixed(4)])
 }))
 const prefix=eye?'eye-':'body-'
 const groups=eye?[...new Set(model.targets.map(i=>i.system))]:Object.keys(frames)
 for(const {id,system} of [...groups.map(system=>({system})),...model.targets]){
   jobs.set(prefix+(id||system),()=>{
     const [x,y,h,w]=eye?[0,0,23,33]:frames[system]
     const cam=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,.1,1200)
     cam.position.set(x,y,300);cam.lookAt(x,y,0)
     renderer.setSize(Math.round(w*900/Math.max(h,w)),Math.round(h*900/Math.max(h,w)))
     model.highlight(id||null,system)
     if(eye)model.animate(-1)
     renderer.render(scene,cam)
     const marks=model.targets.filter(item=>(!eye||item.system===system)&&item.visible!==false&&item.meshes.some(m=>m.visible)).map(item=>{
       const p=item.anchor.clone().applyMatrix4(model.root.matrixWorld).project(cam)
       return [item.id,+(.5*p.x).toFixed(5),+(-.5*p.y).toFixed(5),item.color]
     })
     return [renderer.domElement.toDataURL('image/webp',.89).split(',')[1],marks]
   })
 }
}
window.generate=key=>jobs.get(key)()
window.keys=[...jobs.keys()]
</script>"""


def serve(route):
    name = route.request.url.split("localhost/")[1]
    if not name:
        return route.fulfill(body=HTML, content_type="text/html")
    path = (ROOT / name).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        return route.abort()
    if name == "src/specimen.js":
        return route.fulfill(body=path.read_text() + "\nexport {frames}", content_type="text/javascript")
    route.fulfill(path=path)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which("chromium"), args=["--enable-unsafe-swiftshader"])
    page = browser.new_page()
    page.route("http://localhost/**", serve)
    page.on("pageerror", lambda e: print(e))
    page.goto("http://localhost/")
    page.wait_for_function("!!window.keys")
    views = {}
    for key in page.evaluate("window.keys"):
        content, marks = page.evaluate("key=>window.generate(key)", key)
        assert marks, key
        (OUT / (key + ".webp")).write_bytes(base64.b64decode(content))
        views[key] = marks
    (OUT / "rays.json").write_text(json.dumps(page.evaluate("window.beams"), separators=(",", ":")) + "\n")
    browser.close()
    (OUT / "views.json").write_text(json.dumps(views, separators=(",", ":")) + "\n")
    print(len(views), "fixed anatomy views")
