// Illustrative ray fan. Coordinates follow the optical axis of the cutaway.
const rays=document.getElementById('light-rays')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const fan=[-1,0,1]
let stage='',running=false,start=0,frame=0
function paint(t){
 const progress=Math.min(1,(t%4100)/3400)
 for(const g of rays.children){
   const [guide,light,dot]=g.children
   light.style.strokeDashoffset=String(1-progress)
   const p=guide.getPointAtLength(guide.getTotalLength()*progress)
   dot.setAttribute('cx',p.x)
   dot.setAttribute('cy',p.y)
 }
}
function tick(time){
 if(!running||!stage)return
 paint(Math.max(0,time-start))
 frame=requestAnimationFrame(tick)
}
function set(active){
 cancelAnimationFrame(frame)
 running=active
 if(running){start=performance.now();tick(start)}
 else if(stage)paint(3400)
}
export function toggleLight(){set(!running)}
export function lightRunning(){return running}
export function updateLight(key,project,still){
 if(!key){
  if(stage){stage='';rays.setAttribute('hidden','');set(false)}
  return
 }
 const reset=key!==stage
 if(reset){
  stage=key
  rays.removeAttribute('hidden')
  rays.innerHTML=fan.map(()=>'<g><path stroke="#ffdf89" stroke-width="2" opacity=".62"/><path stroke="#fff7b3" stroke-width="2" pathLength="1" stroke-dasharray="1 1"/><circle r="3.5" fill="#fff" stroke="#ffc045"/></g>').join('')
 }
 fan.forEach((s,i)=>{
   const points=still
    ? [[-35,418+s*65],[58,415+s*65],[136,413+s*47],[226,409+s*38],[557,393]]
    : [[-91,2.8],[-85.55,2.8],[-82.9,2],[-78.8,1.55],[-62.4,0]]
   const d=points.map(([x,y],j)=>(j?'L':'M')+(still?project(x,y):project(x,-48+s*y,32)).join(' ')).join('')
   for(const path of rays.children[i].querySelectorAll('path'))path.setAttribute('d',d)
 })
 if(reset)set(!reduce.matches)
 else paint(running?performance.now()-start:3400)
}
reduce.addEventListener('change',()=>{if(reduce.matches)set(false)})
