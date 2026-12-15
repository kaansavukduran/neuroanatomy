"""Render eye study with the app's lighting and audit colour-ID picking.
Run from this folder. Requires Playwright, Chromium, Pillow and NumPy.
"""
from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np
import io,json,sys,base64,re,os

REPO = Path(os.getenv('REPO','../neuroanatomy')).resolve()
INPUT = Path(os.getenv('EYES','eyes.js')).resolve()
DEPS = REPO/'node_modules/three'
def palette():
    text=(REPO/'src/atlas.js').read_text()
    colors=dict(re.findall(r"([a-z]+)\s*:\s*area\(\s*[^,]+,[^,]+,\s*['\"]#([a-fA-F0-9]{6})['\"]",text))
    colors['basal']=colors['striatum']
    return {key:'#'+value for key,value in colors.items()}
HTML="""<body><script type="importmap">{"imports":{
  "three":"/three/build/three.module.js",
  "three/addons/":"/three/examples/jsm/"
}}</script>
<script type="module">
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { createEyes } from '/eyes.js'
const world = new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,1,1200)
world.add(new T.HemisphereLight(0xfff9f2,0xffd9e1,1.4))
for(const [x,y,z,power,col] of [[-3,6,4,2,0xfff4e8],[2,2,-3,2.15,0xdaefff],[3,1,4,.75,0xdceeff],[-4,1,-3,1.12,0xffffff]]){
  const l=new T.DirectionalLight(col,power);l.position.set(x,y,z);world.add(l)
}
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
const {scene:object}=await new GLTFLoader().loadAsync('/brain.glb')
const colors=PALETTE
world.add(object)
const brain=[]
object.traverse(m=>{
 if(!m.isMesh)return
 m.material=new T.MeshStandardMaterial({color:colors[m.name.split('_')[0]],vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:0})
 brain.push(m)
})
const start=performance.now()
const eyes=createEyes()
console.log('Creation time:',performance.now()-start)
world.add(eyes.root)
const ids='eye optic chiasm tract lgn radiation iris cornea lens retina disc'.split(' ')
const parts=eyes.root.children
for(const m of parts) {
 m.shaded=m.material
 const p=m.geometry.attributes.position,n=m.geometry.attributes.normal
 for(const a of [p,n])if(!a.array.every(Number.isFinite))throw Error(m.name+' non-finite')
}
window.render=([mode,yaw,pitch,target,width,height,w,h,active,tags])=>{
  eyes.setMode(mode)
  eyes.setHighlight(active,null,false)
  object.visible=mode==='whole'||mode==='path'&&tags==='context'
  for(const m of brain){
    m.visible=mode==='whole'||m.name.startsWith('occipital')||m.name.startsWith('thalamus')
    m.material.opacity=mode==='whole'?1:.24
    m.material.transparent=mode!=='whole'
    m.material.depthWrite=mode==='whole'
    m.material.side=mode==='whole'?T.DoubleSide:T.FrontSide
  }
  const u=Math.min(w/width,h/height)
  renderer.setSize(w,h)
  camera.left=-w/(2*u);camera.right=-camera.left
  camera.top=h/(2*u);camera.bottom=-camera.top
  camera.position.set(420*Math.sin(yaw)*Math.cos(pitch),420*Math.sin(pitch),420*Math.cos(yaw)*Math.cos(pitch)).add(new T.Vector3(...target))
  camera.lookAt(...target)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  const anchors={}
  for(const [k,v] of Object.entries(eyes.anchors)){
   const pos=new T.Vector3(...v).project(camera)
   anchors[k]=[w*(1+pos.x)/2,h*(1-pos.y)/2]
  }
  renderer.render(world,camera)
  const png=renderer.domElement.toDataURL()
  const stats={...renderer.info.render}
  if(mode==='whole')return {png,stats,anchors}
  const draw=new T.WebGLRenderTarget(w,h)
  object.visible=false
  const keys=[]
  for(const m of parts){
    if(!m.visible)continue
    const k=m.userData.key
    if(!keys.includes(k))keys.push(k)
    m.material=new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color((ids.indexOf(k)+1)/255,0,0)})
  }
  renderer.setRenderTarget(draw)
  renderer.render(world,camera)
  const array=new Uint8Array(w*h*4)
  renderer.readRenderTargetPixels(draw,0,0,w,h,array)
  renderer.setRenderTarget(null)
  draw.dispose()
  for(const m of parts){
    if(!m.visible)continue
    m.material.dispose()
    m.material=m.shaded
  }
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  const context=canvas.getContext('2d'), image=context.createImageData(w,h)
  for(let i=0;i<h;i++) for(let j=0;j<w;j++){
    const a=array[((h-1-i)*w+j)*4]
    const p=(i*w+j)*4
    image.data[p]=image.data[p+1]=image.data[p+2]=a
    image.data[p+3]=255
  }
  context.putImageData(image,0,0)
  return {png,stats,anchors,keys,ids,mask:canvas.toDataURL()}
}
</script></body>"""
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        mime='application/javascript'
        if self.path=='/':
            content=HTML.replace('PALETTE',json.dumps(palette())).encode()
            mime='text/html'
        elif self.path.startswith('/three/'):
            src=(DEPS/self.path[len('/three/'):]).resolve()
            assert src.is_relative_to(DEPS.resolve())
            content=src.read_bytes()
        elif self.path=='/brain.glb': content=(REPO/'public/brain.glb').read_bytes()
        elif self.path=='/eyes.js': content=INPUT.read_bytes()
        else:
            self.send_response(204)
            self.end_headers()
            return
        self.send_response(200)
        self.send_header('Content-Type',mime)
        self.send_header('Content-Length',str(len(content)))
        self.end_headers()
        self.wfile.write(content)
    def log_message(self,*args): pass

def decode(data):
    return Image.open(io.BytesIO(base64.b64decode(data.split(',')[1])))

def main():
    server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
        page=b.new_page()
        errors=[]
        page.on('console',lambda m: print(m.text[:240]))
        page.on('pageerror',lambda m: (errors.append(m),print(m)))
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        page.wait_for_function('window.render!==undefined',timeout=15000)
        coords={}
        views={
            'whole':['whole',-.74,-.07,[-5,-3,0],203,173,860,715],
            'front':['whole',-1.57,0,[0,0,0],203,173,860,715],
            'iris':['whole',-1.38,-.1,[-73,-48,32],35,30,640,548],
            'cut':['cut',-.42,.10,[-68,-48,32],39,31,900,800],
            'path':['path',-.48,-1.0,[-7,-20,0],195,127,900,800],
            'active':['cut',-.42,.10,[-68,-48,32],39,31,900,800,'iris'],
            'cross':['path',-.3,-1.3,[-7,-20,0],195,127,900,800,'chiasm'],
        }
        for name in sys.argv[1:] or ['whole','cut','path']:
            res=page.evaluate('a=>window.render(a)',views[name])
            w,h=views[name][6:8]
            png=decode(res['png'])
            base=Image.new('RGBA',(w,h),(20,21,26,255))
            base.alpha_composite(png)
            base.convert('RGB').save(name+'.png')
            print(name,res['stats'])
            if 'mask' in res:
                mask=decode(res['mask']).convert('L')
                arr=np.asarray(mask)
                coords[name]={}
                for k in res['keys']:
                    ID=res['ids'].index(k)+1
                    region=(arr==ID)
                    for i in range(3):
                        eroded=region.copy()
                        for axis in (0,1):
                            for delta in (-1,1):
                                eroded &= np.roll(region,delta,axis)
                        if not eroded.any(): break
                        region=eroded
                    y,x=np.nonzero(region)
                    assert len(y)>0,(name,k)
                    ax,ay=res['anchors'][k]
                    j=np.argmin((x-ax)**2+(y-ay)**2)
                    coords[name][k]=[round(100*(x[j]+.5)/w,2),round(100*(y[j]+.5)/h,2)]
                    print(k,len(y),coords[name][k])
                if name in ['cut','path']:
                    mask.save(name+'-map.png',optimize=True)
                    png.save(name+'.webp',quality=95,method=6)
        if 'cut' in coords and 'path' in coords:
            Path('eyes.json').write_text(json.dumps({k:coords[k] for k in ('cut','path')},indent=2)+'\n')
        assert not errors,errors
        b.close()
    server.shutdown()
if __name__=='__main__': main()
