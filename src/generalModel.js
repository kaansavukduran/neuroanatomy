import * as T from 'three'
import {createBody} from './bodyModel.js'

// Original schematic geometry, in centimetres. +X is anatomical left, +Z anterior.
// The same local coordinate system is used for the shell, the brain and each organ.
const V=T.Vector3
const tau=2*Math.PI
const vec=p=>new V(p[0],p[1],p[2])
const m=(a,b,f)=>a+(b-a)*f
const up=new V(0,1,0),front=new V(0,0,1)
const cache=new Map()
function rgb(hex){
 if(!cache.has(hex))cache.set(hex,new T.Color(hex))
 return cache.get(hex)
}

// Smooth an array of cross sections without oscillations in narrow passages.
function sample(rows,steps){
 const result=[]
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1], b=rows[i], p=rows[i-2]||a, q=rows[i+1]||b
  for(let j=0;j<steps;j++){
   const t=j/steps, u=1-t
   result.push(a.map((v,k)=>{
    const e=b[k], d0=(e-p[k])*.5,d1=(q[k]-v)*.5
    return (1+2*t)*u*u*v+t*u*u*d0+(1+2*u)*t*t*e-u*t*t*d1
   }))
  }
 }
 return [...result,rows.at(-1)]
}

// All geometry for one selectable structure shares a single vertex-colour mesh.
function sculpt(targets){
 const bins=new Map()
 let mirror=1
 function shell(id,rows,n,point,tint,flip=false){
  if(!bins.has(id))bins.set(id,{p:[],c:[],f:[]})
  const {p,c,f}=bins.get(id),first=p.length/3, size=rows.length
  function face(a,b,d){
    if(flip!==(mirror<0))f.push(d,b,a)
    else f.push(a,b,d)
  }
  for(let j=0;j<size;j++){
    const start=first+j*n
    for(let k=0;k<n;k++){
      const t=k*tau/n
      const pt=point(rows[j],t,j,k)
      const col=rgb(typeof tint==='function'?tint(j/(size-1),t,j):tint||targets.get(id).color)
      p.push(mirror*pt[0],pt[1],pt[2])
      c.push(col.r,col.g,col.b)
      const a=start+k,b=start+(k+1)%n
      if(j){face(a-n,b-n,b);face(a-n,b,a)}
    }
  }
  const last=first+(size-1)*n
  for(let k=2;k<n;k++){
    face(first,first+k,first+k-1)
    face(last,last+k-1,last+k)
  }
 }
 // [y, x, z, lateral radius, anterior radius], ordered from top to bottom.
 function loft(id,rows,tint,shape,n=24){
  const slices=sample(rows,4)
  shell(id,slices,n,([y,x,z,w,d],a,i)=>{
    const u=Math.cos(a),v=Math.sin(a)
    const point=[x+u*Math.max(.006,w),y,z+v*Math.max(.006,d)]
    return shape?shape(point,u,v,i/(slices.length-1)):point
  },tint)
 }
 function egg(id,p,r,tint,angles,shape){
  const n=Math.max(...r)<.75?10:Math.max(...r)<2?14:22
  const k=Math.ceil(n*.65)
  const slices=Array.from({length:k+1},(_,i)=>Math.PI*(.001+.998*i/k))
  const rot=angles?new T.Quaternion().setFromEuler(new T.Euler(...angles)):null
  shell(id,slices,n,(b,a)=>{
    const x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a)
    const pt=shape?vec(shape(x,y,z)):new V(x*r[0],y*r[1],z*r[2])
    if(rot)pt.applyQuaternion(rot)
    return [p[0]+pt.x,p[1]+pt.y,p[2]+pt.z]
  },tint)
 }
 // A moving orthonormal frame keeps the elliptical section aligned at bends.
 // Optional fourth and fifth entries give per-section radii in centimetres.
 function sweep(id,coords,r,tint,opts={}){
  const {n=r<.25?7:r<.8?9:14,steps=4,axis,mod}=opts
  const rows=sample(coords.map(([x,y,z,w=r,d=w])=>[x,y,z,w,d]),steps)
  let normal
  const frames=rows.map((p,i)=>{
    const dir=vec(rows[i+1]||p).sub(vec(rows[i-1]||p)).normalize()
    if(!normal){
      normal=axis?vec(axis):new V().crossVectors(dir,Math.abs(dir.z)<.88?front:up)
    }
    normal=normal.clone().addScaledVector(dir,-normal.dot(dir))
    if(normal.lengthSq()<.000001)normal.crossVectors(dir,Math.abs(dir.z)<.88?front:up)
    normal.normalize()
    return [normal,new V().crossVectors(dir,normal)]
  })
  shell(id,rows,n,(p,t,i)=>{
    const [a,b]=frames[i]
    const k=mod?mod(t,i/(rows.length-1)):1
    const point=vec(p).addScaledVector(a,Math.max(.007,p[3])*Math.cos(t)*k)
      .addScaledVector(b,Math.max(.007,p[4])*Math.sin(t)*k)
    return point.toArray()
  },tint)
 }
 function both(fn){for(const side of [-1,1]){mirror=side;fn(side)}mirror=1}
 function finish(root){
  for(const [id,{p,c,f}] of bins){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
    geo.setIndex(f)
    geo.computeVertexNormals()
    const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.67})
    const mesh=new T.Mesh(geo,mat)
    root.add(mesh)
    targets.get(id).meshes.push(mesh)
  }
  bins.clear()
 }
 return {loft,egg,sweep,both,finish}
}

const bone='#e3c99f',ivory='#ffe2b3',tendon='#ffdfc6'
const atlas={
 skin:{skin:['#a8d9ff',22,132,5]},
 bones:{
   skull:[ivory,4.8,169,6],mandible:[bone,4,154,5.3],spine:[bone,0,108.3,-2.48],
   clavicle:[ivory,12,140,5.1],scapula:[bone,11,132,-8],sternum:[ivory,0,130,8.5],
   ribs:[bone,14.79,123.4,-1.55],humerus:[bone,24.5,125,-.8],radius:[ivory,36,102,1],
   ulna:[bone,32.5,102,.1],hand:[ivory,41,84,3],pelvis:[bone,11,93,-2],
   femur:[ivory,11.64,68,.39],patella:[ivory,10,48.8,5],tibia:[ivory,10,29,0],
   fibula:[bone,13.6,29,-2],foot:[ivory,11.98,2.66,10]
 },
 joints:{
   shoulder:['#78ddc8',19.68,136.88,1.32],elbow:['#84c6f4',29.5,113,.5],hip:['#68cbbe',8,86,1],
   knee:['#90d4fb',11.48,48.38,2.22],ankle:['#64ccbc',12,7,.5]
 },
 muscles:{
   deltoid:['#e5745d',22.7,136.1,4.7],pectoralis:['#eb7864',8.4,131,9],
   biceps:['#f08664',24.7,124,4],triceps:['#ca5146',25.5,124,-5],
   abdominals:['#d96354',3.5,108,9],gluteus:['#c95150',10,86,-8.8],
   quadriceps:['#ed7658',10,68,7],calf:['#d96158',10.5,35,-6],
   diaphragm:['#f69682',7.2,117,3]
 },
 neural:{
   brain:['#f99c6c',4.2,168.6,4],cord:['#ffdd8c',0,125,-6.7],
   eye:['#87dfea',3.15,162.33,8.3],ear:['#efae79',8,160.7,.6]
 },
 circulation:{
   heart:['#f46369',2.6,126,8.2],aorta:['#ff5a55',1,110,-.3],
   cava:['#6fa7f7',-2,109,-1.2],carotid:['#ff7364',2.61,150,1.47]
 },
 lymph:{
   spleen:['#b46bab',10.7,113,-2],thymus:['#ed94b5',1.7,134,5.3],
   nodes:['#74dfb0',16.1,133,1]
 },
 respiratory:{
   nose:['#ffbc87',0,159.1,10],larynx:['#acdadc',0,150.7,3.25],
   trachea:['#6dd1ce',0,141,.56],lungs:['#f39590',9.4,128,4]
 },
 digestive:{
   mouth:['#f18589',0,155.2,8.6],pharynx:['#d980a1',0,154,1.4],
   esophagus:['#e79795',-.5,130,-.5],stomach:['#fe9686',5.8,112.4,6],
   liver:['#c3595d',-6.8,114,5],gallbladder:['#8dc877',-5,107.6,5],
   pancreas:['#f7c363',1,109,2],smallintestine:['#f9b28e',3,100.5,5.6],
   colon:['#cd7a69',9.3,101,5],rectum:['#c07877',0,89,-2.5]
 },
 urinary:{
   kidneys:['#e7685d',6.8,110,-4.3],ureters:['#edd298',4.08,99,-2.27],
   bladder:['#deb47b',0,89,6.4],urethra:['#ffcf86',0,84,4.3]
 },
 endocrine:{
   pituitary:['#ef9fd4',0,162.8,.4],thyroid:['#eb9866',1.5,148.5,3],
   adrenals:['#ffc560',6,116.4,-3.9]
 },
 reproductive:{
   ovaries:['#f6b270',5.4,91.9,.4],uterus:['#e78584',0,90.8,2.1],
   vagina:['#cf7984',0,84.3,1.3],testes:['#edb889',1.54,80.1,5.7],
   prostate:['#d2829d',0,85.7,3.7],penis:['#d99382',0,81.4,8.2]
 }
}

function head({egg,loft,sweep,both}){
 // Middle ear, cochlea and vestibular canals, with auricle and auditory canal.
 both(()=>{
   egg('ear',[7.56,160.56,-.33],[.72,2.46,1.12],'#cc7c57',[.17,.16,-.14])
   const helix=[]
   for(let j=0;j<=19;j++){
     const a=tau*j/21-.68
     helix.push([8.03+.12*Math.cos(a),160.64+2.34*Math.sin(a),-.21+Math.cos(a)-.26*Math.sin(a)])
   }
   sweep('ear',helix,.235,'#ffbe89')
   sweep('ear',[[8.13,160.5,.41],[7.47,160.5,.02],[6.78,160.73,-.29],[5.97,160.85,-.5]],.34,'#f1ab73')
   const coil=[]
   for(let i=0;i<=25;i++){
    const a=i*.52,r=.61-i*.021
    coil.push([5.48+r*Math.cos(a),160.67+r*Math.sin(a),.63-i*.018])
   }
   sweep('ear',coil,.124,'#ffc689',{steps:2})
   for(const angle of [0,.85,1.67]){
    const loop=[]
    for(let i=0;i<=13;i++){
      const a=i*tau/13
      loop.push([5.87+Math.cos(a)*Math.cos(angle)*.63,161.42+Math.sin(a)*.63,-.78+Math.cos(a)*Math.sin(angle)*.53])
    }
    sweep('ear',loop,.097,'#ffcd94',{steps:2})
   }
 })
 // Olfactory chambers and nasal septum. The pharynx lies behind both openings.
 loft('nose',[[162,0,8.7,.25,.45],[160.1,0,9.1,.78,1.04],[159,0,9.45,1.33,1.42],[158.32,0,8.98,1.2,.81]],'#ea9473')
 both(()=>{
   egg('nose',[.95,158.81,9.19],[.78,.55,.81])
   egg('nose',[.8,158.43,9.71],[.4,.18,.42],'#7a4845')
   sweep('nose',[[.81,158.44,9.54,.32],[.81,159.53,7.71,.71,1.1],[.9,159.9,5.2,.8,1.24],[.71,158.75,1.83,.56]],.57,'#ecab84',{axis:[1,0,0]})
   for(let i=0;i<3;i++)sweep('nose',[[1.46,158.89+i*.71,7.3],[1.72,159.19+i*.7,6],[1.24,159.07+i*.67,3.69]],.21,'#ffcf9d')
 })
 egg('mouth',[0,154.92,5.11],[2.05,.79,3.32],'#df6c76',[-.19,0,0])
 both(()=>{
  for(let i=0;i<7;i++){
   const a=i*.207+.102
   for(const y of [155.04,155.96]){
    egg('mouth',[2.27*Math.sin(a),y,4.35+3.52*Math.cos(a)],[.265+.027*i,.42,.4],'#ffefce',[0,a,0])
   }
  }
 })
 sweep('mouth',[[-2.27,155.46,7.59,.08],[-1,155.84,8.59,.36],[0,155.72,8.68,.32],[1,155.84,8.59,.36],[2.27,155.46,7.59,.08]],.36,'#db7174')
 sweep('mouth',[[-2.27,155.46,7.59,.07],[0,155.03,8.58,.43],[2.27,155.46,7.59,.07]],.34,'#ed8481')
 loft('pharynx',[[160.36,0,1.84,.91,.54],[158.55,0,1.66,1.74,1.04],[155.78,0,1.45,2.24,1.15],[153.28,0,1.03,1.84,1.13],[151.36,0,.7,1.34,.78],[149,0,.33,.93,.65]])
 egg('pituitary',[0,162.85,.51],[.72,.45,.54],'#fc87b7')
 sweep('pituitary',[[0,163,.39,.22],[0,163.65,.33,.15],[0,164,.12,.27]],.19,'#ecaf87')
 both(()=>egg('thyroid',[1.5,148.04,2.65],[.9,2.03,.85],'#eb8a5b',[0,0,-.26]))
 sweep('thyroid',[[-1.35,147.99,2.75],[0,147.71,3.3],[1.35,147.99,2.75]],.57,'#ea9866')
}

function chest({loft,egg,sweep,both}){
 loft('larynx',[[153,0,2.09,.9,.42],[152.2,0,2.43,1.72,1.17],[150.38,0,2.21,1.75,1.34],[149.3,0,2.16,1.13,1.12]],'#82bfbf')
 egg('larynx',[0,153.21,2.25],[.86,1.32,.28],'#d69579',[-.33,0,0])
 sweep('trachea',[[0,149.36,2.17,1.03],[0,144.7,1.41,.97],[0,140.4,.44,1],[0,135.22,-.1,1.15]],1,'#54959f')
 for(let i=0;i<18;i++){
  const y=149.18-.77*i,z=2.13-.137*i
  const ring=[]
  for(let j=0;j<=10;j++){
   const a=j*.468-.77
   ring.push([1.04*Math.cos(a),y,z+1.03*Math.sin(a)])
  }
  sweep('trachea',ring,.16,'#b1dddb',{steps:2})
 }
 both(side=>{
  const shift=side>0?0:1
  const notch=side>0?1.38:.19
  // Hilum and main, lobar and segmental bronchial branches.
  const hilum=[5.2,130.35-shift,.11]
  sweep('trachea',[[0,135.6,-.1,1],[2.64,133.06-shift,.08,.82],hilum,[7.71,125.53,-1.39,.56],[9.61,120.81,-1.7,.24]],.71,'#89c3c3')
  for(const end of [[7.11,137,-.59],[10.6,132.4,2.71],[11.22,127.41,-2.68],[10.91,122.9,2.47]]){
    const bend=[6.85,m(hilum[1],end[1],.38),end[2]*.39,.39]
    sweep('trachea',[hilum,bend,[...end,.18]],.49,'#96d3d1')
    for(const sign of [-1,1]){
     const branch=[m(bend[0],end[0],.48),m(bend[1],end[1],.48),m(bend[2],end[2],.48),.21]
     const tip=[end[0]+sign*.91,end[1]+.58*sign,end[2]+1.36*sign,.08]
     sweep('trachea',[branch,[(tip[0]+branch[0])*.5,(tip[1]+branch[1])*.5,tip[2]-.21*sign,.17],tip],.17,'#a9ded6')
    }
  }
  // Left cardiac notch, right middle lobe, concave diaphragmatic bases.
  const profile=[
    [139.34,6.77,-.84,.3,.4],[138.52,7.21,-.84,2.34,2.61],
    [135.17,8.2,-.82,4.43,5.57],[131.02,8.35,-1.24,5.88,7.89],[126.8,8.55,-1.4,5.93,7.91],
    [121.37,8.52,-1.16,5.29,6.97],[118.4+shift,8.13,-.77,4.94,6.37],
    [116.5+shift,7.93,-.73,4.31,5.16],[116.21+shift,7.94,-.73,.61,.83]
  ]
  function contour([x,y,z],u,v,t){
    const pressed=notch*Math.max(0,-u)*Math.max(0,1-Math.abs(y-125)/6.7)*Math.max(0,v+1.07)
    return [x+pressed,y+Math.max(0,t-.84)*10.3-t*t*(.83*u+.36*Math.max(0,-v)),z]
  }
  loft('lungs',profile,(t,a)=>{
    const anterior=Math.sin(a)
    if(t>.435+.229*anterior)return '#d97277'
    if(side<0&&t>.388&&anterior>-.15)return '#ed9181'
    return '#ef9692'
  },contour,38)
  // Follow the lung surface from the posteromedial margin to its front.
  const sections=sample(profile,4)
  function fissure(start,end,at){
    const path=[]
    for(let i=0;i<=35;i++){
      const a=m(start,end,i/35),u=Math.cos(a),v=Math.sin(a),t=at(v)
      const index=t*(sections.length-1),lo=Math.floor(index)
      const [y,x,z,w,d]=sections[lo].map((q,j)=>m(q,sections[lo+1][j],index-lo))
      path.push(contour([x+w*u,y,z+d*v],u,v,t))
    }
    sweep('lungs',path,.083,'#ad5055',{steps:2,n:7})
  }
  fissure(-2.16,2.13,v=>.435+.229*v)
  if(side<0)fissure(-.2,2.38,()=>.388)
  egg('thymus',[1.34,134.65,5.16],[1.38,3.38,.97],'#e898a7',[0,0,.157])
  loft('diaphragm',[[118.9+shift,6.41,.28,.5,.63],[118.38+shift,6.81,.3,3.59,4.19],[117.29+shift,6.9,.25,5.44,6.21],[114.5+shift,6.68,.18,5.98,7.31]],
   t=>t<.35?'#fbe2d1':'#df7460',([x,y,z],u,v,t)=>[x,y-.77*t*Math.max(0,-v),z])
 })
 sweep('diaphragm',[[-5.17,117,1,2.9,1.33],[0,116.48,1,3.15,1.72],[5.11,116.7,1,2.64,1.2]],2.7,'#f7decd',{axis:[0,0,1]})
}

function circulation({egg,loft,sweep,both}){
 const blood='#eb494e',vein='#517fd0',artery='#f05c55'
 // Ventricular apex points forward, down, to anatomical left.
 loft('heart',[[131.6,.06,4.61,1.48,1.24],[130.25,.29,4.76,4.38,3.12],
   [128.44,.64,4.81,5.13,3.87],[125.21,1.45,4.89,4.62,3.62],
   [122.29,2.82,4.95,3.14,2.87],[120.5,4.18,4.82,1.7,1.48],[120.02,4.73,4.87,.18,.16]],'#bf4052')
 egg('heart',[2.72,126.44,5.42],[3.57,6.18,3.37],'#db4552',[.1,.06,.43])
 egg('heart',[-.9,127.52,5.92],[3.25,4.43,2.82],'#e1575f',[0,-.31,.63])
 egg('heart',[-2.72,130.4,4.92],[2.34,3.36,2.62],'#b64965',[.08,0,-.18])
 egg('heart',[1.57,131.63,3.81],[3.12,2.24,2.45],'#ba465c')
 // Pulmonary trunk and its bifurcation, pulmonary veins, coronary branches.
 sweep('heart',[[.12,129.4,6.5,1.05],[.51,131.44,6.34,1.23],[1.93,133.13,5.61,1.13],[2.13,133.46,3.55,1.04]],1.16,'#647ec7')
 both(side=>{
  const ca=[side*2.13,133.46,3.55,.92]
  sweep('heart',[ca,[3.61,132.8,1.64,.83],[5.29,131.61,.75,.63],[7.1,129.38,1.1,.35]],.85,'#668bc9')
  for(const d of [-1,1]){
   sweep('heart',[[6.91,129.5+d*2.12,.2,.37],[4.89,130.47+d*.95,1.86,.52],[1.14*side,131.34+d*.54,3.61,.55]],.5,'#df5b5f')
  }
 })
 const coronary='#ffad74'
 for(const p of [
  [[-.36,131.08,6.82],[1.11,130.11,7.91],[.87,128.9,8.53],[1.27,126.57,8.74],[2.11,124.03,7.96],[3.73,121.54,6.36]],
  [[1.14,130.2,7.9],[3.16,129.32,8.14],[5.22,128.61,7.06],[5.98,127.68,5.31],[6.08,125.41,4.87]],
  [[-.67,131.77,6.31],[-1.68,130.71,7.48],[-3.53,129.95,7.41],[-4.31,128.01,6.11],[-3.73,126.76,5.75],[-2.52,125.43,6.71]],
  [[1.21,126.82,8.74],[2.67,126.93,8.82],[4.02,125.45,8.53],[5.37,123.76,7.69]],
  [[1.77,124.77,8.26],[3.04,124.54,8.33],[4.08,123.94,8.1]]
 ])sweep('heart',p,.132,coronary)
 // Aortic arch runs posteriorly to the subject's left. Brachiocephalic
 // trunk on the right, separate common carotid and subclavian on the left.
 const arch=[[.18,130.2,5.31,1.11],[-.88,133.35,5.24,1.33],[-.85,135.65,4.45,1.38],
   [.64,136.92,3.01,1.33],[2.54,136.65,.81,1.27],[3.51,134.92,-1.48,1.17],
   [3.3,130.41,-2.73,1.08],[2.44,124,-3,1],[1.41,116,-1.61,.91],[.82,109,-.81,.83],[.66,101,-.75,.77],[.6,98,-1,.74]]
 sweep('aorta',arch,1,blood,{n:16,steps:6})
 sweep('aorta',[[-.41,136.65,3.82,.74],[-1.42,138.34,3.13,.65],[-2.18,140.28,2.41,.59]],.67,blood)
 sweep('cava',[[-1.96,130.87,4.37,.97],[-2.76,134,3.17,1.04],[-2.63,138,3.02,.94]],.95,vein)
 sweep('cava',[[-2.57,129.31,4.21,1.08],[-2.44,125.54,1.43,1.12],[-2.12,117.61,-1.37,1.09],[-1.95,111,-1.21,1.03],[-1.96,104.81,-.81,.95],[-1.63,97.48,-1.17,.85]],.98,vein,{n:14})
 both(side=>{
  const left=side>0
  const common=left?[1.36,136.83,2.43]:[2.18,140.28,2.41]
  const sub=left?[2.46,136.71,.69]:common
  const junction=[4.97,140.11,2.87]
  const bif=[2.73,151.37,1.37]
  sweep('carotid',[common,[2.11,142.22,1.87],[2.34,147.61,1.64],bif],.423,artery)
  sweep('carotid',[bif,[2.53,153.97,.57],[2.17,157.69,.13],[1.65,161.36,.65],[1.4,163.24,.92,.19]],.34,artery)
  sweep('carotid',[bif,[3.79,153.83,1.68],[4.98,156.48,1.38],[5.83,160.6,1.42,.28],[5.98,164.71,2.33,.15]],.33,blood)
  sweep('carotid',[[4.23,154.56,1.62,.25],[4.69,154.43,3.79],[4.31,155.01,5.54],[2.93,157.37,7.68,.12]],.2,blood)
  sweep('cava',[[2.63* -side,138,3.02,.76],[left?2.54:3.33,139.27,3.11,.65],junction],.62,vein)
  sweep('cava',[[3.44,158.77,-.28,.33],[3.65,154.08,.91,.49],[3.57,148.28,1.14,.55],junction],.54,vein)
  // Paired systemic vessels and the upper limb arcades.
  const arm=[[9.34,139.92,2.76,.46],[15.42,137.25,1.52,.43],[18.89,132.69,.45,.37],
     [22.14,125.45,.58,.34],[26.88,116.66,.43,.31],[28.69,112.91,1.17,.31]]
  const shift=(p,x,z)=>p.map(([a,b,c,r])=>[a+x,b,c+z,r*1.11])
  sweep('aorta',[sub,[5.22,140.78,1.59,.52],...arm],.56,blood)
  sweep('cava',[junction,...shift(arm,-.83,.75)],.63,vein)
  for(const radial of [false,true]){
   const forearm=radial?[[32.43,109.82,2.14,.24],[36.27,100.45,2.61,.232],[40.01,89.72,3.31,.18],[42.55,85.36,3.14,.15]]:
     [[30.22,107.21,1.14,.24],[33.86,100.32,1.81,.22],[37.83,89.6,2.98,.185],[39.02,84.85,3.27,.144]]
   sweep('aorta',[arm.at(-1),...forearm],.24,blood)
   sweep('cava',shift([arm.at(-1),...forearm],-.83,.75),.26,vein)
  }
  sweep('aorta',[[39.02,84.85,3.27],[40.7,84,3.34],[42.55,85.36,3.14]],.15,blood)
  // Renal vessels, common and external iliac arteries to the popliteal fossa.
  sweep('aorta',[[.82*side,109.18,-.86,.43],[3.35,109.9,-1.83,.36],[5.5,109.81+(left?1:-1),-4.31,.31]],.36,blood)
  sweep('cava',[[-1.95*side,110.59,-1.17,.52],[2.65,110.51,-.67,.47],[5.39,110.43+(left?1:-1),-4.11,.39]],.45,vein)
  const leg=[[3.63,95.03,-.55,.55],[5.76,90.91,2.11,.5],[6.85,85.33,3.31,.48],
    [6.51,77.51,2.44,.42],[6.48,68.32,.59,.39],[7.73,58.95,-1.4,.36],[9.41,50.35,-2.71,.35],[9.77,46.01,-2.05,.31]]
  sweep('aorta',[[.6*side,98,-1,.59],...leg],.48,blood)
  sweep('cava',[[-1.63*side,97.48,-1.17,.73],...shift(leg,-.89,.28)],.55,vein)
  for(const ant of [false,true]){
    const distal=ant?[[11.4,41.44,.52,.25],[12.34,30.68,1.69,.226],[12.68,18.61,1.63,.19],[12.55,7.54,1.98,.19],[12.73,5.46,4.65,.16],[13.04,3.39,12.53,.12]]:
    [[9.01,39.17,-2.61,.254],[9.66,25.46,-2.37,.22],[9.96,16.75,-1.63,.19],[10.11,8.61,-.71,.177],[11.68,2.88,1.37,.169],[12.11,1.76,11.33,.13]]
    sweep('aorta',[leg.at(-1),...distal],.22,blood)
    sweep('cava',shift([leg.at(-1),...distal],-.89,.28),.22,vein)
  }
 })
}

function lymph({egg,sweep,both}){
 egg('spleen',[9.44,113.56,-2.14],[2.33,4.76,3.18],'#a75288',[.49,.34,.18],
    (x,y,z)=>[2.28*x+.94*(1-z*z)*Math.max(0,-x),4.68*y,3.04*z])
 const c='#7dd9a5'
 const chain=(p,r=.144)=>sweep('nodes',p,r,'#55ae83')
 // The thoracic duct crosses toward the left at the upper thorax.
 chain([[.63,104.31,-1.87],[1.02,111.71,-2.29],[-.44,121,-3.37],[-.91,129.81,-3.81],[1.24,135.7,-1.82],[3.31,141.56,.73],[4.84,142.06,1.89],[5.05,140.26,2.71]],.22)
 egg('nodes',[.84,107.19,-2.04],[.56,1.82,.52],c)
 both(side=>{
  const base=[5.05,140.26,2.71], armpit=[15.81,133.24,.27], groin=[6.24,87.12,4.14]
  chain([[4.53,158.43,.84],[3.83,153.39,1.13],[3.91,146.12,1.26],base])
  chain([[39.93,84.7,2.11],[37.51,92.69,2.73],[31.17,108.23,1.63],[27.78,112.62,.87],[22.87,124.81,-.4],[18.44,130.56,-.73],armpit,[12.42,137.46,2.06],base])
  chain([[12.72,4.17,7.11],[10.11,8.53,1.07],[9.76,25.31,-1.04],[9.24,46.77,-2.01],[8.61,58.1,-1.43],[6.62,75.2,1.08],groin,[4.07,92.04,1.65],[2.44,99.51,-.56],[.63*side,104.31,-1.87]])
  for(const [center,count,radius] of [
     [[3.97,153.59,1.31],6,.78],[[4.57,144.24,1.53],3,.74],[armpit,9,.9],
     [[27.91,112.74,.84],3,.59],[[3.64,130.1,-.94],4,1.12],[[2.3,103.48,-1.11],5,1.21],
     [[4.28,94.12,.79],4,.84],[groin,8,1.18],[[9.69,48.49,-2.23],3,.72]
  ]){
    for(let i=0;i<count;i++){
      const a=i*2.41,f=(i-(count-1)*.5)*.67
      const pos=[center[0]+radius*Math.cos(a),center[1]+f,center[2]+radius*Math.sin(a)]
      egg('nodes',pos,[.426,.67,.47],i%2?c:'#96e995',[.09,0,.46*Math.sin(a)])
      chain([center,pos],.083)
    }
  }
 })
}

function digestive({sweep,loft,egg}){
 sweep('esophagus',[[0,149.8,.51,1],[0,145,-.5,.89],[-.72,139.18,-1.39,.89],
   [-.6,134.14,-1.21,.93],[-.42,129.31,-.71,.85],[.36,122.97,.2,.91],[1.43,117.53,1.79,1.03],[2.71,115.16,2.83,1.21]],.9,'#d28584',{n:16})
 // The hepatic dome is tucked into the right hemidiaphragm.
 loft('liver',[[118.6,-6.51,.69,.55,.74],[117.87,-6.07,.87,3.97,3.83],
   [116.32,-4.84,1.66,6.37,5.61],[114.78,-3.35,2.41,8.72,5.97],
   [112.67,-3.63,2.45,8.73,5.04],[111.17,-5.94,2.06,6.07,4.15],
   [108.99,-7.12,1.64,4.38,3.64],[107.61,-8.21,1.27,2.33,1.96],[107.09,-8.89,.94,.49,.55]],
   '#ad4043',([x,y,z],u,v,t)=>{
     // Left lobe tapers anterior to the stomach.
     const l=Math.max(0,u)**2
     return [x+.33*Math.max(0,-u),y+l*(.47-t)*1.42,z+Math.min(1,t*4)*l*2.69]
   },32)
 sweep('liver',[[-3.01,117.84,3.1],[-2.77,116.45,6.8],[-2.58,114.48,8.11],[-2.33,112.04,7.72],[-2.27,111.01,6.71]],.164,'#e48e68')
 loft('gallbladder',[[112.7,-4.09,3.17,.12,.14],[111.86,-4.67,3.62,.31,.36],
   [110.92,-5.12,4.48,.74,.71],[109.21,-5.21,5.25,1.24,1.12],[107.8,-5.37,5.69,1.18,1.04],[106.91,-5.35,5.71,.22,.27]],'#7fa64f')
 sweep('gallbladder',[[-4.71,111.73,3.76],[-4.16,112.43,3.35],[-3.51,112.33,2.79],[-3.14,110.37,2.54],[-3.83,108.81,2.39]],.177,'#a8bf63')
 sweep('gallbladder',[[-3.51,112.33,2.79],[-3.36,113.97,2.73],[-2.42,114.69,3.41]],.142,'#9abc69')
 // Curved greater and lesser gastric borders continue into the pylorus.
 sweep('stomach',[[2.16,115.61,2.78,1.04],[4.21,115.64,3.18,2.25],[6.16,115.39,3.21,3.17],
   [7.14,113.39,3.31,3.25],[6.33,110.96,3.77,3.11],[4.51,109.45,4.62,2.48],
   [2.29,109.4,4.51,1.84],[.48,110.23,4.23,1.32],[-1.34,110.7,3.68,.91]],
   2.8,'#ee8974',{n:24,steps:6,axis:[0,0,1]})
 egg('stomach',[6.23,115.34,3.19],[2.96,3.07,2.89],'#ed8975')
 sweep('stomach',[[5.38,117.71,4.8],[7.78,115.77,5.69],[8.81,112.9,5.95],[7.31,110.12,6.43],[4.67,108.16,6.44],[2,108.64,6.07]],.114,'#f8b192')
 const pancreas=[[-3.45,107.63,2.01,.52,.57],[-2.64,108.25,2.39,1.83,1.34],[-1.8,109.36,2.33,1.58,1.19],
   [.31,109.4,1.18,1.01,.79],[3.84,109.86,.2,1.31,.96],[6.41,111.08,-1.33,1.04,.73],[8.7,112.73,-2.01,.28,.36]]
 sweep('pancreas',pancreas,1.06,'#f1b653',{n:18,steps:8,axis:[0,1,0],mod:(a,t)=>1+.08*Math.cos(17*tau*t)*Math.cos(4*a)})
 for(let j=0;j<=19;j++){
  const t=j/19
  egg('pancreas',[-2.83+11.17*t,108.72+3.57*t*t+.55*Math.cos(j*2.53),3.19-4.6*t+.25*Math.sin(j*1.81)],[.56,.57,.57],'#ffd075')
 }
 // Duodenum around the pancreatic head, then jejunal and ileal loops.
 const small=[[-1.34,110.7,3.68,.91],[-3.94,110.56,3.44,1],[-4.76,109.31,2.76,1.07],
   [-4.34,106.15,1.49,1.05],[-2.91,105.52,1.61],[.5,105.84,1.71],[2.18,107.36,1.67],
   [5.83,106.89,2.38],[6.82,105.65,3.4],[5.92,104.22,4.19],[1.59,104.44,4.35],
   [-3.81,104.01,4.03],[-6.26,103.39,3.22],[-6.59,102.16,3.35],[-5.51,101.13,4.25],
   [-1.79,101.66,4.96],[1.75,101.49,5.67],[5.91,101.38,4.58],[6.44,100.09,4.63],
   [5.56,98.88,4.85],[3.65,98.58,5.86],[.65,99.4,5.67],[-2.86,98.84,5.52],[-5.37,98.61,4.68],
   [-5.51,97.24,4.31],[-3.72,96.16,4.98],[-.36,96.79,5.71],[3.35,96.06,5.11],[5.5,95.77,3.91],
   [5.37,94.63,2.94],[3.66,93.61,3.23],[.48,93.92,4.45],[-3.76,93.98,3.62],[-6.37,95.81,2.86],[-8.43,96.36,3.31]]
 sweep('smallintestine',small,1.09,'#f4ac83',{n:15,steps:7,mod:(a,t)=>1+.045*Math.sin(t*tau*63)})
 // Ascending and descending segments sit lateral to the small bowel.
 const colon=[[-8.79,94.33,3.91,.28],[-9.2,95.55,3.76,1.68],[-9.68,98.72,3.96,1.45],[-9.69,103.81,3.46,1.41],
   [-8.58,105.26,4.04],[-6.33,105.8,5.09],[-3.74,105.74,6.44],[-1.24,105.14,7],
   [1.95,105.31,7.21],[4.42,106.23,6.94],[7.58,106.99,5.51],[9.36,107.15,3.64],
   [9.81,104.81,3.31,1.36],[9.65,100.37,3.8],[9.11,96.81,3.52],
   [8.47,94.89,2.86],[6.41,92.91,1.11,1.3],[3.8,93.31,-.89,1.26],
   [1.72,94.08,-1.5,1.1],[.19,93.17,-2.33,1.12]]
 sweep('colon',colon,1.46,'#d67e69',{n:18,steps:12,mod:(a,t)=>1+.09*Math.cos(t*tau*32)-.061*Math.cos(3*a)})
 sweep('colon',[[-9.24,95.36,3.34,.36],[-8.43,93.89,3.04,.32],[-8.62,92.48,2.99,.27],[-7.53,91.34,3.28,.12]],.23,'#c46f60')
 sweep('rectum',[[.19,93.17,-2.33,1.12],[.15,90.67,-2.49,1.36],[.06,87.71,-2.45,1.85],[0,84.76,-1.71,1.51],[0,83.41,-1.42,1.03],[0,81.51,-2.05,.72]],1.3,'#b76b6d')
}

function pelvic({egg,loft,sweep,both}){
 both(side=>{
  const offset=side>0?1.33:-1.06
  egg('kidneys',[6.77,109.16+offset,-4.79],[3.34,5.72,2.65],'#c8554b',[.04,-.16,.21],
    (x,y,z)=>[3.23*x+Math.pow(Math.max(0,-x),6)*1.91*Math.exp(-8*y*y),5.72*y,2.55*z])
  egg('kidneys',[5.14,109.4+offset,-4.57],[.49,1.51,.58],'#d99663',[0,0,.18])
  const p=114.7+offset
  loft('adrenals',[[p+1.51,5.18,-4.81,.24,.22],[p+.81,5.67,-4.91,1.19,.86],
    [p+.08,5.74,-4.93,1.79,1.13],[p-.98,5.82,-4.9,2.11,1.34]],
    '#f6b744',([x,y,z],u,v,t)=>[x,y-t*Math.abs(u)*.81,z])
  sweep('ureters',[[5.16,109.88+offset,-4.38,.49],[4.8,107.61+offset,-3.83,.33],[4.42,103.85,-3.06,.25],
    [4.09,98.46,-2.18,.24],[4.01,94.71,-1.22,.25],[3.66,91.31,.76,.24],[2.02,88.51,3.28,.23]],.25,'#ffc689')
 })
 loft('bladder',[[92.35,0,4.72,.31,.36],[91.47,0,4.79,2.46,1.86],[89.61,0,4.79,3.66,2.62],
  [87.68,0,4.76,3.21,2.38],[86.56,0,4.42,1.51,1.38],[85.91,0,4.09,.62,.62]],'#db9e64')
 // The urinary layer shows a short urethral pathway. The reproductive layers
 // have mutually exclusive pelvis diagrams; no inference of identity is made.
 sweep('urethra',[[0,86.24,4.25,.54],[0,84.64,4.23,.37],[0,83.48,3.77,.38],[0,82.79,3.73,.31]],.38,'#ffcf8a')
 loft('uterus',[[93.12,0,1.51,.4,.36],[92.36,0,1.52,2.34,1.56],[90.89,0,1.15,2.63,1.72],
   [89.24,0,.55,2.04,1.43],[87.65,0,.37,1.37,1.13],[86.15,0,.54,1.09,1.07],[85.51,0,.57,.69,.57]],'#de7270')
 both(()=>{
   egg('ovaries',[5.32,91.38,.64],[1.48,.86,.81],'#f5b276',[.08,-.11,-.59])
   const fim=[6.44,92.46,.74]
   sweep('uterus',[[1.86,91.93,1.23,.22],[3.47,92.81,1.34,.24],[5.02,93.26,.91,.32],[6.16,93.12,.68,.37],fim],.38,'#ee8a82')
   for(let i=0;i<5;i++)sweep('uterus',[fim,[6.48+.12*i,92.26,.84+.093*i],[6.02+.25*i,91.58,.94+.16*i,.052]],.1,'#fac0a6')
 })
 sweep('vagina',[[0,86.45,.57,1.52,.68],[0,84.57,.99,1.43,.64],[0,82.79,1.88,1.16,.56],[0,81.89,2.74,.95,.5]],1.14,'#c06c78',{axis:[1,0,0]})
 egg('prostate',[0,85.84,3.87],[2.04,1.45,1.68],'#cd7392',[.19,0,0])
 both(()=>{
   egg('testes',[1.49,79.94,5.44],[1.32,1.92,1.37],'#e1a267',[.12,.03,.22])
   sweep('testes',[[1.85,78.61,4.71,.19],[2.35,79.65,4.69,.29],[2.19,81.53,4.86,.46],[1.81,81.67,4.95,.22]],.28,'#f4c385')
   // Ductus deferens and the paired seminal vesicles.
   sweep('testes',[[2.26,79.31,4.63],[2.89,82.45,4.76],[4.71,87.38,4.33],[4.77,90.26,1.96],
     [3.36,90.61,.7],[1.47,88.19,1.67],[.53,86.26,3.72]],.156,'#f1c083')
   sweep('prostate',[[.51,86.37,2.94,.22],[1.52,87.41,1.94,.59],[2.49,88.36,1.04,.56],[2.34,89.04,1.14,.24]],.52,'#bc6b86',{steps:8,mod:(a,t)=>1+.16*Math.cos(t*tau*5)})
 })
 // Stylised urogenital teaching compartments, without an external skin model.
 sweep('penis',[[0,84.08,3.51,1.01],[0,83.48,5.46,1.37],[0,83.44,7.61,1.36],
   [0,81.74,8.74,1.36],[0,79.47,8.93,1.32],[0,78.66,8.91,1.44],[0,77.57,8.73,.22]],
   1.28,t=>t>.78?'#c87572':'#d98c7d')
}

function axial({loft,sweep,egg,both}){
 // Cranial vault, orbital rims, zygomatic arches and separate mandible.
 loft('skull',[[174.55,0,-.98,.35,.44],[173.84,0,-.97,3.33,3.84],
   [172.2,0,-.85,5.56,6.81],[169.25,0,-.85,7.17,8.86],[166.17,0,-.86,7.54,9.31],
   [164.08,0,-1.2,7.12,9.25],[162.14,0,-3.08,6.67,6.32],
   [159.56,0,-3.66,5.47,5.45],[157.74,0,-4.51,3.64,3.36],[157.27,0,-4.65,1.21,1.55]],
   '#e5cba4',([x,y,z],u,v,t)=>[x,y,z-Math.max(0,v)*Math.max(0,1-Math.abs(t-.61)/.15)*1.34],32)
 const suture='#ba926a'
 const sagittal=[]
 for(let j=0;j<=20;j++){
  const angle=-1.12+j*.136
  sagittal.push([.11*Math.sin(j*2.83),166.16+8.46*Math.cos(angle),-.92+9.86*Math.sin(angle)])
 }
 sweep('skull',sagittal,.042,suture,{steps:2})
 both(()=>{
  const orbit=[]
  for(let k=0;k<=24;k++){
   const a=k*tau/24
   orbit.push([3.1+2.17*Math.cos(a),162.14+1.92*Math.sin(a)+.21*Math.cos(a),6.8-1.07*Math.cos(a),.44+.09*Math.sin(a)])
  }
  sweep('skull',orbit,.44,ivory,{steps:2})
  sweep('skull',[[4.95,160.55,5.94,.82],[5.87,160.43,4.47,.64],[6.42,160.82,2.07,.46],[6.31,161.62,-.15,.51]],.6)
  loft('skull',[[160.71,3.41,5.95,.61,.68],[160.06,3.64,5.64,1.84,1.44],
    [158.73,2.78,5.95,1.49,1.84],[157.41,1.99,6.18,1.55,1.98],[156.31,1.39,6.43,1.47,1.67]],'#dfbe94')
  sweep('skull',[[.74,164.42,7.42,.62],[.61,162.85,7.26,.69],[.61,161.07,8.46,.56],[1.13,160.33,8.61,.32]],.56,ivory)
  sweep('skull',[[1.44,160.1,7.62,.29],[1.61,158.6,7.68,.36],[.88,157.63,7.45,.55],[.16,157.56,7.64,.66]],.51)
  // A separate ascending ramus and condyle articulate with the temporal bone.
  sweep('mandible',[[.01,152.89,7.19,1.02,.84],[1.93,153.21,6.72,1.01,.76],[3.84,153.39,4.32,.97,.69],
    [4.92,153.76,1.71,1.23,.87],[5.03,155.91,1.79,1.21,.77],[5.28,158.06,1.33,.76,.67],[5.44,159.61,.71,.46,.42]],.94,bone,{axis:[0,1,0]})
  egg('mandible',[5.48,159.58,.74],[.79,.51,.62],ivory)
  sweep('mandible',[[4.94,155.28,2.29,.83],[5.1,157.12,2.78,.77],[4.83,158.81,3.02,.18]],.77)
  for(let tooth=0;tooth<8;tooth++){
   const angle=.096+tooth*.198
   const x=2.61*Math.sin(angle),z=4.49+3.09*Math.cos(angle)
   egg('skull',[x,155.99,z],[.31,.53,.46],'#fff2d7',[0,angle,0])
   egg('mandible',[x*.98,154.95,z-.15],[.29,.49,.43],'#fff2d7',[0,angle,0])
  }
  sweep('mandible',[[0,154.08,7.29,.71],[2.06,154.15,6.78,.73],[3.16,154.25,5.61,.81],[4.97,154.52,2.31,.68]],.75)
 })
 // 7 cervical, 12 thoracic and 5 lumbar vertebrae. Each body lies anterior
 // to the vertebral canal, the spinous process projects posteriorly.
 const levels=[156.1,153.9,151.52,149.19,146.78,144.25,141.67,
  138.97,136.32,133.65,130.96,128.36,125.56,122.92,120.16,117.38,114.51,111.48,108.29,
  104.89,101.53,98.16,94.84,91.54]
 const canal=[-2.78,-2.76,-2.77,-3.15,-3.54,-3.94,-4.36,-5,-5.53,-6.06,-6.33,-6.53,-6.74,-6.44,-6.13,-5.74,-5.42,-4.95,-4.48,-4.02,-4.11,-4.39,-4.8,-5.14]
 for(let j=0;j<levels.length;j++){
   const y=levels[j], z=canal[j]
   const h=j<7?1.83:j<17?2.17:2.59
   const w=j<7?1.61:j<15?1.95:j<19?2.18:2.42
   if(j!==0){
    loft('spine',[[y+h*.47,0,z+1.94,w,1.19],[y+h*.29,0,z+1.96,w*.97,1.23],
      [y-h*.29,0,z+1.99,w*.94,1.19],[y-h*.47,0,z+2.06,w*1.01,1.26]],bone,null,14)
    if(j<23)egg('spine',[0,(y+levels[j+1])*.5,z+2.04],[w*.97,.39,1.14],'#c79268')
   }else{
    const atlas=[]
    for(let i=0;i<=16;i++)atlas.push([1.94*Math.cos(tau*i/16),y,z+1.33*Math.sin(tau*i/16)])
    sweep('spine',atlas,.42,ivory)
   }
   if(j===1)egg('spine',[0,155.57,-1.49],[.53,1.19,.51],ivory)
   both(()=>{
    sweep('spine',[[w*.67,y,z+1.44,.54],[1.48,y,z+.11,.5],[1.17,y,z-1.04,.47],[0,y,z-1.62,.51]],.48,ivory,{steps:2})
    sweep('spine',[[1.32,y,z-.45,.54],[w*1.31,y,z-.81,.44],[w*1.52,y+.24,z-.89,.3]],.41,bone,{steps:2})
   })
   sweep('spine',[[0,y,z-1.43,.52],[0,y-.4,z-2.28,.45],[0,y-(j>6&&j<19?1.48:.68),z-(j<7?3:3.95),.23]],.34,ivory,{steps:2})
 }
 // Sacrum, sacral foramina and coccyx are fused landmarks.
 loft('spine',[[90.51,0,-3.72,3.04,1.24],[89.15,0,-3.93,3.99,1.72],[86.59,0,-4.71,2.91,1.49],
   [84.39,0,-4.32,1.6,1.08],[83.38,0,-3.83,.77,.61]],'#dbb78c')
 sweep('spine',[[0,83.81,-3.91,.61],[0,82.98,-3.05,.42],[0,82.49,-2.24,.19]],.48)
 both(()=>{
  for(let i=0;i<4;i++)egg('spine',[2.17-i*.41,88.91-i*1.24,-2.63-i*.33],[.35,.29,.23],'#836650')
 })
 loft('sternum',[[140.56,0,6.29,2.29,.72],[139.14,0,6.99,2.76,.84],[136.87,0,7.91,1.53,.74],
   [133.66,0,8.77,1.42,.69],[128.5,0,9.06,1.65,.68],[124.81,0,8.45,1.37,.63],
   [123.67,0,8.29,.89,.46],[121.91,0,7.98,.23,.25]],ivory)
 both(()=>{
  sweep('clavicle',[[1.79,139.72,6.98,.86],[5.5,140.19,6.49,.66],[10.19,140.13,5.46,.62],
    [14.33,140.31,3.53,.58],[17.28,141.11,3.62,.74],[19.44,140.53,2.07,.66]],.6,ivory)
  loft('scapula',[[140.14,12.03,-5.5,1.36,.47],[139.04,12.66,-6.36,4.12,.8],[136.99,12.62,-6.9,5.31,.94],
    [134.32,12.02,-7.29,4.54,.81],[129.87,10.48,-8.7,2.51,.67],[125,9.11,-8.41,.39,.48]],bone,
    ([x,y,z],u)=>[x,y,z+2.31*u+1.08*u*u],18)
  sweep('scapula',[[7.91,135.83,-8.73,.38],[12.1,136.82,-7.76,.64],[16.15,138.26,-5.11,.79],
    [18.5,139.78,-2.93,1.01],[19.65,140.49,.23,1.13],[19.11,140.41,2,.76]],.88,ivory)
  sweep('scapula',[[15.84,136.86,-5.52,1.48],[17.07,136.51,-3.62,1.21],[17.39,136.75,-1.21,1.59]],1.19)
  sweep('scapula',[[16.13,137.19,-3.34,.7],[16.31,138.94,-1.92,.62],[16.71,138.75,1.93,.47]],.55)
  sweep('ribs',[[1.12,123.83,8.47],[4.03,122.75,7.16],[6.62,120.79,7.16],[8.04,118.91,7.16]],.41,'#eab082')
  for(let j=0;j<12;j++){
   const y=levels[j+7],z=canal[j+7]
   const w=[8.61,11.24,13.29,14.46,14.87,14.79,14.09,13.34,12.84,12.14,11.58,10.52][j]
   const bonePath=[[1.54,y,z+.43],[3.55,y+.39,z-.69],[w*.62,y+.07,z-(j<4?2.19:1.87)],
      [w*.891,y-1.31,-4.79],[w,y-2.16,-1.55]]
   if(j<11)bonePath.push([w*.905,y-3.16,2.14])
   if(j<10)bonePath.push([w*.68,y-4.47,5.57])
   if(j<8)bonePath.push([w*.451,y-4.83,7.08])
   sweep('ribs',bonePath,.47,bone,{n:10,steps:5})
   if(j<10){
     const ytip=[137.21,135.06,132.19,129.67,127.11,125.02,123.83,122.75,120.79,118.91][j]
     const xtip=j<7?1.12:[4.03,6.62,8.04][j-7]
     sweep('ribs',[bonePath.at(-1),[(bonePath.at(-1)[0]+xtip)*.5,ytip-.89,j<7?8.25:7.35],[xtip,ytip,j<7?8.47:7.16]],.45,'#eab082')
   }
  }
 })
}

function appendicular({loft,sweep,egg,both}){
 // Pairs of bones in forearm and leg are separate targets. Carpal, tarsal
 // and digital bones are grouped for selection, with individual joint spaces.
 function phalanges(id,points,widths){
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i],r=widths[i-1]
     const middle=(f,k)=>[...a.map((v,j)=>m(v,b[j],f)),k*r]
     sweep(id,[middle(.026,1.05),middle(.19,.96),middle(.61,.69),middle(.91,.87),middle(.978,1)],r,ivory,{n:8,steps:2})
   }
 }
 const cartilage='#9be4dd'
 both(()=>{
  egg('humerus',[19.89,136.73,-.65],[2.49,2.54,2.39],ivory)
  egg('humerus',[21.5,136.91,-.69],[1.51,2.05,1.77],bone)
  sweep('humerus',[[20.72,136.32,-.76,2.08],[21.66,134.18,-.74,1.53],[23.29,129.36,-.66,1.19],[25.1,124.8,-.91,1.38],
   [27.09,118.99,-1.1,1.08],[28.74,115.04,-1.05,1.76,1.18],[29.49,113.79,-.97,2.59,1.28]],1.22)
  for(const d of [-1,1])egg('humerus',[29.49+d*1.49,113.73+d*.33,-1.03],[1.21,1.52,1.41],ivory)
  egg('radius',[31.21,112.63,-.67],[1.07,.67,1.04],ivory,[0,0,.32])
  sweep('radius',[[31.31,112.31,-.72,.71],[32.37,109.84,-.37,.96],[34.41,105.11,.11,.79],[36.72,98.31,.86,.72],
    [38.79,92.54,1.66,.94],[39.44,90.78,1.83,1.33,1.12]],.84,ivory)
  sweep('ulna',[[28.64,114.15,-2.42,1.01],[28.43,112.33,-1.58,1.39],[29.21,111.43,-.46,1.23],[31.02,107.18,-.16,.96],
    [34.42,99.42,1.03,.79],[36.41,93.05,1.54,.69],[37.11,91.26,1.76,.52]],.81)
  egg('ulna',[37.17,91.06,1.73],[.79,.9,.78],ivory)
  for(let i=0;i<8;i++){
   const j=i%4,k=Math.floor(i/4)
   egg('hand',[37.52+1.03*j+.71*k,89.83-.37*j-1.28*k,2.12+.19*k],[.61,.78,.64],i%2?ivory:bone,[0,0,.38])
  }
  const fingers=[
   [[41.22,87.31,2.57],[44.27,84.79,3.18],[46.57,82.81,3.62],[48.22,81.44,3.93]],
   [[40.91,87.25,2.52],[44.28,81.55,3.03],[45.91,78.51,3.42],[46.89,76.54,3.73],[47.61,74.83,3.94]],
   [[39.81,87.73,2.56],[42.42,81.19,2.99],[43.17,77.36,3.41],[43.81,74.85,3.72],[44.21,73.13,3.96]],
   [[38.79,87.85,2.51],[40.39,81.21,2.94],[40.49,77.94,3.48],[40.55,75.6,3.71],[40.56,74.07,3.95]],
   [[37.98,88.07,2.43],[38.33,81.83,2.93],[37.93,79.47,3.48],[37.79,77.79,3.71],[37.6,76.51,3.96]]
  ]
  fingers.forEach((p,i)=>phalanges('hand',p,i?[.47,.42,.33,.29]:[.59,.52,.43]))
  // Iliac wings, acetabula, ischia and pubic rami.
  loft('pelvis',[[99.12,10.09,-2.44,.46,.31],[98.02,9.76,-2.46,3.03,1.91],
    [95.66,8.46,-2.56,5.09,2.89],[93.27,8.12,-2.48,5.24,2.78],[90.42,7.06,-2.52,3.86,2.43],
    [88.41,6.43,-1.74,2.15,2.12],[86.27,6.36,-.65,1.71,1.56]],bone,
    ([x,y,z],u,v,t)=>[x,y+1.31*u*(1-t),z+3.69*u-.84*(1-u*u)],22)
  sweep('pelvis',[[4,91.73,-4.25,1.1],[9.25,97.49,-3.89,.98],[12.41,98.03,-.54,.89],[13.44,95.25,2.43,.68],[12.65,93.72,3.28,.92]],.72,ivory)
  sweep('pelvis',[[6.81,88.35,-1.33,2.04],[6.44,85.81,-.67,2.1],[5.74,83.46,-2.09,1.38],
    [4.96,81.77,-2.64,1.23],[3.41,82.19,-.04,1.06],[1.65,83.13,3.12,.96],[.48,85.11,5.09,.87]],1.11)
  sweep('pelvis',[[.46,85.22,4.99,.9],[1.78,85.66,4.6,1.04],[4.59,86.36,2.97,1.13],[6.18,86.03,1.21,1.72]],1.17,ivory)
  egg('femur',[8.24,86.04,-.42],[2.28,2.31,2.31],ivory)
  sweep('femur',[[8.46,85.91,-.47,1.74],[10.34,84.64,-.61,1.6],[12.85,82.48,-.81,2.28],
    [12.62,78.06,-.51,1.61],[11.89,70.71,.36,1.37],[10.83,60.74,.62,1.42],[10.18,54.52,.14,1.96],
    [10.09,51.11,-.11,3.22,2.28],[10.03,49.9,-.25,3.42,2.52]],1.63,ivory)
  egg('femur',[13.73,83.61,-1.05],[1.59,2.37,2.01],bone,[0,0,-.17])
  for(const d of [-1,1])egg('femur',[10.02+d*1.73,50.26,-.64],[1.91,2.09,2.58],bone)
  egg('patella',[10.08,48.88,4.42],[1.83,2,1.02],ivory,[.16,0,0],(x,y,z)=>[x*(1.72+.5*y),2.12*y,1.04*z])
  sweep('tibia',[[9.94,47.63,.19,3.33,2.61],[9.97,45.69,.35,3.08,2.42],[9.88,42.56,.01,2.08,1.91],
    [10.08,33.08,-.31,1.56,1.51],[10.44,23.71,-.47,1.32,1.31],[10.87,12.51,-.56,1.24,1.31],
    [11.16,8.91,-.6,1.92,1.7],[11.17,7.57,-.59,2.08,1.68]],1.54,ivory,{n:17,mod:(t,f)=>1+.069*Math.sin(3*t)*Math.sin(Math.PI*f)})
  egg('tibia',[9.72,7.86,-.44],[.79,1.22,1.26])
  egg('fibula',[13.08,45.2,-1.13],[1.08,1.39,1.23])
  sweep('fibula',[[13.03,45.38,-1.21,.86],[13.37,41.26,-1.49,.74],[13.5,30.44,-1.9,.61],
    [13.69,19.82,-1.49,.56],[13.67,10.76,-1.07,.59],[13.82,7.12,-.81,.86],[13.78,6.31,-.69,.58]],.67)
  egg('foot',[12.13,2.78,-3.21],[2.51,2.03,4.02],bone,[.13,0,0])
  egg('foot',[12.02,5.76,-.44],[2.17,1.39,2.41],ivory,[.09,0,0])
  egg('foot',[11.71,4.81,2.42],[1.91,1.11,1.68],bone,[.35,0,0])
  egg('foot',[14.52,3.44,2.72],[1.24,1.42,2.47],bone)
  for(let i=0;i<3;i++)egg('foot',[10.31+i*1.51,4.16,5.09],[.89,1.26,1.51],i===1?bone:ivory,[.25,0,0])
  const toes=[[10.6,17.85],[12.85,17.95],[14.78,17.28],[16.5,16.46],[18.01,15.58]]
  for(const [i,[x,z]] of toes.entries()){
   const base=[10.33+1.35*i,3.95-.25*i,i>2?4.6:6.14]
   const joint=[x-.25,1.85,12.98-.25*i]
   const tip=[x,1.34,z]
   const bones=i?[base,joint,[x-.15,1.54,z-2.04],[x-.06,1.42,z-.88],tip]:[base,joint,[x-.16,1.54,z-1.97],tip]
   phalanges('foot',bones,i?[.61,.5,.36,.28]:[.9,.79,.67])
  }
  // Joint surfaces are separate from the bones to permit independent picking.
  egg('shoulder',[19.71,136.83,-.67],[2.66,2.71,2.56],cartilage)
  sweep('shoulder',[[18.17,139.1,-1.22,.46],[17.31,137.21,-.71,.7],[17.88,135.13,-.55,.46]],.51,'#6bc5be')
  egg('elbow',[29.7,113.1,-1.04],[3.14,1.34,1.93],'#85c9f3',[0,0,.26])
  egg('elbow',[31.18,112.52,-.64],[1.45,.94,1.42],'#609fcf',[0,0,.29])
  egg('hip',[8.29,86.05,-.42],[2.47,2.54,2.48],'#77dec5')
  sweep('hip',[[7.31,88.15,.35,.56],[6.11,86.25,-.02,.59],[6.72,84.19,-.35,.52]],.53,'#3fad99')
  for(const k of [-1,1]){
   egg('knee',[10.02+k*1.71,48.43,-.23],[1.88,.59,2.63],'#a4dcff')
   sweep('knee',[[10.01+k*3.09,50.84,-.36,.32],[10.04+k*3.49,48.23,-.41,.38],[10.1+k*2.92,45.82,-.18,.31]],.32,'#63a4d9')
   sweep('knee',[[10.09-k*1.13,49.85,.66*k],[10.12+k*.96,46.84,-.73*k]],.39,cartilage)
  }
  egg('ankle',[11.85,7.08,-.6],[2.39,.72,1.94],'#80decf')
  for(const d of [-1,1])sweep('ankle',[[11.98+d*1.79,8.42,-.71,.51],[12+d*2.1,6.08,.11,.39],[12.34+d*1.96,4.61,1.96,.23]],.43,'#60bbab')
 })
}

function muscles({loft,sweep,egg,both}){
 const bright='#ed8165',middle='#d86150',deep='#b64643'
 const strand=(id,path,c,axis=[1,0,0],tail=.86,tip=.07)=>{
   sweep(id,path,1,(f,a)=>f>tail||f<tip?tendon:Math.cos(9*a)>.63?bright:c,
     {n:27,axis,steps:5,mod:(a,t)=>1+.024*Math.cos(a*9)*Math.sin(Math.PI*t)})
 }
 both(()=>{
   // Anterior, middle and posterior portions converge on the humerus.
   strand('deltoid',[[15.41,140.52,3.11,.64,.39],[18.51,139.19,3.95,2.47,.99],
     [20.67,135.74,3.96,2.98,1.37],[22.94,130.14,3.11,2.1,1.3],[25.81,126.51,1.17,.47,.35]],bright)
   strand('deltoid',[[19.27,141.65,-.32,1.39,1.02],[22.53,140.3,.28,2.46,2.9],
     [24.29,136.74,.53,2.81,3.61],[25.57,132.4,.38,1.94,2.8],[26.28,126.51,.47,.68,.42]],middle)
   strand('deltoid',[[14.01,138,-5.34,.86,.42],[18.41,137.56,-4.5,2.66,1.16],
     [22.31,135,-4.58,3.06,1.71],[25.01,130.09,-2.53,1.76,1.08],[26.19,126.51,-.37,.57,.31]],deep)
   // Fan-shaped pectoral fascicles run from sternum/clavicle to upper arm.
   for(let i=0;i<7;i++){
    const y=138.44-2.27*i
    const w=1-Math.abs(i-3)*.12
    strand('pectoralis',[[1.05,y,8.49-.37*Math.abs(i-3),1.17,.42],
      [6.07,y-.48,8.83-.43*Math.abs(i-3),1.51,.94*w],
      [11.21,m(y,133.38,.33),5.82-.31*Math.abs(i-3),1.56,1.08*w],
      [16.51,135.01-.41*i,2.37,1.11,.74*w],[20.88,133.11-.36*i,2.79,.58,.3]],
      i%2?middle:'#df6751',[0,1,0],.9,.036)
   }
   strand('biceps',[[19.4,137.05,1.87,.49,.33],[20.34,132.32,3.56,.78,.59],
    [23.53,126.42,3.36,2.16,1.64],[25.98,120.34,2.74,1.82,1.17],[29.57,113.77,1.56,.55,.34],[31.6,110.57,.14,.34,.22]],bright,[1,0,0],.78,.23)
   strand('biceps',[[16.74,138.82,1.72,.39,.31],[18.59,133.4,2.38,.68,.51],
    [21.67,127.68,2.71,1.53,1.11],[24.21,122.36,2.56,1.37,.97],[28.94,114.3,1.45,.53,.29],[31.6,110.57,.14,.34,.22]],middle,[1,0,0],.76,.22)
   for(const d of [-1,0,1]){
    strand('triceps',[[19.76+2.02*d,134.8,-3.22,.61,.59],[22.74+1.96*d,129.72,-3.87,1.55,1.54],
     [25.28+1.91*d,123.66,-4.06,1.65,1.55],[26.85+1.26*d,118.01,-3.76,1.28,1.23],[28.66,113.12,-2.74,.46,.39]],
     d===0?bright:deep,[1,0,0],.81,.11)
   }
   // Three tendinous intersections, midline linea alba and lower attachment.
   const bands=[[122.96,117.18,3.62,8.91],[117.11,111.51,3.46,8.52],[111.44,105.61,3.38,8.75],[105.54,96.65,3.21,9.12]]
   for(const [i,[top,bottom,w,z]] of bands.entries()){
    const x=w+.28
    loft('abdominals',[[top,x,z,w*.79,.49],[top-.58,x,z,w,.98],
      [m(top,bottom,.53),x,z,w,1.33],[bottom+.69,x,z,w*.96,1.01],[bottom,x,z,w*.77,.56]],
      f=>f<.067||f>.93?tendon:i%2?middle:'#dc6650',
      ([x,y,z])=>[x,y,z-.79-.026*x*x])
   }
   strand('abdominals',[[3.41,97.23,8.47,3.21,.68],[2.77,91.96,8.04,2.39,.74],[1.72,85.74,6.62,.93,.29]],middle)
   sweep('abdominals',[[.1,124.41,8.41,.11],[.12,111,9.23,.13],[.09,97.21,9.89,.13],[.1,85.39,6.33,.07]],.12,tendon)
   // Maximum gluteal bulk is posterior. Oblique fascicles taper laterally.
   for(let i=0;i<5;i++){
    const d=i*2.31
    strand('gluteus',[[3.11,94.78-d,-5.86,1.47,.51],[6.91,94.16-d,-8.58,1.75,1.68],
      [10.13,91.42-d,-7.99,1.78,1.87],[13.02,87.81-d,-6.21,1.16,1.23],[14.12,83.94-d*.82,-3.61,.62,.47]],
      i%2?deep:middle,[0,1,0])
   }
   // Rectus femoris, vastus medialis, lateralis and intermedius.
   strand('quadriceps',[[11.64,90.36,3.17,.9,.47],[11.13,84.39,5.88,1.12,.79],
     [10.31,76.43,6.51,2.61,2.36],[10.04,66.48,6.33,2.92,2.29],[9.98,57.5,4.94,2.26,1.4],[10,50.29,4.14,1.21,.71]],bright,[1,0,0],.84,.22)
   strand('quadriceps',[[8.36,82.59,1.83,1.06,.92],[6.5,74.11,4.19,2.18,2.19],
     [6.39,64.06,4.57,2.25,2.16],[6.93,55.96,3.34,1.81,1.54],[9.61,49.99,4.21,.89,.61]],middle)
   strand('quadriceps',[[13.63,84.13,-.28,.63,.58],[14.66,78.26,2.43,2.26,2.83],[14.14,69.63,3.04,2.43,2.96],
     [13.27,60.64,3.17,1.92,2.1],[12.77,54.42,2.79,1.46,1.63],[10.5,50.02,4.19,.63,.47]],deep)
   strand('quadriceps',[[11.91,79.21,1.91,1.27,.79],[10.77,67.91,2.64,3.34,2.09],[10.11,56.39,2.5,2.74,1.23],[10.07,50.37,3.34,.91,.49]],deep)
   sweep('quadriceps',[[10.01,52.26,4.31,1.61,.52],[10.06,48.5,5.24,1.89,.86],[9.8,44.6,2.77,1.23,.49]],1.1,tendon)
   // Gastrocnemius, soleus, and the shared calcaneal tendon.
   for(const d of [-1,1]){
    strand('calf',[[10+d*1.84,50.1,-1.84,.72,.51],[10.3+d*1.99,44.59,-3.33,1.47,1.33],
      [10.59+d*1.93,37.3+d*1.4,-4.44,2.07,1.88],[10.79+d*1.77,31.34+d,-5.08,1.92,1.83],
      [11.38+d*.37,22.07,-4.63,.79,.55],[11.82+d*.21,13.1,-3.91,.57,.43]],d>0?deep:middle,[1,0,0],.74,.14)
   }
   strand('calf',[[10.59,43.8,-1.89,2.27,.83],[10.88,35.24,-3.27,4.24,1.87],
     [11.21,25.89,-3.17,3.11,1.44],[11.64,18.09,-3.33,1.53,.78],[11.95,9.74,-3.81,.68,.43]],deep)
   sweep('calf',[[11.71,19.97,-4.28,.97,.61],[11.95,12.49,-3.67,.72,.41],[12.06,6.92,-4.57,.59,.45],[12.13,3.58,-6.6,.97,.51]],.68,tendon)
 })
}

const uterusSet=new Set(['uterus','vagina','ovaries'])
const prostateSet=new Set(['testes','prostate','penis'])
// Faint neighbours clarify position in systems with relatively few targets.
// They never take a raycast or an automatic label from the isolated system.
const landmarks={
 joints:new Set(['clavicle','scapula','humerus','radius','ulna','hand','pelvis','femur','patella','tibia','fibula','foot']),
 muscles:new Set(['humerus','radius','ulna','pelvis','hand','femur','foot','tibia','fibula','clavicle','sternum','ribs']),
 endocrine:new Set(['brain','kidneys','trachea','larynx']),
 respiratory:new Set(['pharynx']),
 reproductive:new Set(['pelvis','bladder']),
 lymph:new Set(['trachea','lungs'])
}
const overview=new Set(['brain','eye','ear','nose','mouth','larynx','trachea','lungs','heart',
 'aorta','cava','carotid','liver','stomach','smallintestine','colon','bladder','thyroid',
 'humerus','radius','ulna','hand','femur','patella','tibia','fibula','foot','clavicle','pelvis','knee'])
export function createGeneralModel(brainTemplate,skinData){
 const root=new T.Group()
 root.name='general-anatomy'
 const groups=new Map()
 for(const [system,parts] of Object.entries(atlas)){
   for(const [id,[color,...p]] of Object.entries(parts)){
     groups.set(id,{id,system,color,anchor:vec(p),meshes:[],visible:false})
   }
 }
 const targets=[...groups.values()]
 const tools=sculpt(groups)
 head(tools)
 chest(tools)
 circulation(tools)
 lymph(tools)
 digestive(tools)
 pelvic(tools)
 axial(tools)
 appendicular(tools)
 muscles(tools)
 if(!brainTemplate){
   tools.both(()=>tools.egg('brain',[3.18,167.01,-.86],[3.36,5.97,8.42]))
 }
 tools.sweep('cord',[[0,159.64,-2.86,.77],[0,159.14,-2.81,.74],[0,158.87,-2.79,.74]],.74,'#ffcc84')
 tools.finish(root)
 // Reuse the atlas' original shell, brain, spinal roots, optic apparatus and
 // vestibulocochlear nerve. None of these meshes share GPU data with the viewer.
 const body=createBody(brainTemplate,skinData)
 const skin=body.root.getObjectByName('body-outline')
 function take(id,obj){
   if(!obj)return
   root.add(obj)
   obj.traverse(m=>{if(m.isMesh)groups.get(id).meshes.push(m)})
 }
 take('skin',skin)
 if(skin){
   const mat=skin.material
   mat.uniforms.uSurface={value:0}
   mat.fragmentShader='uniform float uSurface;\n'+mat.fragmentShader.replace('#include <colorspace_fragment>',`
      vec3 layer=vec3(.34,.53,.67)*(.34+.74*fill)+.14*rim;
      gl_FragColor=mix(gl_FragColor,vec4(layer,.91),uSurface);
      #include <colorspace_fragment>
   `)
 }
 take('brain',body.root.getObjectByName('brain'))
 for(const t of body.targets){
   const id=({cn2:'eye',cn8:'ear',cord:'cord'})[t.id]
   if(id)for(const m of t.meshes)take(id,m)
 }
 body.root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
 for(const t of targets)for(const mesh of t.meshes){
   mesh.userData.bodyId=t.id
   mesh.userData.generalId=t.id
   mesh.userData.system=t.system
   if(mesh!==skin){
     const mat=mesh.material
     if(!mesh.name)mesh.name=t.id
     mesh.userData.baseColor=mat.color.clone()
     mesh.userData.baseEmission=mat.emissive.clone().multiplyScalar(mat.emissiveIntensity)
   }
 }
 let prostate=false
 function highlight(id,system='all'){
   if(uterusSet.has(id))prostate=false
   if(prostateSet.has(id))prostate=true
   if(!Object.hasOwn(atlas,system))system='all'
   const selected=groups.get(id)
   for(const t of targets){
     const active=selected===t
     const organ=t.id
     const variant=t.system==='reproductive'&&(prostate?uterusSet:prostateSet).has(organ)
     const whole=system==='all'
     const context=!!landmarks[system]?.has(organ)&&!active
     t.visible=!variant&&(active||(whole?overview.has(organ):t.system===system))
     for(const mesh of t.meshes){
       if(mesh===skin){
         // A visible outline must never intercept a ray aimed at an organ.
         mesh.visible=true
         mesh.material.uniforms.uSurface.value=t.visible?1:0
         continue
       }
       mesh.visible=t.visible||context
       if(!mesh.visible)continue
       const mat=mesh.material
       let opacity=1
       if(context)opacity=({joints:.26,respiratory:.39,muscles:.16,endocrine:.16,lymph:.1,reproductive:.095})[system]
       else if(selected&&!active)opacity=.26
       else if(system==='respiratory'&&organ==='lungs')opacity=.70
       else if(whole&&!active){
        if(organ==='lungs')opacity=.78
        if(organ==='pelvis')opacity=.61
       }
       mat.color.copy(mesh.userData.baseColor)
       if(!active&&selected)mat.color.multiplyScalar(.75)
       mat.emissive.copy(mesh.userData.baseEmission)
       if(active)mat.emissive.add(rgb(t.color).clone().multiplyScalar(.24))
       mat.emissiveIntensity=1
       mat.opacity=opacity
       if(mat.transparent!==(opacity<1)){mat.transparent=opacity<1;mat.needsUpdate=true}
       mat.depthWrite=opacity===1
       mesh.renderOrder=active?1:context?2:3
     }
   }
 }
 root.updateMatrixWorld(true)
 highlight(null,'all')
 return {root,targets,highlight}
}
