import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'

const frames={
 all:[0,87.5,187,120],skin:[0,87.5,187,115],bones:[0,87.5,188,117],muscles:[0,89,184,120],
 joints:[0,81,172,109],neural:[0,138,84,48],circulation:[0,116,123,81],
 lymph:[0,115,107,76],respiratory:[0,142,78,49],digestive:[0,122,114,74],
 urinary:[0,98,58,42],endocrine:[0,138,93,56],reproductive:[0,84,46,40]
}
const featured={
 all:['brain','lungs','heart','liver','stomach','colon','femur','knee'],
 bones:['skull','clavicle','ribs','humerus','spine','pelvis','femur','tibia'],
 muscles:['deltoid','pectoralis','biceps','diaphragm','abdominals','quadriceps','calf']
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const limit=(n,min,max)=>Math.max(min,Math.min(max,n))
function specimen(box,eye,lookup,select,report,progress){
 const canvas=box.querySelector('canvas'),labels=box.querySelector('.spec-labels'),lines=box.querySelector('.spec-lines')
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,1200)
 const scene=new T.Scene(),ray=new T.Raycaster(),pointer=new T.Vector2()
 const abort=new AbortController()
 const on=(el,event,fn)=>el.addEventListener(event,fn,{signal:abort.signal})
 let focused=false,renderer,controls,model,task,dragging=false,frame=0,playing=false,clock=0,t=-1
 let w=0,h=0,system='all',selected='',show=true,flat=false,zoom=1,meta=null
 const center=new T.Vector3()
 const rays=box.querySelector('.spec-rays')
 let beams=[]
 const setting=()=>eye?[0,0,23,33]:frames[system]
 const key=()=>`${eye?'eye':'body'}-${selected||system}`
 function size(){
   w=box.clientWidth;h=box.clientHeight
   if(!w||!h)return
   const [,,height,width]=setting()
   const scale=Math.min(h/height,w/width)
   camera.left=-w/(2*scale);camera.right=-camera.left;camera.top=h/(2*scale);camera.bottom=-camera.top
   camera.updateProjectionMatrix()
   renderer?.setSize(w,h,false)
   redraw()
 }
 function home(){
   focused=false
   const [x,y]=setting()
   center.set(x,y,0)
   camera.position.set(x,y,300)
   camera.lookAt(center)
   camera.zoom=zoom=1
   if(controls){controls.target.copy(center);controls.update()}
   size()
 }
 function flatSize(){const [,,height,width]=setting();return Math.min(h/height,w/width)*zoom}
 function marks(){
   if(flat){
     const [,,height,width]=setting()
     const s=flatSize()
     return (meta?.[key()]||[]).map(([id,x,y,color])=>({id,x:w/2+x*width*s,y:h/2+y*height*s,color}))
   }
   const visible=model.targets.filter(item=>(!eye||item.system===system)&&item.visible!==false&&item.meshes.some(m=>m.visible))
   return visible.map(item=>{
     const point=item.anchor.clone().applyMatrix4(model.root.matrixWorld).project(camera)
     return {id:item.id,x:(1+point.x)*w/2,y:(1-point.y)*h/2,color:item.color}
   })
 }
 function overlay(){
   const points=marks().filter(p=>p.x>=0&&p.x<=w&&p.y>=0&&p.y<=h)
   const paths=[],buttons=[]
   if(show&&!dragging){
     const ids=selected?[selected]:eye?null:featured[system]
     const visible=points.filter(p=>!ids||ids.includes(p.id)).sort((a,b)=>a.y-b.y)
     const capacity=Math.max(1,Math.floor(h/48))
     const columns=[[],[]]
     for(const p of visible.slice(0,2*capacity)){
       const side=p.x<w/2?0:1
       const i=columns[side].length<capacity&&columns[side].length<=columns[1-side].length+1?side:1-side
       columns[i].push(p)
     }
     columns.forEach((col,i)=>col.forEach(({id,x,y,color},j)=>{
       const edge=i?w-10:10
       const pitch=limit(h/Math.max(1,col.length),39,91)
       const ty=col.length===1?limit(y-38,25,h-25):h/2+(j-(col.length-1)/2)*pitch
       const elbow=i?w*.74:w*.26
       paths.push(`<path d="M${edge} ${ty}H${elbow}L${x} ${y}" stroke="${color}" opacity=".8" fill="none"/><circle cx="${x}" cy="${y}" r="3.5" fill="${color}" stroke="white"/>`)
       buttons.push(`<button style="${i?'right':'left'}:5px;top:${ty}px;--dot:${color}" data-part="${id}">${lookup(id)}</button>`)
     }))
   }
   const html=buttons.join('')
   if(labels.dataset.html!==html){labels.innerHTML=html;labels.dataset.html=html}
   lines.innerHTML=paths.join('')
 }
 function flatLight(){
   if(!flat||!eye)return
   if(!animatable()){rays.replaceChildren();return}
   const s=flatSize()
   const set=beams.filter(b=>b.scene===(system==='cells'?'cells':'section'))
   rays.innerHTML=set.map(({start,end,points,color})=>{
     if(t<start||t>end)return ''
     const pos=limit((t-start)/(end-start),0,1)*(points.length-1)
     const i=Math.min(Math.floor(pos),points.length-2)
     const x=points[i][0]+(points[i+1][0]-points[i][0])*(pos-i)
     const y=points[i][1]+(points[i+1][1]-points[i][1])*(pos-i)
     const path=points.slice(0,i+1).map(([a,b])=>(w/2+a*s)+','+(h/2-b*s))
     path.push((w/2+x*s)+','+(h/2-y*s))
     return `<polyline points="${path.join(' ')}" fill="none" stroke="${color}" stroke-width="2"/><circle cx="${w/2+x*s}" cy="${h/2-y*s}" r="4" fill="#fff" stroke="${color}"/>`
   }).join('')
 }
 function draw(){
   frame=0
   if(!w||!h||!box.isConnected||(!flat&&!model))return
   if(!flat){
     camera.updateMatrixWorld()
     renderer.render(scene,camera)
   }else{
     const [,,height,width]=setting()
     const s=flatSize()
     canvas.style.backgroundImage=`url(./anatomy/${key()}.webp)`
     flatLight()
     canvas.style.backgroundSize=`${width*s}px ${height*s}px`
   }
   overlay()
 }
 function redraw(){if(!frame)frame=requestAnimationFrame(draw)}
 const observer=new ResizeObserver(size)
 observer.observe(box)
 const animatable=()=>eye&&['optics','coats','cells'].includes(system)
 function animate(at,play){
   if(!animatable()||!(flat?beams.length:model))return
   cancelAnimationFrame(task)
   t=at;playing=play;clock=performance.now()-at*6200
   function tick(now){
     if(!box.isConnected)return
     if(playing)t=limit((now-clock)/6200,0,1)
     playing=playing&&t<1&&!document.hidden
     if(flat)flatLight()
     else{
       model.animate(t)
       if(!frame&&w&&h)renderer.render(scene,camera)
     }
     progress(t,playing)
     if(playing)task=requestAnimationFrame(tick)
   }
   tick(performance.now())
 }
 function choose(id,group,reset=false){
   const change=system!==group
   selected=id;system=group
   if(change||reset||focused)home()
   cancelAnimationFrame(task);playing=false;t=-1
   if(model&&!flat){
     model.highlight(id||null,system)
     if(eye)model.animate(-1)
     model.root.updateMatrixWorld()
   }
   if(animatable())animate(reduced.matches?1:0,!reduced.matches)
   redraw()
 }
 function command(k){
   if(k==='tags')show=!show
   if(k==='reset')home()
   if(k==='focus'&&model&&!flat){
     const item=model.targets.find(d=>d.id===selected)
     if(!item)return
     camera.position.sub(center)
     center.copy(item.anchor).applyMatrix4(model.root.matrixWorld)
     camera.position.add(center)
     controls.target.copy(center)
     camera.zoom=zoom=eye?2.1:3
     camera.updateProjectionMatrix()
     controls.update()
     focused=true
   }
   if(k==='plus'||k==='minus'){
     zoom=limit(camera.zoom*(k==='plus'?1.27:1/1.27),.72,5)
     camera.zoom=zoom;camera.updateProjectionMatrix()
   }
   if(!flat&&['left','right','flip'].includes(k)){
     const angle=k==='flip'?Math.PI:k==='right'?.28:-.28
     camera.position.sub(center).applyAxisAngle(new T.Vector3(0,1,0),angle).add(center)
     camera.lookAt(center)
     controls?.update()
   }
   if(k==='play')animate(t<0||t>=1?0:t,!playing)
   redraw()
 }
 async function fallback(){
   if(abort.signal.aborted)return
   flat=true;playing=false;cancelAnimationFrame(task)
   controls?.dispose();controls=null
   canvas.classList.add('spec-still')
   try{
     meta=await fetch('./anatomy/views.json').then(r=>r.json())
     if(eye)beams=await fetch('./anatomy/rays.json').then(r=>r.json())
     if(!abort.signal.aborted){home();report('still');choose(selected,system)}
   }catch{if(!abort.signal.aborted)report('error')}
 }
 async function load(){
   const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
   if(!context)return fallback()
   renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
   renderer.setPixelRatio(Math.min(1.75,devicePixelRatio))
   controls=new OrbitControls(camera,canvas)
   controls.enablePan=false;controls.minZoom=.72;controls.maxZoom=5
   controls.minPolarAngle=.1;controls.maxPolarAngle=Math.PI-.1
   controls.addEventListener('change',redraw)
   on(canvas,'webglcontextlost',fallback)
   scene.add(new T.HemisphereLight(0xfffaff,0xffe0dc,1.55))
   for(const [x,y,z,color,power] of [[-4,6,5,0xfff2dc,2],[3,4,-5,0x99cbff,2.2],[4,1,3,0xffeadf,.88]]){
     const lamp=new T.DirectionalLight(color,power)
     lamp.position.set(x,y,z);scene.add(lamp)
   }
   if(eye){
     const {createEyeModel}=await import('./eyeModel.js')
     if(abort.signal.aborted||flat)return
     model=createEyeModel()
   }else{
     const [{createGeneralModel},brain,skin]=await Promise.all([import('./generalModel.js'),new GLTFLoader().loadAsync('./brain.glb'),fetch('./body.bin').then(r=>r.arrayBuffer())])
     if(abort.signal.aborted||flat)return
     model=createGeneralModel(brain.scene,skin)
   }
   scene.add(model.root)
   home()
   choose(selected,system)
   report('ready')
 }
 on(canvas,'pointerdown',e=>{dragging={x:e.clientX,y:e.clientY,moved:!!dragging}})
 on(canvas,'pointermove',e=>{
   if(dragging&&Math.hypot(e.clientX-dragging.x,e.clientY-dragging.y)>6)dragging.moved=true
 })
 on(canvas,'pointercancel',()=>{dragging=false;redraw()})
 on(canvas,'pointerup',e=>{
   const tap=dragging&&!dragging.moved
   dragging=false;redraw()
   if(!tap||(!model&&!flat))return
   const box=canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
   if(!flat){
     pointer.set(2*x/w-1,1-2*y/h)
     ray.setFromCamera(pointer,camera)
     const visible=model.targets.filter(t=>t.visible!==false)
     const hit=ray.intersectObjects(visible.flatMap(t=>t.meshes.filter(m=>m.visible)),false)[0]
     const item=hit&&visible.find(t=>t.meshes.includes(hit.object))
     if(item){select(item.id);return}
   }
   const distance=p=>Math.hypot(p.x-x,p.y-y)
   const near=marks().sort((a,b)=>distance(a)-distance(b))[0]
   if(near&&distance(near)<(flat?30:12))select(near.id)
 })
 on(canvas,'keydown',e=>{
   const k={ArrowRight:'right',ArrowLeft:'left',Home:'reset','+':'plus','=':'plus','-':'minus'}[e.key]
   if(k){e.preventDefault();command(k)}
 })
 on(reduced,'change',()=>{if(playing)animate(t,false)})
 on(document,'visibilitychange',()=>{if(playing&&document.hidden)animate(t,false)})
 load().catch(e=>{console.warn(e.message);fallback()})
 return {choose,command,redraw,seek:value=>animate(value,false),dispose(){
    abort.abort();observer.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(task)
    controls?.dispose()
    scene.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})
    renderer?.dispose();renderer?.forceContextLoss()
 }}
}

export {specimen}
