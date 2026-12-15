import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {surface,inside} from './atlas.js'
import {areas as regions,parcels,cortex} from './library.js'
import {createEyes} from './eyes.js'
import {ocular,cutKeys,pathKeys} from './discovery.js'
import eyeCoords from './eyes.json'
import whole from './whole.json'
import lateral from './lateral.json'
import deep from './deep.json'

const $=id=>document.getElementById(id)
const canvas=$('brain'), scene=$('scene'), lines=$('leaders'), labels=$('labels')
const world=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,1,1200)
const ray=new T.Raycaster(), point=new T.Vector2(), pos=new T.Vector3()
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n))
const presets={oblique:[-.74,-.07],cut:[-.42,.10],path:[-.48,-1],left:[-.13,.10],right:[Math.PI+.13,.10],top:[0,Math.PI/2-.002],front:[-Math.PI/2,0],back:[Math.PI/2,0]}
const splitVectors={frontal:[-34,19],parietal:[10,39],temporal:[-29,-30],occipital:[44,6],cerebellum:[25,-30],brainstem:[1,-36],insula:[-32,4],cingulate:[0,20],striatum:[-25,5],thalamus:[20,2],hippocampus:[12,-23],amygdala:[-22,-18],callosum:[5,9]}
const anchors={frontal:[-53,28,47],parietal:[34,40,48],occipital:[73,0,34],temporal:[2,-24,65],cerebellum:[50,-47,32],brainstem:[17,-61,8],thalamus:[8,1,18],amygdala:[-10,-26,26],hippocampus:[11,-19,29],striatum:[-24,2,25],insula:[-17,-4,39],cingulate:[-12,32,7],callosum:[-7,21,1]}
let eyes
let animation, destination=0
const signals=new T.Group()
const dotMaterial=new T.MeshBasicMaterial({color:0xffffff})
for(let i=0;i<5;i++)signals.add(new T.Mesh(new T.SphereGeometry(1.96,16,10),dotMaterial))
world.add(signals)
function stopSignals(){
 cancelAnimationFrame(animation)
 signals.visible=false
 destination=0
}
// Illustrative timing only. Incoming and outgoing particles are separate at the relay.
export function trace(side){
 stopSignals()
 if(!eyes||!ready||view.flat||view.ocular!=='path')return
 destination=side
 previousRender=null
 draw()
 if(!side||reduce.matches)return
 const start=performance.now()
 function tick(now){
   const t=clamp((now-start)/3800,0,1)
   if(!w||!h||view.flat||view.ocular!=='path'||reduce.matches||t>=1){
    signals.visible=false
    if(!view.flat&&w&&h)renderer.render(world,camera)
    return
   }
   const paths=t<.49?eyes.tracks[side].incoming:eyes.tracks[side].outgoing
   signals.visible=true
   signals.children.forEach((m,i)=>{
    m.visible=!!paths[i]
    if(m.visible)paths[i].getPointAt(t<.49?Math.min(1,t/.44):Math.max(0,(t-.52)/.48),m.position)
   })
   renderer.render(world,camera)
   animation=requestAnimationFrame(tick)
 }
 animation=requestAnimationFrame(tick)
}
const parts=[], eyeMeshes=[], pointers=new Map(), mask=document.createElement('canvas')
let renderer,ready=false,w=1,h=1,u=1,pitch=-.07,yaw=-.74,spread=0,frame,over,drag,staticLayer,onPick,onChange
export const view={layer:'all',name:'oblique',side:'L',lobe:null,ocular:null,guide:false,selection:null,tags:true,mono:false,solo:false,split:false,zoom:1,flat:false}
const key=m=>m.userData.key||m.name.split('_')[0].replace('basal','striatum')
function present(k) {
  if(view.ocular)return false
  if(view.solo)return k===view.selection
  if(view.lobe||cortex[k])return !!view.lobe&&view.lobe===cortex[k]?.parent
  if(view.layer==='inner')return inside.includes(k)&&k!=='insula'
  if(view.layer==='insula')return ['insula','cingulate','callosum','brainstem','cerebellum'].includes(k)
  if(view.layer==='outer')return surface.includes(k)
  return true
}
const meshInfo=()=>parcels.meshes[view.lobe+'_'+view.side]
const eyeVisible=()=>!view.lobe&&!view.solo&&!view.split&&view.layer==='all'
function direction(){
 if(view.lobe){
   const focus=meshInfo().parts[view.selection]
   if(focus&&!view.split){
    const [x,y,z]=focus.direction
    return [Math.atan2(x,z),Math.asin(y)]
   }
   return view.side==='L'?[0,.04]:[Math.PI,.04]
 }
 if(view.ocular)return presets[view.ocular]
 return view.layer==='all'&&!view.split&&!view.solo?presets.oblique:presets.left
}
export function setView(name){
 view.name=name||(view.lobe?'lobe':view.ocular||((view.layer==='all'&&!view.split&&!view.solo)?'oblique':'left'))
 ;[yaw,pitch]=name?presets[name]:direction()
 view.zoom=1
 over=null
 draw()
}
export function fit(){
 Object.assign(view,{solo:false,split:false,mono:false})
 setView()
}
export function highlight(region,force=false,drill=false){
 stopSignals()
 const previous=view.lobe, priorEye=view.ocular
 view.lobe=cortex[region]?.parent||(drill&&parcels.lobes[region]?region:null)
 view.ocular=ocular[region]?(region==='eye'||(cutKeys.includes(region)&&region!=='optic')?'cut':'path'):null
 view.selection=region===view.lobe||region==='eye'?null:region||null
 view.solo=false
 over=null
 if(view.flat)view.side='L'
 if(view.lobe||view.ocular||previous||priorEye||force||region&&!present(region)||inside.includes(region)){
   view.layer=region==='insula'?'insula':inside.includes(region)?'inner':'all'
   if(view.lobe!==previous||!view.lobe||force){
    view.split=!!(view.flat&&view.lobe&&view.selection&&!['lateral','medial'].some(face=>parcels.views[view.lobe+'-'+face][view.selection]))
    spread=0
   }
   setView()
 }else draw()
}
export function separate(){
 if(view.ocular||view.flat&&!view.lobe)return
 view.split=!view.split;view.solo=false;view.zoom=1
 if(view.lobe||view.layer==='all')setView()
 else draw()
}
export function flipSide(){
 view.side=view.side==='L'?'R':'L'
 setView()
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
 const margin=view.tags?(narrow?1.14:1.41):1.10
 let width=(inner?112:181)*margin+spread*(inner?75:126)
 let height=(inner?86:150)*(narrow?1.33:1.21)+spread*(inner?69:90)
 const target=new T.Vector3()
 if(view.ocular==='cut'){
   target.set(-68,-48,32);width=36*margin;height=narrow?39:32
 }else if(view.ocular==='path'){
   target.set(-7,-20,0);width=180*margin;height=127
 }else if(view.lobe){
   const meta=meshInfo(), focus=meta.parts[view.selection]
   const box=view.solo&&focus?focus:meta
   const dim=new T.Vector3().fromArray(box.size)
   target.fromArray(box.center)
   if(spread){
    dim.lerp(new T.Vector3().fromArray(meta.splitSize),spread)
    target.lerp(new T.Vector3().fromArray(meta.splitCenter),spread)
   }
   const projected=Math.hypot(dim.x*Math.cos(yaw),dim.z*Math.sin(yaw))
   const vertical=Math.hypot(dim.y*Math.cos(pitch),Math.hypot(dim.x*Math.sin(yaw),dim.z*Math.cos(yaw))*Math.sin(pitch))
   width=Math.max(30,projected*1.08)*margin
   height=Math.max(26,vertical*1.15)*(narrow?1.32:1.05)
 }else if(view.name==='oblique'){
   target.set(-5,-3,0)
 }
 u=Math.min(w/width,h/height)*view.zoom
 camera.left=-w/(2*u);camera.right=-camera.left
 camera.top=h/(2*u);camera.bottom=-camera.top
 camera.position.set(420*Math.sin(yaw)*Math.cos(pitch),420*Math.sin(pitch),420*Math.cos(yaw)*Math.cos(pitch)).add(target)
 camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 for(const m of parts){
   const k=key(m), active=k===view.selection,hover=over===k
   m.visible=present(k)&&(!cortex[k]||m.name.endsWith('_'+view.side))
   if(!m.visible)continue
   if(cortex[k])m.position.fromArray(meshInfo().parts[k].explode).multiplyScalar(spread)
   else{
    const [x,y]=splitVectors[k]
    m.position.set(x*spread,y*spread,(m.name.endsWith('_L')?1:m.name.endsWith('_R')?-1:0)*11*spread)
   }
   const c=m.material.color.set(view.mono&&!active?'#e6bcad':regions[k].color)
   if(view.selection&&!active&&!hover)c.lerp(new T.Color('#62687a'),.53).multiplyScalar(.55)
   if(hover||active)c.multiplyScalar(1.16)
   m.material.emissive.copy(c).multiplyScalar(hover?.15:active?.08:0)
 }
 eyes.root.visible=eyeVisible()
 if(eyes.root.visible){
   eyes.setMode(view.ocular||'whole')
   eyes.setHighlight(view.selection,over,view.mono,destination)
 }
 renderer.render(world,camera)
 if(spread!==desired)redraw()
}
// A projected point on the far side must never label the structure in front.
// Render an unlit picking buffer only after a change of camera or layers.
const sampleW=320,sampleH=256, sample=new Uint8Array(sampleW*sampleH*4)
const idTarget=new T.WebGLRenderTarget(sampleW,sampleH)
const indices=Object.keys(regions)
const idMaterials=Object.fromEntries(indices.map((k,i)=>[k,new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color((i+1)/255,0,0)})]))
function visibleMeshes(){return [...parts,...(eyes.root.visible?eyeMeshes:[])].filter(m=>m.visible)}
let lastProjection
function sampleVisible(){
 if(view.flat||drag?.moved||spread!==Number(view.split))return
 const hash=[w,h,yaw,pitch,u,view.layer,view.lobe,view.side,view.ocular,spread,view.solo&&view.selection].join('/')
 if(hash===lastProjection)return
 lastProjection=hash
 const visible=visibleMeshes()
 const playing=signals.visible;signals.visible=false
 for(const m of visible)m.material=idMaterials[key(m)]
 renderer.setRenderTarget(idTarget)
 renderer.render(world,camera)
 renderer.readRenderTargetPixels(idTarget,0,0,sampleW,sampleH,sample)
 renderer.setRenderTarget(null)
 for(const m of visible)m.material=m.shaded
 signals.visible=playing
}
function nearestVisible(k,px,py){
 const id=indices.indexOf(k)+1
 const x0=px*sampleW/w, y0=sampleH-py*sampleH/h
 let best=Infinity,chosen
 for(let y=1;y<sampleH-1;y++) for(let x=1;x<sampleW-1;x++){
   const i=4*(y*sampleW+x)
   if(sample[i]!==id)continue
   if(!ocular[k]&&(sample[i-4]!==id||sample[i+4]!==id||sample[i+4*sampleW]!==id||sample[i-4*sampleW]!==id))continue
   const d=(x-x0)**2+(y-y0)**2
   if(d<best){best=d;chosen=[(x+.5)*w/sampleW,h-(y+.5)*h/sampleH]}
 }
 return chosen
}
function surfacePoint(k) {
 if(view.flat) {
  const coords=(parcels.views?.[staticLayer]||eyeCoords[staticLayer]||{deep,lateral,whole}[staticLayer])?.[k]
  if(!coords)return
  const scale=Math.min(w/1.125,h)*.92
  return [w/2+(coords[0]/100-.5)*scale*1.125,h/2+(coords[1]/100-.5)*scale]
 }
 const side=Math.cos(yaw)>=0?1:-1
 if(ocular[k]){
   if(!eyes.root.visible)return
   pos.fromArray(eyes.anchors[k])
   if(!view.ocular)pos.z*=view.name==='oblique'?-1:side
 }else if(cortex[k]){
   const part=meshInfo()?.parts[k]
   if(!part)return
   pos.fromArray(part.center).addScaledVector(new T.Vector3().fromArray(part.explode),spread)
 }else {
   const m=parts.find(m=>key(m)===k&&m.visible&&(!m.name.includes('_')||m.name.endsWith(side>0?'_L':'_R')))
   if(!m)return
   const [x,y,z]=anchors[k]
   pos.set(x,y,z*side).add(m.position)
 }
 pos.project(camera)
 return nearestVisible(k,w*(1+pos.x)/2,h*(1-pos.y)/2)
}
function labelLayout(){
 const moving=!view.flat&&(drag?.moved||spread!==Number(view.split))
 labels.hidden=lines.hidden=!!moving
 lines.style.visibility=moving?'hidden':''
 if(moving)return
 sampleVisible()
 const inner=view.layer==='inner', small=w<580
 let ids=view.solo?[view.selection]:view.lobe?[...parcels.lobes[view.lobe]]:view.ocular?[...(view.ocular==='cut'?cutKeys:pathKeys)]:inner?inside.slice(1):view.layer==='insula'&&!view.flat?['insula','cingulate','brainstem','cerebellum']:[...surface]
 if(!view.ocular&&eyeVisible())ids.push('eye')
 if(view.selection&&!ids.includes(view.selection))ids.push(view.selection)
 if(view.selection&&(view.guide||view.lobe||view.ocular))ids=[view.selection]
 else if(w<610&&eyeVisible()&&!view.ocular)ids=ids.filter(k=>k!=='brainstem'&&k!=='cerebellum')
 const show=ids.filter(k=>view.tags||k===over)
 if(over&&!show.includes(over)&&ids.includes(over))show.push(over)
 let list=show.map(k=>({k,xy:surfacePoint(k)})).filter(p=>p.xy&&p.xy[0]>0&&p.xy[0]<w&&p.xy[1]>0&&p.xy[1]<h)
 const limit=Math.max(2,2*Math.floor(h/44))
 if(list.length>limit)list=list.sort((a,b)=>Number(b.k===view.selection)-Number(a.k===view.selection)).slice(0,limit)
 const html=[]
 for(const e of [...labels.children])if(!list.some(p=>p.k===e.dataset.region))e.remove()
 const spacing=48
 const leftKeys=inner?['striatum','amygdala','cingulate']:['eye','frontal','temporal','insula']
 for(const p of list){
   p.left=leftKeys.includes(p.k)!==(Math.cos(yaw)<0)
   if(view.name==='free'||view.name==='front'||view.name==='back')p.left=p.xy[0]<w/2
   if(view.name==='oblique'&&small)p.left=['frontal','eye'].includes(p.k)
   if(view.ocular&&list.length===1)p.left=p.xy[0]<w/2
   p.top=p.xy[1]
 }
 if((small||view.lobe||view.ocular)&&list.length>1&&!(view.name==='oblique'&&!view.ocular)) {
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
       tag.title=data.name
       tag.style.setProperty('--part',data.color)
       tag.addEventListener('click',()=>onPick(k))
       labels.append(tag)
     }
     const number=view.lobe?parcels.lobes[view.lobe].indexOf(k)+1:0
     const compact=number&&(w<740||h<415)&&list.length>1
     tag.classList.toggle('number',!!compact)
     tag.textContent=compact?number:data.short||data.name
     tag.setAttribute('aria-label',data.name)
     tag.setAttribute('aria-pressed',view.selection===k)
     const t=tag.offsetWidth
     const inset=small?7:view.ocular?Math.max(13,(w-u*(view.ocular==='cut'?39:202))/2-t-6):clamp((w-u*((inner?94:view.ocular==='cut'?29:view.lobe?meshInfo().size[0]:175)+spread*87))/2-t-24,16,Math.max(18,w*.11))
     const tx=left?inset:w-inset-t
     let ty=py+(i===0?-h*.105:i===group.length-1?h*.075:h*.035)
     if(small)ty=group.length===1?(py>h*.5?h-24:24):i===0?24:i===group.length-1?h-23:py
     if(small&&view.name==='oblique'&&k==='occipital')ty=h*.40
     if(small&&view.ocular&&group.length===3&&i===1)ty=left?70:h-68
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
function flatLayer(){
 if(view.lobe){
  const prefix=view.lobe+'-'
  if(view.split)return prefix+'split'
  if(view.name==='right')return prefix+'medial'
  if(view.name==='left'||!view.selection||parcels.views[prefix+'lateral'][view.selection])return prefix+'lateral'
  return prefix+(parcels.views[prefix+'medial'][view.selection]?'medial':'split')
 }
 if(view.ocular)return view.ocular
 if(['inner','insula'].includes(view.layer))return 'deep'
 return view.layer==='outer'?'lateral':'whole'
}
let previousRender
function draw(){
 if(frame)cancelAnimationFrame(frame)
 frame=0
 if(!ready)return
 if(view.flat){
   const layer=flatLayer()
   canvas.style.backgroundSize=(Math.min(w/1.125,h)*.92*1.125)+'px auto'
   if(layer!==staticLayer){
    staticLayer=layer
    canvas.style.backgroundImage='url(./'+layer+'.webp)'
    const img=new Image()
    mask.width=0
    img.onload=()=>{if(layer!==staticLayer)return;mask.width=img.width;mask.height=img.height;mask.getContext('2d').drawImage(img,0,0)}
    img.src='./'+layer+'-map.png'
   }
 } else {
   const state=[w,h,yaw,pitch,view.zoom,view.mono,view.split,view.selection,view.layer,view.ocular,view.lobe,view.side,view.solo,over].join('/')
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
   if(!mask.width)return
   const id=mask.getContext('2d',{willReadFrequently:true}).getImageData(a*mask.width,c*mask.height,1,1).data[0]
   return view.lobe?parcels.ids[id]:view.ocular?Object.keys(ocular)[id-1]:indices[id-1]
 }
 point.set(x/w*2-1,1-y/h*2)
 ray.setFromCamera(point,camera)
 const hit=ray.intersectObjects(visibleMeshes(),false)[0]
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
 view.side='L'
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
   const [{scene:object},membership]=await Promise.all([new GLTFLoader().loadAsync('./brain.glb'),fetch('./parcels.bin').then(r=>r.arrayBuffer()).then(b=>new Uint8Array(b))])
   eyes=createEyes()
   world.add(eyes.root)
   for(const m of eyes.root.children){m.shaded=m.material;eyeMeshes.push(m)}
   object.traverse(m=>{
    if(!m.isMesh)return
    m.material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:0})
    m.shaded=m.material
    parts.push(m)
    const section=parcels.meshes[m.name]
    if(!section)return
    const indices=m.geometry.index.array
    if(indices.length!==section.count*3)throw Error('Yüzey verisi eşleşmiyor')
    // Use the original vertex buffers for every parcel, replacing only indices.
    const groups={}
    for(let i=0;i<section.count;i++){
     const id=parcels.ids[membership[section.offset+i]]
     ;(groups[id]??=[]).push(indices[3*i],indices[3*i+1],indices[3*i+2])
    }
    for(const [id,faces] of Object.entries(groups)){
     const g=new T.BufferGeometry()
     for(const [attr,values] of Object.entries(m.geometry.attributes))g.setAttribute(attr,values)
     g.setIndex(faces)
     const piece=new T.Mesh(g,m.material.clone())
     piece.name=id+m.name.slice(-2)
     piece.userData.key=id
     piece.shaded=piece.material
     parts.push(piece)
     world.add(piece)
    }
   })
   world.add(object)
   ready=true
   draw()
   $('load').hidden=true
   canvas.addEventListener('webglcontextlost',flat)
 }catch(err){console.warn('Sabit atlas etkin.',err.message);flat()}
 listen()
}
