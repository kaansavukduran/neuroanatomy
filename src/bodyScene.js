import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createBody} from './bodyModel.js'

const shots={
 all:[0,87.5,186,124],head:[0,162,30,24],trunk:[0,116,84,55],
 arm:[29,111,92,60],leg:[0,49,105,59]
}
const tags={
 all:[['cn2','heart','cord','sciatic'],['axillary','stomach','median','tibial']],
 head:[['cn3','cn1','cn7','cn12'],['cn2','cn8','cn5','cervical']],
 trunk:[['phrenic','intercostal','intestine','pudendal'],['lungs','heart','stomach','bladder']],
 arm:[['axillary','musculocutaneous','ulnar'],['radial','median']],
 leg:[['obturator','sciatic','tibial'],['femoral','fibular']]
}
const tagText={
 cn1:'Burun',cn2:'Göz',cn3:'Göz kapağı',cn5:'Yüz',cn7:'Mimik',cn8:'İç kulak',cn12:'Dil',
 cord:'Omurilik',heart:'Kalp',stomach:'Mide',sciatic:'Siyatik',median:'Median',axillary:'Omuz',tibial:'Tibial',
 phrenic:'Diyafram',lungs:'Akciğer',intercostal:'Göğüs',intestine:'Bağırsak',bladder:'Mesane',pudendal:'Pelvis',
 cervical:'Boyun',musculocutaneous:'Dirsek',ulnar:'Ulnar',radial:'Radyal',obturator:'Uyluk içi',femoral:'Femoral',fibular:'Fibular'
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
function bodyScene(box,onPick,setPlaying,ready){
 const canvas=box.querySelector('canvas'),links=box.querySelector('.nerve-paths'),labels=box.querySelector('.nerve-labels'),pulse=box.querySelector('.pulse')
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-61,61,93,-93,.01,1000)
 const point=new T.Vector2(),ray=new T.Raycaster()
 const controller=new AbortController()
 const on=(el,type,cb)=>el.addEventListener(type,cb,{signal:controller.signal})
 let gl,flat=false,controls,model,targets={},from,w,h,unit,turn=0,scale=1,preset='all',showTags=true
 let id='',flow='both',playing=false,frame=0,started=0,dirty=true,dragging=false
 let paths=[],active=0,track=[]
 const armSide=()=>paths[active]?.side==='right'?-1:1
 const getCenter=()=>new T.Vector3(shots[preset][0]*armSide(),shots[preset][1],0)
 const project=v=>{const p=v.clone().project(cam);return [(1+p.x)*w/2,(1-p.y)*h/2]}
 function signal(active){
   playing=active
   setPlaying(playing)
   pulse.setAttribute('hidden','')
   if(playing){
     started=performance.now()
     schedule()
   }
 }
 function advance(time){
   const phase=Math.max(0,time-started)/2150
   if(document.hidden||phase>=(flow==='both'?2:1))return signal(false)
   // Each point corresponds to one ring of the 3D tube. Keep its position
   // along the nerve independent of foreshortening when the view turns.
   const f=phase%1
   const t=(flow==='in'||phase>=1?1-f:f)*(track.length-1)
   const i=Math.min(Math.floor(t),track.length-2)
   const [x,y]=track[i],[nx,ny]=track[i+1]
   pulse.setAttribute('cx',x+(nx-x)*(t-i))
   pulse.setAttribute('cy',y+(ny-y)*(t-i))
   pulse.removeAttribute('hidden')
   schedule()
 }
 function position(){
   const at=getCenter()
   cam.position.set(300*Math.sin(turn),0,300*Math.cos(turn)).add(at)
   cam.lookAt(at)
   cam.zoom=scale
   cam.updateProjectionMatrix()
   if(controls){controls.target.copy(at);controls.update()}
   redraw()
 }
 function overlay(){
   const lines=[],buttons=[]
   if(showTags&&!dragging){
    tags[preset].forEach((side,i)=>{
      const list=side.map(k=>{
        const item=targets[k],part=k==='cord'?.26:k==='sciatic'||k==='musculocutaneous'||k==='radial'||k==='intercostal'?.65:k==='tibial'||k==='fibular'?.87:1
        const right=(Math.cos(turn)>=0)===(i===1)
        const branch=preset==='arm'?armSide()>0:right
        const {curve,side}=item.branches[branch?item.branches.length-1:0]
        const [x,y]=project(curve.getPointAt(part))
        return {k,x,y,side,color:item.color}
      }).filter(({x,y})=>x>0&&x<w&&y>0&&y<h).sort((a,b)=>a.y-b.y)
      list.forEach(({k,x,y,side,color},j)=>{
        const py=22+(h-44)*(j+.34)/(list.length-.32)
        const px=i?w-10:10
        const joint=i?w*.75:w*.25
        const selected=k===id
        lines.push(`<path d="M${px} ${py}H${joint} L${x} ${y}" stroke="${selected?'white':color}" opacity="${selected?1:.55}"/><circle cx="${x}" cy="${y}" r="3" fill="${color}" stroke="#13151c"/>`)
        buttons.push(`<button data-nerve="${k}" data-side="${side}" style="${i?'right':'left'}:5px;top:${py}px;--tint:${color}" aria-pressed="${selected}">${tagText[k]}</button>`)
      })
    })
   }
   if(id){
     const projected=paths.map(path=>path.points.map(project))
     track=projected[active]
     const d=projected.map(line=>line.map((p,i)=>(i?'L':'M')+p.join(' ')).join('')).join('')
     lines.unshift(`<path d="${d}" stroke="${targets[id].color}" stroke-width="5" opacity=".48"/><path d="${d}" stroke="white" stroke-width="1.55"/>`)
   }
   links.innerHTML=lines.join('')
   const next=buttons.join('')
   if(next!==labels.dataset.layout){labels.innerHTML=next;labels.dataset.layout=next}
 }
 // A single frame updates the canvas, nerve paths and light in this order.
 // Signal-only frames reuse the projected path without redrawing the model.
 function draw(time){
   frame=0
   if(!model||!box.isConnected||!w||!h)return
   if(dirty){
     dirty=false
     renderModel()
     overlay()
   }
   if(playing)advance(time)
 }
 function renderModel(){
   cam.updateMatrixWorld()
   if(gl)gl.render(scene,cam)
   else{
     canvas.style.backgroundImage=`url(./body-${Math.cos(turn)<0?'back':'front'}.webp)`
     const [x,y]=project(new T.Vector3(0,87.5,0))
     const s=unit*scale
     canvas.style.backgroundSize=`${122*s}px ${186*s}px`
     canvas.style.backgroundPosition=`${x-61*s}px ${y-93*s}px`
   }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function redraw(){dirty=true;schedule()}
 function size(){
   w=box.clientWidth;h=box.clientHeight
   if(!w||!h)return
   const [,,height,width]=shots[preset]
   unit=Math.min(h/height,w/width)
   cam.left=-w/(2*unit);cam.right=-cam.left
   cam.top=h/(2*unit);cam.bottom=-cam.top
   cam.updateProjectionMatrix()
   if(gl)gl.setSize(w,h,false)
   redraw()
 }
 function fixed(){
   controls?.dispose();controls=null
   gl?.dispose();gl=null
   flat=true
   turn=Math.cos(turn)<0?Math.PI:0
   canvas.classList.add('body-still')
   canvas.setAttribute('aria-label','Sabit vücut haritası. Ön ve arka görünümleri düğmelerle değiştir.')
   position()
   ready(true)
 }
 const observer=new ResizeObserver(size)
 observer.observe(box)
 async function load(){
   const [brain,data]=await Promise.all([new GLTFLoader().loadAsync('./brain.glb'),fetch('./body.bin').then(r=>r.arrayBuffer())])
   if(controller.signal.aborted)return
   model=createBody(brain.scene,data)
   targets=Object.fromEntries(model.targets.map(t=>[t.id,t]))
   scene.add(model.root,new T.HemisphereLight(0xfff9f2,0xffd9e1,1.4))
   for(const [x,y,z,power,color] of [[-3,6,4,2,0xfff4e8],[2,5,-5,2.6,0x8bd9ff],[3,2,4,.97,0xffe4e4]]){
     const light=new T.DirectionalLight(color,power)
     light.position.set(x,y,z);scene.add(light)
   }
   try{
     const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
     if(!context)throw Error('WebGL 2')
     gl=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
     gl.setPixelRatio(Math.min(devicePixelRatio,2))
     controls=new OrbitControls(cam,canvas)
     controls.enablePan=false
     controls.minZoom=.8;controls.maxZoom=3.6
     controls.minPolarAngle=controls.maxPolarAngle=Math.PI/2
     controls.addEventListener('change',()=>{turn=controls.getAzimuthalAngle();scale=cam.zoom;redraw()})
     on(canvas,'webglcontextlost',fixed)
   }catch{fixed()}
   size();position()
   model.root.updateMatrixWorld()
   select(id,flow,selectedSide)
   if(!flat)ready(false)
 }
 let selectedSide
 function select(next,direction,side){
   signal(false)
   id=next;flow=direction;selectedSide=side
   if(!model)return
   paths=id?targets[id].branches.map(b=>({...b,points:b.curve.getSpacedPoints(b.segments)})):[]
   active=id?paths.findIndex(b=>side?b.side===side:b.curve===targets[id].curve):0
   if(active<0)active=0
   if(preset==='arm')position()
   model.highlight(id)
   redraw()
 }
 function command(key){
   if(key==='play'){
     if(model&&id)signal(!playing)
     return
   }
   if(key==='tags')showTags=!showTags
   else if(key==='flip')turn=Math.cos(turn)<0?0:Math.PI
   else if(key==='left'||key==='right')turn+=(key==='left'?-1:1)*(flat?Math.PI:.32)
   else if(key==='plus'||key==='minus')scale=clamp(scale*(key==='plus'?1.25:.8),.8,3.6)
   else if(Object.hasOwn(shots,key)){
     preset=key;scale=1;turn=0;size()
   }
   position()
 }
 on(canvas,'pointerdown',e=>{from=[e.clientX,e.clientY]})
 on(canvas,'pointermove',e=>{
   if(from&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>5){
    dragging=true;redraw()
   }
 })
 function end(){dragging=false;from=null;redraw()}
 on(canvas,'pointercancel',end)
 on(canvas,'pointerup',e=>{
   const tap=from&&!dragging
   end()
   if(!tap||!model)return
   const b=canvas.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top
   point.set(x/w*2-1,1-y/h*2)
   ray.setFromCamera(point,cam)
   const hit=ray.intersectObjects(model.targets.flatMap(t=>t.meshes),false)[0]
   let near=hit?.object.userData.bodyId,dist=hit?0:10
   let side=hit&&targets[near].branches.length>1?(hit.point.x<0?'right':'left'):undefined
   if(!near)for(const t of model.targets)for(const item of t.branches){
     for(const p of item.curve.getPoints(38)){
       const [a,b]=project(p),d=Math.hypot(x-a,y-b)
       if(d<dist){dist=d;near=t.id;side=item.side}
     }
   }
   if(near)onPick(near,side)
 })
 on(canvas,'keydown',e=>{
   const key={ArrowLeft:'left',ArrowRight:'right','+':'plus','=':'plus','-':'minus',Home:'all'}[e.key]
   if(key){e.preventDefault();command(key)}
 })
 on(motion,'change',()=>signal(false))
 on(document,'visibilitychange',()=>{if(document.hidden)signal(false)})
 load().catch(e=>{if(!controller.signal.aborted){console.warn(e.message);ready(null)}})
 return {select,command,dispose(){
    controller.abort()
    cancelAnimationFrame(frame)
    observer.disconnect();controls?.dispose()
    scene.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})
    gl?.dispose()
    gl?.forceContextLoss()
 }}
}

export {bodyScene}
