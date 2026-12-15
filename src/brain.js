import {translate} from './lang.js'
import {updateLight} from './light.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {surface,inside} from './atlas.js'
import {areas as regions,parcels,cortex} from './library.js'
import {createEyes} from './eyes.js'
import {ocular,cutKeys,pathKeys} from './discovery.js'
import eyeCoords from './eyes.json'
import whole from './whole.json'
import separated from './whole-split.json'
import {structures,structureKeys,pose} from './volumes.js'
import {brainScale,difference,cortexKeys} from './comparison.js'
import volumeViews from './volumeViews.json'
import lateral from './lateral.json'
import deep from './deep.json'

const $=id=>document.getElementById(id)
const canvas=$('brain'), scene=$('scene'), lines=$('leaders'), labels=$('labels')
const world=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,1,1200)
const ray=new T.Raycaster(), point=new T.Vector2(), pos=new T.Vector3()
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n))
const presets={measure:[-.32,.28],oblique:[-.74,-.07],cut:[-.42,.10],path:[-.48,-1],left:[-.13,.10],right:[Math.PI+.13,.10],top:[0,Math.PI/2-.002],front:[-Math.PI/2,0],back:[Math.PI/2,0]}
const splitVectors={frontal:[-34,19],parietal:[10,39],temporal:[-29,-30],occipital:[44,6],cerebellum:[25,-30],brainstem:[1,-36],insula:[-32,4],cingulate:[0,20],striatum:[-25,5],thalamus:[20,2],hippocampus:[12,-23],amygdala:[-22,-18],callosum:[5,9]}
const anchors={frontal:[-53,28,47],parietal:[34,40,48],occipital:[73,0,34],temporal:[2,-24,65],cerebellum:[50,-47,32],brainstem:[17,-61,8],thalamus:[8,1,18],amygdala:[-10,-26,26],hippocampus:[11,-19,29],striatum:[-24,2,25],insula:[-17,-4,39],cingulate:[-12,32,7],callosum:[-7,21,1]}
let eyes
let animation, destination=0
const signals=new T.Group()
const dotMaterial=new T.MeshBasicMaterial({color:0xffffff})
for(let i=0;i<5;i++)signals.add(new T.Mesh(new T.SphereGeometry(1.96,16,10),dotMaterial))
signals.visible=false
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
const parts=[], volumeMeshes=[], eyeMeshes=[], pointers=new Map(), mask=document.createElement('canvas')
let renderer,ready=false,w=1,h=1,u=1,pitch=-.07,yaw=-.74,spread=0,frame,over,drag,staticLayer,onPick,onChange
export const view={diff:null,reference:'cm',diffKey:null,group:null,layer:'all',name:'oblique',side:'L',lobe:null,ocular:null,guide:false,selection:null,tags:true,mono:false,solo:false,split:false,zoom:1,flat:false}
const key=m=>m.userData.key||m.name.split('_')[0].replace('basal','striatum')
const deepLinks=new Set(Object.values(structures).map(s=>s.link))
const fullGroup=()=>view.group&&!slice&&!view.lobe&&!view.ocular&&!view.solo&&view.layer==='all'&&!view.selection
const groupSize=()=>fullGroup()?brainScale(view.group):1
const regionKey=m=>volumeMeshes.includes(m)&&view.layer!=='measure'&&!view.diff?structures[key(m)].link:key(m)
const diffPart=k=>view.diff==='area'?cortexKeys.includes(k):structureKeys.includes(k)
function present(k) {
  if(view.diff==='area')return !!cortex[k]||!parcels.lobes[k]
  if(fullGroup()&&deepLinks.has(k))return false
  if(view.ocular||view.layer==='measure')return false
  if(view.solo)return k===view.selection
  if(view.lobe||cortex[k])return !!view.lobe&&view.lobe===cortex[k]?.parent
  if(view.layer==='inner')return inside.includes(k)&&k!=='insula'
  if(view.layer==='insula')return ['insula','cingulate','callosum','brainstem','cerebellum'].includes(k)
  if(view.layer==='outer')return surface.includes(k)
  return true
}
const meshInfo=()=>parcels.meshes[view.lobe+'_'+view.side]
const eyeVisible=()=>!view.lobe&&!view.solo&&view.layer==='all'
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
 if(view.layer==='measure')return presets.measure
 return view.layer==='all'&&!view.solo?presets.oblique:presets.left
}
export function setView(name){
 view.name=name||(view.layer==='measure'?'measure':view.lobe?'lobe':view.ocular||((view.layer==='all'&&!view.solo)?'oblique':'left'))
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
 if(view.layer==='measure'||view.lobe||view.ocular||previous||priorEye||force||region&&!present(region)||inside.includes(region)){
   view.layer=region==='insula'?'insula':inside.includes(region)?'inner':'all'
   if(view.lobe!==previous||!view.lobe||force){
    view.split=!!(view.flat&&view.lobe&&view.selection&&!['lateral','medial'].some(face=>parcels.views[view.lobe+'-'+face][view.selection]))
    spread=0
   }
   setView()
 }else draw()
}
export function inspectVolumes(){
 stopSignals()
 Object.assign(view,{layer:'measure',lobe:null,ocular:null,selection:null,split:false,solo:false,guide:false,mono:false})
 spread=0
 setView()
}
let spreadStart=0,spreadFrom=0
export function separate(){
 if(view.diff||view.ocular||view.layer==='measure'||view.flat&&!view.lobe&&view.layer!=='all')return
 spreadStart=performance.now();spreadFrom=spread
 view.split=!view.split;view.solo=false;view.zoom=1
 if(view.lobe)setView()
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
// The projected section and mesh share FreeSurfer coordinates (mm).
const cut=new T.Plane()
let slice=null
function sectionMesh(){
 const g=new T.PlaneGeometry(192,192)
 const plane=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.93}))
 const edges=new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:'#ffa674'}))
 plane.add(edges)
 world.add(plane)
 return plane
}
export function moveSlice(axis,coordinate,source){
 if(view.flat)return
 const changed=slice?.axis!==axis
 if(!slice)slice={mesh:sectionMesh()}
 const {mesh}=slice
 slice.axis=axis
 mesh.position.set(-1.229,-.0892067,.13863754)
 mesh.position[axis]=coordinate
 const x=new T.Vector3(1,0,0),y=new T.Vector3(0,1,0),z=new T.Vector3(0,0,1)
 const basis=axis==='x'?[z,y,x.negate()]:axis==='y'?[z,x.negate(),y.negate()]:[x,y,z]
 mesh.setRotationFromMatrix(new T.Matrix4().makeBasis(...basis))
 if(source){
   if(!mesh.material.map){
    const texture=new T.CanvasTexture(source)
    texture.colorSpace=T.SRGBColorSpace
    mesh.material.map=texture;mesh.material.needsUpdate=true
   }
   mesh.material.map.needsUpdate=true
 }
 mesh.visible=!!source
 previousRender=null
 if(changed)orientSlice()
 else draw()
}
export function orientSlice(){
 if(!slice)return
 view.zoom=1;view.name='free'
 ;[yaw,pitch]={x:[-.68,.26],y:[-.71,-.46],z:[-.95,.18]}[slice.axis]
 draw()
}
export function clearSlice(){
 if(!slice)return
 const {mesh}=slice
 world.remove(mesh)
 mesh.material.map?.dispose()
 for(const m of [mesh,...mesh.children]){m.material.dispose();m.geometry.dispose()}
 slice=null
 if(renderer)renderer.clippingPlanes=[]
 lastProjection=previousRender=null
 draw()
}

// In a glass view only the nearest transparent surface should contribute.
const shellMaterial=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,colorWrite:false})
const depthMeshes=new Map()
function paint(m,k){
 const mat=m.shaded
 const value=view.diff&&diffPart(k)?difference(view.diff,view.group,view.reference,m.name):null
 const ghost=!!view.diff&&!value?.delta
 if(ghost!==mat.transparent){
   mat.transparent=ghost
   mat.depthWrite=!ghost
   mat.forceSinglePass=true
   mat.opacity=ghost?.32:1
   mat.needsUpdate=true
   m.renderOrder=ghost?9:0
 }
 if(!view.diff)return
 if(ghost){
   if(!depthMeshes.has(m)){
    const copy=new T.Mesh(m.geometry,shellMaterial)
    copy.renderOrder=8
    depthMeshes.set(m,copy)
    world.add(copy)
   }
   const copy=depthMeshes.get(m)
   copy.position.copy(m.position)
   copy.scale.copy(m.scale)
   copy.visible=true
 }
 const selected=view.diffKey===k
 mat.color.set(ghost?'#a7b2ca':value.color)
 if(view.diffKey&&!selected&&!ghost)mat.color.multiplyScalar(.58)
 mat.emissive.copy(mat.color).multiplyScalar(ghost?.05:selected?.34:.16)
}
function updateModel(){
 for(const copy of depthMeshes.values())copy.visible=false
 const desired=view.split?1:0
 // A slow software renderer should finish in the next available frame.
 const fraction=clamp((performance.now()-spreadStart)/390,0,1)
 if(spread!==desired)spread=reduce.matches||fraction>=1||spreadFrom===desired?desired:desired+(spreadFrom-desired)*(1-fraction)**3
 const inner=view.layer==='inner'
 const narrow=w<570
 const margin=view.tags?(narrow?1.14:1.41):1.10
 let width=(inner?112:181)*margin+spread*(inner?75:126)
 let height=(inner?86:150)*(narrow?1.33:1.21)+spread*(inner?69:90)
 const target=new T.Vector3()
 if(view.layer==='measure'){
   target.set(-5,-10,0);width=120*margin;height=narrow?147:132
 }else if(view.ocular==='cut'){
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
   // Leave two name columns around the model instead of covering small parcels.
   if(view.tags&&!view.selection&&w<740)width=Math.max(width,projected*w/Math.max(125,w-2*Math.min(w*.23,99)))
   height=Math.max(26,vertical*1.15)*(narrow?1.32:1.05)
 }else if(view.name==='oblique'){
   target.set(-5,-3,0)
 }
 if(slice){width=287;height=255;target.set(0,0,0)}
 u=Math.min(w/width,h/height)*view.zoom*groupSize()
 camera.left=-w/(2*u);camera.right=-camera.left
 camera.top=h/(2*u);camera.bottom=-camera.top
 camera.position.set(420*Math.sin(yaw)*Math.cos(pitch),420*Math.sin(pitch),420*Math.cos(yaw)*Math.cos(pitch)).add(target)
 camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 if(slice){
   const {mesh,axis}=slice
   cut.normal.set(0,0,0)
   cut.normal[axis]=camera.position[axis]>0?-1:1
   cut.constant=-mesh.position[axis]*cut.normal[axis]+.12
   renderer.clippingPlanes=mesh.visible?[cut]:[]
 }
 for(const m of parts){
   const k=key(m), active=k===view.selection,hover=over===k
   m.visible=present(k)&&(view.diff||!cortex[k]||m.name.endsWith('_'+view.side))
   if(!m.visible)continue
   if(view.diff)m.position.set(0,0,0)
   else if(cortex[k])m.position.fromArray(meshInfo().parts[k].explode).multiplyScalar(spread)
   else{
    const [x,y]=splitVectors[k]
    m.position.set(x*spread,y*spread,(m.name.endsWith('_L')?1:m.name.endsWith('_R')?-1:0)*11*spread)
   }
   const c=m.material.color.set(view.mono&&!active?'#e6bcad':regions[k].color)
   if(view.selection&&!active&&!hover)c.lerp(new T.Color('#62687a'),.53).multiplyScalar(.55)
   if(hover||active)c.multiplyScalar(1.16)
   m.material.emissive.copy(c).multiplyScalar(hover?.15:active?.08:0)
   paint(m,k)
 }
 for(const m of volumeMeshes){
   m.visible=view.layer==='measure'||!!fullGroup()&&view.diff!=='area'
   if(!m.visible)continue
   const k=key(m), active=k===view.selection
   const combined=view.layer!=='measure'
   const {scale,position}=pose(view.group,k,m.name.slice(-1),combined?groupSize():0)
   if(combined&&spread){
    const [x,y]=splitVectors[structures[k].link]
    position[0]+=x*spread;position[1]+=y*spread
    position[2]+=(m.name.endsWith('_L')?11:-11)*spread
   }
   m.scale.setScalar(scale)
   m.position.fromArray(position)
   const c=m.material.color.set(structures[k].color)
   if(view.selection&&!active&&k!==over)c.multiplyScalar(.43)
   m.material.emissive.copy(c).multiplyScalar(active||over===k?.17:0)
   paint(m,k)
 }
 eyes.root.visible=!slice&&eyeVisible()
 if(eyes.root.visible){
   // Both globes and their nerves move as one intact unit when the brain is separated.
   eyes.root.position.set(-52*spread,-18*spread,0)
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
const indices=[...new Set([...Object.keys(regions),...structureKeys])]
const idMaterials=Object.fromEntries(indices.map((k,i)=>[k,new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color((i+1)/255,0,0)})]))
function visibleMeshes(){return view.layer==='measure'?volumeMeshes:[...parts,...volumeMeshes,...(eyes.root.visible?eyeMeshes:[])].filter(m=>m.visible)}
let lastProjection
function sampleVisible(){
 if(view.flat||drag?.moved||spread!==Number(view.split))return
 const hash=[w,h,yaw,pitch,u,view.layer,view.lobe,view.side,view.ocular,view.group,spread,view.solo&&view.selection].join('/')
 if(hash===lastProjection)return
 lastProjection=hash
 const visible=visibleMeshes()
 const playing=signals.visible;signals.visible=false
 for(const m of visible)m.material=idMaterials[regionKey(m)]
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
function flatSize(){
 const reserve=view.lobe&&view.tags&&!view.selection&&w<740?2*Math.min(w*.20,96):0
 return Math.min((w-reserve)/1.125,h)*.92*(view.diff?1:groupSize())
}
function surfacePoint(k) {
 if(view.flat) {
  const coords=(parcels.views?.[staticLayer]||eyeCoords[staticLayer]||volumeViews[staticLayer]||{deep,lateral,whole,'whole-split':separated}[staticLayer])?.[k]
  if(!coords)return
  const scale=flatSize()
  return [w/2+(coords[0]/100-.5)*scale*1.125,h/2+(coords[1]/100-.5)*scale]
 }
 const side=Math.cos(yaw)>=0?1:-1
 if(view.layer==='measure'){
   pos.fromArray(pose(view.group,k,side===1?'L':'R').anchor)
 }else if(ocular[k]){
   if(!eyes.root.visible)return
   pos.fromArray(eyes.anchors[k])
   if(!view.ocular)pos.z*=view.name==='oblique'?-1:side
   pos.applyMatrix4(eyes.root.matrixWorld)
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
 if(view.diff||slice&&!view.flat){
  labels.replaceChildren();lines.replaceChildren();return
 }
 const moving=!view.flat&&(drag?.moved||spread!==Number(view.split))
 labels.hidden=lines.hidden=!!moving
 lines.style.visibility=moving?'hidden':''
 if(moving)return
 sampleVisible()
 const inner=view.layer==='inner', small=w<580
 let ids=view.solo?[view.selection]:view.lobe?[...parcels.lobes[view.lobe]]:view.ocular?[...(view.ocular==='cut'?cutKeys:pathKeys)]:inner?inside.slice(1):view.layer==='insula'&&!view.flat?['insula','cingulate','brainstem','cerebellum']:[...surface]
 if(view.layer==='measure')ids=[...structureKeys]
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
 if((small||view.lobe||view.ocular||view.layer==='measure')&&list.length>1&&!(view.name==='oblique'&&!view.ocular)) {
   list.sort((a,b)=>a.xy[0]-b.xy[0])
   list.forEach((p,i)=>p.left=i<Math.ceil(list.length/2))
 }
 for(const left of [false,true]){
   const group=list.filter(p=>p.left===left).sort((a,b)=>a.top-b.top)
   let last=-25
   const separation=Math.min(spacing,(h-48)/Math.max(1,group.length-1))
   for(const [i,p] of group.entries()){
     const {k,xy:[px,py]}=p, data=view.layer==='measure'?structures[k]:regions[k]
     let tag=labels.querySelector('[data-region="'+k+'"]')
     if(!tag){
       tag=document.createElement('button')
       tag.className='tag';tag.dataset.region=k
       tag.title=data.name
       tag.style.setProperty('--part',data.color)
       tag.addEventListener('click',()=>onPick(k))
       labels.append(tag)
     }
     const compact=view.lobe&&w<740&&list.length>1
     tag.classList.toggle('small-part',!!compact)
     tag.textContent=translate(data.short||data.name)
     tag.title=data.name
     tag.setAttribute('aria-label',data.short?data.short+' · '+data.name:data.name)
     tag.setAttribute('aria-pressed',view.selection===k)
     const t=tag.offsetWidth
     const inset=compact?4:small?7:view.ocular?Math.max(13,(w-u*(view.ocular==='cut'?39:202))/2-t-6):clamp((w-u*((inner?94:view.ocular==='cut'?29:view.lobe?meshInfo().size[0]:175)+spread*87))/2-t-24,16,Math.max(18,w*.11))
     const tx=left?inset:w-inset-t
     let ty=py+(i===0?-h*.105:i===group.length-1?h*.075:h*.035)
     if(small)ty=group.length===1?(py>h*.5?h-24:24):i===0?24:i===group.length-1?h-23:py
     if(compact&&group.length>1)ty=23+i*(h-46)/(group.length-1)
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
 if(view.diff)return 'diff-'+view.diff+'-'+view.group+'-'+view.reference
 if(view.lobe){
  const prefix=view.lobe+'-'
  if(view.split)return prefix+'split'
  if(view.name==='right')return prefix+'medial'
  if(view.name==='left'||!view.selection||parcels.views[prefix+'lateral'][view.selection])return prefix+'lateral'
  return prefix+(parcels.views[prefix+'medial'][view.selection]?'medial':'split')
 }
 if(view.ocular)return view.ocular
 if(view.layer==='measure')return 'volume-'+view.group
 if(view.layer==='all'&&view.split)return 'whole-split'
 if(['inner','insula'].includes(view.layer))return 'deep'
 return view.layer==='outer'?'lateral':'whole'
}
let previousRender
function draw(){
 if(frame)cancelAnimationFrame(frame)
 frame=0
 if(!ready||!w||!h){updateLight(null);return}
 if(view.flat){
   const layer=flatLayer()
   canvas.style.backgroundSize=(flatSize()*1.125)+'px auto'
   if(layer!==staticLayer){
    staticLayer=layer
    canvas.style.backgroundImage='url(./'+layer+'.webp)'
    const img=new Image()
    mask.width=0
    img.onload=()=>{if(layer!==staticLayer)return;mask.width=img.width;mask.height=img.height;mask.getContext('2d').drawImage(img,0,0)}
    img.src='./'+layer+'-map.png'
   }
 } else {
   const state=[w,h,yaw,pitch,view.zoom,view.mono,view.split,view.selection,view.layer,view.ocular,view.lobe,view.side,view.solo,view.group,view.diff,view.reference,view.diffKey,over].join('/')
   if(!w||!h)return
   if(previousRender!==state||spread!==Number(view.split))updateModel()
   previousRender=state
 }
 const optical=view.ocular==='cut'&&(!view.selection||['cornea','iris','lens','retina'].includes(view.selection))
 updateLight(optical?(view.selection||'eye'):null,(x,y,z)=>{
   if(view.flat)return [w/2+(x-450)*flatSize()/800,h/2+(y-400)*flatSize()/800]
   pos.set(x,y,z).project(camera)
   return [(1+pos.x)*w/2,(1-pos.y)*h/2]
 },view.flat)
 labelLayout()
}
export {draw}
function pick(e){
 const b=canvas.getBoundingClientRect()
 const x=e.clientX-b.left,y=e.clientY-b.top
 if(view.flat){
   const scale=flatSize()
   const a=(x-w/2)/(scale*1.125)+.5, c=(y-h/2)/scale+.5
   if(a<0||a>=1||c<0||c>=1)return
   if(!mask.width)return
   const id=mask.getContext('2d',{willReadFrequently:true}).getImageData(a*mask.width,c*mask.height,1,1).data[0]
   return view.layer==='measure'?structureKeys[id-1]:view.lobe?parcels.ids[id]:view.ocular?Object.keys(ocular)[id-1]:indices[id-1]
 }
 point.set(x/w*2-1,1-y/h*2)
 ray.setFromCamera(point,camera)
 const visible=visibleMeshes()
 const hit=ray.intersectObjects(view.diff?visible.filter(m=>diffPart(key(m))&&!m.shaded.transparent):visible,false)[0]
 return hit&&regionKey(hit.object)
}
function listen(){
 // Resolve the hit before the view changes. Wait for click to change layout so
 // the tap's synthesized click cannot land on a newly placed link.
 let pendingPick
 canvas.addEventListener('pointerdown',e=>{
   pendingPick=null
   canvas.setPointerCapture(e.pointerId)
   pointers.set(e.pointerId,e)
   drag={x:e.clientX,y:e.clientY,moved:pointers.size>1}
   over=null
 })
 const gap=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 canvas.addEventListener('pointermove',e=>{
   const prev=pointers.get(e.pointerId)
   if(!prev){
    if(e.pointerType==='mouse'&&!slice&&!view.diff){
     const px=Math.floor(e.offsetX*sampleW/w),py=sampleH-1-Math.floor(e.offsetY*sampleH/h)
     const k=view.flat?pick(e):indices[sample[(py*sampleW+px)*4]-1]
     if(k!==over){over=k;canvas.style.cursor=k?'pointer':'grab';redraw()}
    }
    return
   }
   const dist=pointers.size===2?gap():0
   pointers.set(e.pointerId,e)
   if(!drag)return
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>(e.pointerType==='touch'?10:6))drag.moved=true
   if(!drag.moved||view.flat)return
   if(dist)zoom(gap()/dist)
   else orbit((e.clientX-prev.clientX)*.009,(e.clientY-prev.clientY)*.009)
 })
 canvas.addEventListener('pointerleave',()=>{if(over){over=null;redraw()}})
 canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);drag=null;redraw()})
 canvas.addEventListener('pointerup',e=>{
   pointers.delete(e.pointerId)
   pendingPick=drag&&!drag.moved&&!slice?pick(e):null
   if(!pointers.size){drag=null;redraw();onChange()}
 })
 canvas.addEventListener('click',()=>{
   const k=pendingPick
   pendingPick=null
   if(k)onPick(k)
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
   const [{scene:object},membership,{scene:volumeObject}]=await Promise.all([new GLTFLoader().loadAsync('./brain.glb'),fetch('./parcels.bin').then(r=>r.arrayBuffer()).then(b=>new Uint8Array(b)),new GLTFLoader().loadAsync('./volumes.glb')])
   volumeObject.traverse(m=>{
     if(!m.isMesh)return
     m.material=m.shaded=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62})
     m.visible=false
     volumeMeshes.push(m)
   })
   world.add(volumeObject)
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
