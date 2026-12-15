import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {regions,surface,inside} from './atlas.js'
import lateral from './lateral.json'
import deep from './deep.json'

const $=id=>document.getElementById(id)
const canvas=$('brain'), scene=$('scene'), lines=$('leaders'), labels=$('labels')
const world=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,1,1200)
const ray=new T.Raycaster(), point=new T.Vector2(), pos=new T.Vector3()
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n))
const presets={left:[-.13,.10],right:[Math.PI+.13,.10],top:[0,Math.PI/2-.002],front:[-Math.PI/2,0],back:[Math.PI/2,0]}
const splitVectors={frontal:[-34,19],parietal:[10,39],temporal:[-29,-30],occipital:[44,6],cerebellum:[25,-30],brainstem:[1,-36],insula:[-32,4],cingulate:[0,20],striatum:[-25,5],thalamus:[20,2],hippocampus:[12,-23],amygdala:[-22,-18],callosum:[5,9]}
const anchors={frontal:[-53,28,47],parietal:[34,40,48],occipital:[73,0,34],temporal:[2,-24,65],cerebellum:[50,-47,32],brainstem:[17,-61,8],thalamus:[8,1,18],amygdala:[-10,-26,26],hippocampus:[11,-19,29],striatum:[-24,2,25],insula:[-17,-4,39],cingulate:[-12,32,7],callosum:[-7,21,1]}
const parts=[], pointers=new Map(), mask=document.createElement('canvas')
let renderer,ready=false,w=1,h=1,u=1,pitch=.1,yaw=-.13,spread=0,frame,over,drag,staticLayer,onPick,onChange
export const view={layer:'all',name:'left',selection:null,tags:true,mono:false,solo:false,split:false,zoom:1,flat:false}
const key=m=>m.name.split('_')[0].replace('basal','striatum')
function present(k) {
  if(view.solo) return k===view.selection
  if(view.layer==='inner') return inside.includes(k)&&k!=='insula'
  if(view.layer==='insula') return ['insula','cingulate','callosum','brainstem','cerebellum'].includes(k)
  if(view.layer==='outer') return surface.includes(k)
  return true
}

export function setView(name='left'){
 view.name=name
 ;[yaw,pitch]=presets[name]
 view.zoom=1
 draw()
}
export function fit(){
 Object.assign(view,{solo:false,split:false,mono:false})
 setView()
}
export function highlight(region,force=false){
 view.selection=region||null
 view.solo=false
 if(force||region&&!present(region)||region&&inside.includes(region)){
   view.layer=region==='insula'?'insula':inside.includes(region)?'inner':'all'
   view.split=false
   setView()
 }
 if(!region&&force) view.layer='all'
 draw()
}
export function zoom(factor) {
 view.zoom=clamp(view.zoom*factor,.55,3.5)
 draw()
}
function redraw(){if(!frame)frame=requestAnimationFrame(draw)}
function orbit(dx,dy){
 yaw-=dx
 pitch=clamp(pitch+dy,-1.567,1.567)
 view.name='free'
 redraw()
}
function updateModel(){
 const desired=view.split?1:0
 spread=reduce.matches||Math.abs(desired-spread)<.006?desired:spread+(desired-spread)*.19
 const inner=view.layer==='inner'
 const narrow=w<570
 const margin=view.tags?(narrow?1.13:1.42):1.13
 const ext=inner?112:180
 const width=ext*margin+spread*(inner?75:126)
 const height=(inner?86:152)*(narrow?1.34:1.2)+spread*(inner?69:90)
 u=Math.min(w/width,h/height)*view.zoom
 camera.left=-w/(2*u);camera.right=-camera.left
 camera.top=h/(2*u);camera.bottom=-camera.top
 camera.position.set(420*Math.sin(yaw)*Math.cos(pitch),420*Math.sin(pitch),420*Math.cos(yaw)*Math.cos(pitch))
 camera.lookAt(0,0,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 for(const m of parts){
   const k=key(m), active=k===view.selection,hover=over===k
   m.visible=present(k)
   const [x,y]=splitVectors[k]
   m.position.set(x*spread,y*spread,(m.name.endsWith('_L')?1:m.name.endsWith('_R')?-1:0)*11*spread)
   const c=m.material.color.set(view.mono&&!active?'#e6bcad':regions[k].color)
   if(view.selection&&!active&&!hover)c.lerp(new T.Color('#62687a'),.53).multiplyScalar(.55)
   if(hover||active)c.multiplyScalar(1.16)
   m.material.emissive.copy(c).multiplyScalar(hover?.15:active?.08:0)
 }
 renderer.render(world,camera)
 if(spread!==desired)redraw()
}
// A projected point on the far side must never label the structure in front.
// Render an unlit picking buffer only after a change of camera or layers.
const sampleW=208,sampleH=180, sample=new Uint8Array(sampleW*sampleH*4)
const idTarget=new T.WebGLRenderTarget(sampleW,sampleH)
const indices=Object.keys(regions)
let lastProjection
function sampleVisible(){
 if(view.flat||drag?.moved||spread!==Number(view.split))return
 const hash=[w,h,yaw,pitch,u,view.layer,spread,view.solo&&view.selection].join('/')
 if(hash===lastProjection)return
 lastProjection=hash
 for(const m of parts)m.material=m.idMaterial
 renderer.setRenderTarget(idTarget)
 renderer.render(world,camera)
 renderer.readRenderTargetPixels(idTarget,0,0,sampleW,sampleH,sample)
 renderer.setRenderTarget(null)
 for(const m of parts)m.material=m.shaded
}
function nearestVisible(k,px,py){
 const id=indices.indexOf(k)+1
 const x0=px*sampleW/w, y0=sampleH-py*sampleH/h
 let best=Infinity,chosen
 for(let y=1;y<sampleH-1;y++) for(let x=1;x<sampleW-1;x++){
   const i=4*(y*sampleW+x)
   if(sample[i]!==id||sample[i-4]!==id||sample[i+4]!==id||sample[i+4*sampleW]!==id||sample[i-4*sampleW]!==id)continue
   const d=(x-x0)**2+(y-y0)**2
   if(d<best){best=d;chosen=[(x+.5)*w/sampleW,h-(y+.5)*h/sampleH]}
 }
 return chosen
}
function surfacePoint(k) {
 if(view.flat) {
  const coords=(staticLayer==='deep'?deep:lateral)[k]
  if(!coords)return
  const scale=Math.min(w/1.125,h)*.92
  return [w/2+(coords[0]/100-.5)*scale*1.125,h/2+(coords[1]/100-.5)*scale]
 }
 const side=Math.cos(yaw)>=0?1:-1
 const m=parts.find(m=>key(m)===k&&(!m.name.includes('_')||m.name.endsWith(side>0?'_L':'_R')))
 if(!m?.visible)return
 const [x,y,z]=anchors[k]
 pos.set(x,y,z*side).add(m.position).project(camera)
 return nearestVisible(k,w*(1+pos.x)/2,h*(1-pos.y)/2)
}
function labelLayout(){
 const moving=!view.flat&&(drag?.moved||spread!==Number(view.split))
 labels.hidden=lines.hidden=!!moving
 lines.style.visibility=moving?'hidden':''
 if(moving)return
 sampleVisible()
 const inner=view.layer==='inner', small=w<580
 const ids=view.solo?[view.selection]:inner?inside.slice(1):view.layer==='insula'&&!view.flat?['insula','cingulate','brainstem','cerebellum']:[...surface]
 if(view.selection&&!ids.includes(view.selection))ids.push(view.selection)
 const show=ids.filter(k=>view.tags||k===over)
 if(over&&!show.includes(over))show.push(over)
 const list=show.map(k=>({k,xy:surfacePoint(k)})).filter(p=>p.xy&&p.xy[0]>0&&p.xy[0]<w&&p.xy[1]>0&&p.xy[1]<h)
 const html=[]
 for(const e of [...labels.children])if(!list.some(p=>p.k===e.dataset.region))e.remove()
 const spacing=h>360?48:39
 const leftKeys=inner?['striatum','amygdala','cingulate']:['frontal','temporal','brainstem','insula']
 for(const p of list){
   p.left=leftKeys.includes(p.k)!==(Math.cos(yaw)<0)
   if(view.name==='free'||view.name==='front'||view.name==='back')p.left=p.xy[0]<w/2
   p.top=p.xy[1]
 }
 if(small&&list.length>2) {
   list.sort((a,b)=>a.xy[0]-b.xy[0])
   list.forEach((p,i)=>p.left=i<Math.ceil(list.length/2))
 }
 for(const left of [false,true]){
   const group=list.filter(p=>p.left===left).sort((a,b)=>a.top-b.top)
   let last=-25
   const separation=Math.min(spacing,(h-48)/Math.max(1,group.length-1))
   for(const [i,p] of group.entries()){
     const {k,xy:[px,py]}=p, data=regions[k]
     let tag=labels.querySelector('[data-region="'+k+'"]')
     if(!tag){
       tag=document.createElement('button')
       tag.className='tag';tag.dataset.region=k
       tag.textContent=data.name
       tag.style.setProperty('--part',data.color)
       tag.addEventListener('click',()=>onPick(k))
       labels.append(tag)
     }
     tag.setAttribute('aria-pressed',view.selection===k)
     const t=tag.offsetWidth
     const inset=clamp((w-u*((inner?94:175)+spread*87))/2-t-24,small?6:19,Math.max(12,w*.13))
     const tx=left?inset:w-inset-t
     let ty=py+(i===0?-h*.105:i===group.length-1?h*.075:h*.035)
     if(small)ty=group.length===1?py:i===0?24:i===group.length-1?h-23:py
     if(small&&k==='occipital'&&['left','right'].includes(view.name))ty=py-68
     if(small&&k==='temporal'&&['left','right'].includes(view.name))ty=py+29
     ty=clamp(ty,Math.max(23,last+separation),h-23-(group.length-1-i)*separation)
     last=ty
     tag.style.transform='translate('+Math.round(tx)+'px,'+Math.round(ty-tag.offsetHeight/2)+'px)'
     const start=left?tx+t+3:tx-3
     const bend=start+(px-start)*.42
     html.push('<path d="M'+start+' '+ty+' H'+bend+' L'+px+' '+py+'" /><circle cx="'+px+'" cy="'+py+'" r="'+(small?4:5)+'" fill="'+data.color+'"/>')
   }
 }
 lines.innerHTML=html.join('')
}
let previousRender
function draw(){
 if(frame)cancelAnimationFrame(frame)
 frame=0
 if(!ready)return
 if(view.flat){
   const layer=view.layer==='inner'?'deep':'lateral'
   canvas.style.backgroundSize=(Math.min(w/1.125,h)*.92*1.125)+'px auto'
   if(layer!==staticLayer){
    staticLayer=layer
    canvas.style.backgroundImage='url(./'+layer+'.webp)'
    const img=new Image()
    img.onload=()=>{mask.width=img.width;mask.height=img.height;mask.getContext('2d').drawImage(img,0,0)}
    img.src='./'+layer+'-map.png'
   }
 } else {
   const state=[w,h,yaw,pitch,view.zoom,view.mono,view.split,view.selection,view.layer,view.solo,over].join('/')
   if(!w||!h)return
   if(previousRender!==state||spread!==Number(view.split))updateModel()
   previousRender=state
 }
 labelLayout()
}
export {draw}
function pick(e){
 const b=canvas.getBoundingClientRect()
 const x=e.clientX-b.left,y=e.clientY-b.top
 if(view.flat){
   const scale=Math.min(w/1.125,h)*.92
   const a=(x-w/2)/(scale*1.125)+.5, c=(y-h/2)/scale+.5
   if(a<0||a>=1||c<0||c>=1)return
   return Object.keys(regions)[mask.getContext('2d',{willReadFrequently:true}).getImageData(a*mask.width,c*mask.height,1,1).data[0]-1]
 }
 point.set(x/w*2-1,1-y/h*2)
 ray.setFromCamera(point,camera)
 const hit=ray.intersectObjects(parts.filter(m=>m.visible),false)[0]
 return hit&&key(hit.object)
}
function listen(){
 canvas.addEventListener('pointerdown',e=>{
   canvas.setPointerCapture(e.pointerId)
   pointers.set(e.pointerId,e)
   drag={x:e.clientX,y:e.clientY,moved:pointers.size>1}
   over=null
 })
 const gap=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 canvas.addEventListener('pointermove',e=>{
   const prev=pointers.get(e.pointerId)
   if(!prev){
    if(e.pointerType==='mouse'){
     const px=Math.floor(e.offsetX*sampleW/w),py=sampleH-1-Math.floor(e.offsetY*sampleH/h)
     const k=view.flat?pick(e):indices[sample[(py*sampleW+px)*4]-1]
     if(k!==over){over=k;canvas.style.cursor=k?'pointer':'grab';redraw()}
    }
    return
   }
   const dist=pointers.size===2?gap():0
   pointers.set(e.pointerId,e)
   if(!drag)return
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true
   if(!drag.moved||view.flat)return
   if(dist)zoom(gap()/dist)
   else orbit((e.clientX-prev.clientX)*.009,(e.clientY-prev.clientY)*.009)
 })
 canvas.addEventListener('pointerleave',()=>{if(over){over=null;redraw()}})
 canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);drag=null;redraw()})
 canvas.addEventListener('pointerup',e=>{
   pointers.delete(e.pointerId)
   if(drag&&!drag.moved){const k=pick(e); if(k)onPick(k)}
   if(!pointers.size){drag=null;redraw();onChange()}
 })
 canvas.addEventListener('wheel',e=>{
   if(view.flat||e.ctrlKey)return
   e.preventDefault()
   zoom(e.deltaY<0?1.1:1/1.1)
 },{passive:false})
 canvas.addEventListener('keydown',e=>{
   const delta={ArrowLeft:[.18,0],ArrowRight:[-.18,0],ArrowUp:[0,.18],ArrowDown:[0,-.18]}[e.key]
   if(delta){e.preventDefault();orbit(...delta);onChange()}
   if(['+','=','-'].includes(e.key))zoom(e.key==='-'?.85:1.18)
 })
}
function flat(){
 if(view.flat)return
 view.flat=true
 view.split=view.solo=view.mono=false
 canvas.classList.add('still')
 canvas.setAttribute('aria-label','Sabit beyin görünümü. Bir bölgeye veya etikete dokun.')
 ready=true
 $('load').hidden=true
 draw();onChange()
}
export async function start(pickFn,changed){
 onPick=pickFn;onChange=changed
 new ResizeObserver(()=>{
   w=scene.clientWidth;h=scene.clientHeight
   if(!w||!h)return
   if(renderer&&!view.flat){renderer.setSize(w,h,false);previousRender=null}
   draw()
 }).observe(scene)
 document.fonts.ready.then(redraw)
 try{
   const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
   if(!gl)throw Error('WebGL 2')
   renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
   renderer.setPixelRatio(Math.min(1.7,devicePixelRatio||1))
   renderer.setSize(scene.clientWidth,scene.clientHeight,false)
   world.add(new T.HemisphereLight(0xfff9f2,0xffd9e1,1.4))
   for(const [x,y,z,power,col] of [[-3,6,4,2,0xfff4e8],[2,2,-3,2.15,0xdaefff],[3,1,4,.75,0xdceeff],[-4,1,-3,1.12,0xffffff]]){
    const l=new T.DirectionalLight(col,power);l.position.set(x,y,z);world.add(l)
   }
   const {scene:object}=await new GLTFLoader().loadAsync('./brain.glb')
   object.traverse(m=>{
    if(!m.isMesh)return
    m.material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:0})
    m.shaded=m.material
    m.idMaterial=new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color((indices.indexOf(key(m))+1)/255,0,0)})
    parts.push(m)
   })
   world.add(object)
   ready=true
   draw()
   $('load').hidden=true
   canvas.addEventListener('webglcontextlost',flat)
 }catch(err){console.warn('Sabit atlas etkin.',err.message);flat()}
 listen()
}
