"""Render registered, transparent GLB views, picking IDs and label anchors.

Run in a scratch directory after npm ci in the checkout.
python render_volumes.py /path/to/neuroanatomy [study.json volumes.json volumes.glb]
Requires Python Playwright, Chromium, NumPy and Pillow. No external requests.
"""

import argparse
import base64
import io
import json
import os
from pathlib import Path
from urllib.parse import urlsplit

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

HTML = """<!doctype html>
<script type="importmap">{"imports":{
 "three":"/three/build/three.module.js",
 "three/addons/":"/three/examples/jsm/"
}}</script>
<script type="module">
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const world=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,1,1200)
world.add(new T.HemisphereLight(0xfff9f2,0xffd9e1,1.4))
for(const [x,y,z,power,col] of [[-3,6,4,2,0xfff4e8],[2,2,-3,2.15,0xdaefff],[3,1,4,.75,0xdceeff],[-4,1,-3,1.12,0xffffff]]){
 const l=new T.DirectionalLight(col,power)
 l.position.set(x,y,z)
 world.add(l)
}
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
const {scene}=await new GLTFLoader().loadAsync('/volumes.glb')
world.add(scene)
const groups=await (await fetch('/volumeStudy.json')).json()
const records=await (await fetch('/volumes.json')).json()
const styles={
 caudate:['#99a5ff',-17,18], putamen:['#63c8ef',-22,-6],
 thalamus:['#ffd16c',23,14], hippocampus:['#6ee1ca',23,-19], amygdala:['#ff8a74',-14,-22]
}
const names=Object.keys(styles), parts=[]
scene.traverse(m=>{
 if(!m.isMesh)return
 const key=m.name.split('_')[0]
 const [color,x,y]=styles[key]
 const z=m.name.endsWith('_L')?10:-10
 const {center,ml}=records[m.name]
 m.material=new T.MeshStandardMaterial({color,vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:0})
 const id=new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color((names.indexOf(key)+1)/255,0,0)})
 parts.push({m,key,offset:new T.Vector3(x,y,z),center:new T.Vector3(...center),ml,id,material:m.material})
})
if(parts.length!==10)throw Error('Expected ten surfaces')
function pose(group){
 for(const {m,offset,center,ml} of parts){
   const s=Math.cbrt(groups[group][m.name]/ml)
   if(!(s>0))throw Error(m.name+' missing volume')
   m.scale.setScalar(s)
   m.position.copy(center).multiplyScalar(1-s).add(offset)
 }
 scene.updateMatrixWorld()
}
const w=900,h=800,target=new T.Vector3(-5,-10,0),yaw=-.32,pitch=.28
renderer.setSize(w,h)
camera.position.set(420*Math.sin(yaw)*Math.cos(pitch),420*Math.sin(pitch),420*Math.cos(yaw)*Math.cos(pitch)).add(target)
camera.lookAt(target)
camera.updateMatrixWorld()
// One scale for the whole cohort, preserving apparent size across comparisons.
let u=Infinity
const p=new T.Vector3()
for(const key in groups){
 pose(key)
 for(const {m} of parts){
   const position=m.geometry.attributes.position
   for(let i=0;i<position.count;i++){
     p.fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
     u=Math.min(u,.94*w/(2*Math.abs(p.x)),.94*h/(2*Math.abs(p.y)))
   }
 }
}
camera.left=-w/(2*u)
camera.right=-camera.left
camera.top=h/(2*u)
camera.bottom=-camera.top
camera.updateProjectionMatrix()
const targetID=new T.WebGLRenderTarget(w,h)
window.render=key=>{
 pose(key)
 const anchors={}
 for(const {m,key,center,offset,material} of parts){
   m.material=material
   if(!m.name.endsWith('_L'))continue
   p.copy(center).add(offset).project(camera)
   anchors[key]=[w*(1+p.x)/2,h*(1-p.y)/2]
 }
 renderer.render(world,camera)
 const png=renderer.domElement.toDataURL()
 for(const {m,id} of parts)m.material=id
 renderer.setRenderTarget(targetID)
 renderer.render(world,camera)
 const rgba=new Uint8Array(w*h*4)
 renderer.readRenderTargetPixels(targetID,0,0,w,h,rgba)
 renderer.setRenderTarget(null)
 const canvas=document.createElement('canvas')
 canvas.width=w
 canvas.height=h
 const ctx=canvas.getContext('2d'), image=ctx.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const r=rgba[((h-y-1)*w+x)*4], j=(y*w+x)*4
   image.data[j]=image.data[j+1]=image.data[j+2]=r
   image.data[j+3]=255
 }
 ctx.putImageData(image,0,0)
 return {png,anchors,names,mask:canvas.toDataURL(),span:[w/u,h/u]}
}
</script>"""


def decode(data):
    return Image.open(io.BytesIO(base64.b64decode(data.split(',')[1])))


def labels(mask, result):
    pixels = np.asarray(mask)
    assert set(np.unique(pixels)) == set(range(6))
    assert not any((pixels[0].any(), pixels[-1].any(), pixels[:, 0].any(), pixels[:, -1].any()))
    coords = {}
    for i, key in enumerate(result['names'], 1):
        region = pixels == i
        assert region.sum() > 500
        for _ in range(12):
            region = np.logical_and.reduce(
                [region, *(np.roll(region, shift, axis) for axis in (0, 1) for shift in (-1, 1))]
            )
        y, x = np.nonzero(region)
        ax, ay = result['anchors'][key]
        j = np.argmin((x - ax)**2 + (y - ay)**2)
        coords[key] = [round(float(100*(x[j]+.5)/mask.width), 2), round(float(100*(y[j]+.5)/mask.height), 2)]
        pixel = tuple(int(size * pct/100) for size, pct in zip(mask.size, coords[key]))
        assert mask.getpixel(pixel) == i
    return coords


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('repo', type=Path)
    for name in ('study', 'metrics', 'model'):
        parser.add_argument(name, type=Path, nargs='?')
    args = parser.parse_args()
    root = args.repo.resolve()
    deps = (root / 'node_modules/three').resolve()
    study = args.study or root / 'src/volumeStudy.json'
    files = {
        '/volumeStudy.json': study,
        '/volumes.json': args.metrics or root / 'src/volumes.json',
        '/volumes.glb': args.model or root / 'public/volumes.glb'
    }
    groups = json.loads(study.read_text())
    assert set(groups) == {'cw', 'cm', 'tw', 'tm'}

    def serve(route):
        path = urlsplit(route.request.url).path
        if path == '/':
            route.fulfill(content_type='text/html', body=HTML)
        elif path in files:
            route.fulfill(path=files[path])
        elif path.startswith('/three/'):
            src = (deps / path[7:]).resolve()
            assert src.is_relative_to(deps)
            route.fulfill(path=src, content_type='application/javascript')
        else:
            route.abort()

    views = {}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'), args=['--enable-unsafe-swiftshader']
        )
        page = browser.new_page()
        errors = []
        page.on('pageerror', lambda e: (errors.append(e), print(e)))
        page.route('**/*', serve)
        page.goto('http://localhost/')
        page.wait_for_function('window.render!==undefined')
        for key in groups:
            name = 'volume-' + key
            result = page.evaluate('group=>window.render(group)', key)
            image = decode(result['png'])
            mask = decode(result['mask']).convert('L')
            assert image.mode == 'RGBA' and image.size == mask.size == (900, 800)
            views[name] = labels(mask, result)
            image.save(name + '.webp', quality=95, method=6)
            mask.save(name + '-map.png', optimize=True)
            print(name, result['span'], image.getbbox(), views[name])
        browser.close()
        assert not errors, errors
    Path('volumeViews.json').write_text(json.dumps(views, indent=2) + '\n', encoding='utf8')


if __name__ == '__main__':
    main()
