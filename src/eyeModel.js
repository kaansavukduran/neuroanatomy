import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Anatomical left eye. Local axes before the display rotation are posterior +X,
// superior +Y, temporal +Z. Thicknesses, spacing and cell counts are schematic.
// The section retains the nasal half. Local anchors are in root coordinates.
const {PI,cos,sin,sqrt,max,min}=Math, tau=PI*2
const vec=p=>p.isVector3?p.clone():new T.Vector3(...p)
const sequence=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i))
const curve=points=>new T.CatmullRomCurve3(points.map(vec))
const mix=(a,b,t)=>a+(b-a)*t
const clamp=t=>min(1,max(0,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
const polar=(x,r,a)=>[x,r*cos(a),r*sin(a)]
const globe=(r,a,phi)=>polar(-r*cos(a),r*sin(a),phi)
function grid(rows,cols,get,tint){
 const positions=[],colors=[],ix=[]
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  const u=i/rows,v=j/cols
  positions.push(...get(u,v))
  if(tint)colors.push(...tint(u,v).toArray())
  const k=i*(cols+1)+j
  if(i<rows&&j<cols)ix.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1)
 }
 const g=new T.BufferGeometry()
 g.setIndex(ix)
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 if(tint)g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 return g
}
function egg(p,r,detail=12){
 return new T.SphereGeometry(1,detail,max(6,Math.floor(.65*detail))).scale(...r).translate(...p)
}
function tube(points,r,n=16,k=7){
 return new T.TubeGeometry(curve(points),n,r,k,false)
}
function revolve(profile,section=true,n=40,m=64,tint){
 return grid(n,m,(u,v)=>polar(...profile(u),section?PI+v*PI:v*tau),tint)
}
function rim(outside,inside,s,n=40){
 return grid(n,1,(u,v)=>{
  const [x,r]=(v?outside:inside)(u)
  return [x,s*r,0]
 })
}
function discShape(p,normal,rx,ry,rz){
 const g=egg([0,0,0],[rx,ry,rz],24)
 const rot=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),vec(normal).normalize())
 return g.applyQuaternion(rot).translate(...p)
}
const gradient=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),clamp(t))
const white='#ffffff'
const palettes={
 optics:{cornea:'#87ddff',aqueous:'#5ecaff',iris:'#41d5c2',pupil:'#7789bf',lens:'#7dd8ff',ciliary:'#f47880',zonules:'#ffdf91',vitreous:'#9cdff6'},
 coats:{sclera:'#eddace',choroid:'#b45567',retina:'#ff9c63',macula:'#ffc248',fovea:'#fb6956',disc:'#ffebba',optic:'#ffce79'},
 cells:{rods:'#65c7ea',cones:'#ff9963',bipolar:'#6ee5bc',ganglion:'#ffca66',horizontal:'#ba8df6',amacrine:'#f980b0',pigment:'#be8068'},
 muscles:{superiorRectus:'#f88670',inferiorRectus:'#f79262',medialRectus:'#b688ee',lateralRectus:'#ea6572',superiorOblique:'#5dcbbd',inferiorOblique:'#73b1f3',levator:'#ef9db9'},
 extra:{eyelid:'#efa793',lacrimal:'#ffd067',conjunctiva:'#6cdac8'}
}
const sceneOf={optics:'section',coats:'section',cells:'cells',muscles:'orbit',extra:'orbit'}

export function createEyeModel(){
 const root=new T.Group(),targets=[],lookup=new Map(),chunks=new Map(),parts=[],rays=[]
 root.name='Oculus sinister'
 for(const [system,palette] of Object.entries(palettes)){
  for(const [id,color] of Object.entries(palette)){
   const item={id,system,color,anchor:new T.Vector3(),meshes:[]}
   targets.push(item)
   lookup.set(id,item)
  }
 }
 let seed=2409
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let scene='section',transform
 function frame(mode,pos,pitch,yaw,roll=0){
  scene=mode
  transform=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'XYZ')).setPosition(...pos)
 }
 function anchor(id,p){
  lookup.get(id).anchor.copy(vec(p).applyMatrix4(transform))
 }
 function add(id,geometry,color=lookup.get(id).color,alpha=1,kind='matte'){
  const key=[scene,id,color,alpha,kind,!!geometry.getAttribute('color')].join('/')
  if(!chunks.has(key))chunks.set(key,{scene,id,color,alpha,kind,list:[]})
  geometry.deleteAttribute('uv')
  chunks.get(key).list.push(geometry.applyMatrix4(transform))
 }
 // Ray heads and the growing trails are excluded from hit testing.
 function pulse(points,tint,start,end,r=.055){
  const path=curve(points.map(p=>vec(p).applyMatrix4(transform)))
  const count=84, sides=6
  const trail=new T.Mesh(new T.TubeGeometry(path,count,r,sides,false),
   new T.MeshBasicMaterial({color:tint,transparent:true,opacity:.81,depthWrite:false}))
  const head=new T.Mesh(new T.ConeGeometry(r*4.1,r*11,12),new T.MeshBasicMaterial({color:tint}))
  const light=new T.Mesh(egg([0,0,0],[r*2.3,r*2.3,r*2.3]),new T.MeshBasicMaterial({color:'#fffeee'}))
  for(const m of [trail,head,light]){
   m.visible=false
   m.raycast=()=>{}
   m.material.transparent=true
   m.material.depthWrite=false
   m.renderOrder=m===trail?5:6
   root.add(m)
  }
  rays.push({scene,start,end,path,trail,head,light,count,sides})
 }

 // A meridional section, with closed rims on each tunic. The macula is
 // temporal to the disc. Angle the open half towards the observer.
 frame('section',[-1.45,0,0],.045,.32)
 const outer=9.5,limbus=.52,ora=1.13
 const arc=(r,a,b=PI)=>u=>[-r*cos(mix(a,b,u)),r*sin(mix(a,b,u))]
 const shell=(id,lo,hi,begin,inner,face,tint)=>{
  const a=arc(hi,begin),b=arc(lo,begin)
  add(id,revolve(a,true,36,35),face)
  add(id,revolve(b,true,46,64,tint),inner)
  for(const s of [-1,1])add(id,rim(a,b,s),face)
 }
 shell('sclera',8.86,outer,limbus,'#dcbaaa','#f3e5d8')
 shell('choroid',8.45,8.85,limbus,'#6f3047','#a84454')
 shell('retina',8.04,8.44,ora,white,'#ffbb69',(u,v)=>{
  const lit=.38+.56*sin(PI*v)-.22*u+.055*cos(v*48+u*11)
  return gradient('#5c1531','#ff9354',lit**1.42)
 })
 for(const [id,r,a] of [['sclera',9.18,1.46],['choroid',8.66,1.93],['retina',8.22,2.37]]){
  anchor(id,globe(r,a,tau))
 }
 // A small aperture in the anterior segment and a convex corneal cap.
 const cap=(radius,front)=>u=>{
  const h=radius*sin(limbus),x=-radius*cos(limbus)
  const R=(h*h+(x-front)**2)/(2*(x-front)),a=u*Math.asin(h/R)
  return [front+R*(1-cos(a)),R*sin(a)]
 }
 const outside=cap(outer,-10.58),inside=cap(8.86,-10.08)
 for(const s of [-1,1])add('cornea',rim(outside,inside,s),'#a6e6ff',.94,'glass')
 add('cornea',revolve(outside),'#6acfff',.43,'glass')
 add('cornea',revolve(inside,true,18,42),'#a1e7ff',.21,'glass')
 anchor('cornea',[-10.21,1.03,0])
 const iris=u=>[-7.83-.08*sin(PI*u)-.15*u**3,1.66+2.65*u]
 const back=u=>[iris(u)[0]+.26,iris(u)[1]]
 const irisTone=(u,v)=>{
  const stripe=sin(v*tau*79+1.7*sin(u*5+v*19))*.14+sin(v*tau*139+u*6)*.10
  const color=gradient('#0d3249','#57e2d2',.19+.63*sin(PI*u)+stripe)
  return color.lerp(new T.Color('#edb562'),.48*Math.exp(-((u-.21)**2)*170))
 }
 add('iris',revolve(iris,true,23,158,irisTone),white)
 add('iris',revolve(back,true,11,36),'#26697b')
 for(const s of [-1,1])add('iris',rim(iris,back,s),'#57d5bd')
 add('iris',revolve(u=>[-7.83+.26*u,1.66],true,1),'#194059')
 for(const s of [-1,1]){
  add('iris',egg([-7.7,s*1.708,0],[.18,.178,.16]),'#25746f')
 }
 anchor('iris',[-7.83,2.86,-.5])
 // The pupil is an opening. A transparent hit plane helps pick the empty space.
 add('pupil',grid(1,1,(u,v)=>[-8.57+u*1.00,(v-.5)*3.23,.015]),'#8ad6ff',.01,'aperture')
 anchor('pupil',[-8.06,0,.015])
 add('aqueous',rim(inside,u=>[-8.02,4.29*u],1),'#54baf3',.31,'glass')
 add('aqueous',rim(inside,u=>[-8.02,4.29*u],-1),'#54baf3',.31,'glass')
 anchor('aqueous',[-9.08,-1.33,0])
 const lensProfile=(a,b)=>u=>[-6.19-a*cos(PI*u)+.17*cos(PI*u)**2,b*sin(PI*u)]
 add('lens',revolve(lensProfile(1.62,3.62),false,42,56),'#90dcff',.47,'glass')
 add('lens',revolve(lensProfile(1.26,3.15),false,36,52, (u,v)=>
  gradient('#195594','#b5fcff',.06+.66*sin(PI*u)+.22*sin(tau*v))),white,.91,'glass')
 for(const side of [-1,1]){
  const edge=sequence(42,u=>{
   const [x,r]=lensProfile(1.62,3.62)(u)
   return [x,side*r,0]
  })
  add('lens',tube(edge,.031,44,5),'#ace9ff',.72,'glass')
 }
 anchor('lens',[-6.22,-1.5,2.44])
 // Radially arranged ciliary folds, and paired zonules reaching both sides of the lens.
 const ciliary=curve([inside(1),[-7.22,4.35],[-6.64,4.62],[-5.81,5.12],[-4.85,6.48],arc(8.04,ora)(0)].map(([x,y])=>[x,y,0]))
 const body=u=>ciliary.getPoint(u).toArray().slice(0,2)
 add('ciliary',revolve(body,true,21,36),'#a54153')
 for(const s of [-1,1])add('ciliary',rim(arc(8.45,limbus,ora),body,s),'#ee7174')
 for(let i=0;i<31;i++){
  const phi=PI+(i+.18)*PI/30.36
  const at=(x,r)=>polar(x,r,phi)
  add('ciliary',tube([at(-7.44,4.5),at(-6.98,4.32),at(-6.5,4.55),at(-5.66,5.11),at(-5,6.46)],.152,10),'#e98071')
  for(const off of [-1,1])add('zonules',tube([at(-6.79+.19*off,4.31),at(-6.18+.62*off,3.33)],i===30||i===0?.063:.038,1,6))
 }
 anchor('ciliary',[-6.22,-5.36,0])
 anchor('zonules',[-6.144,3.88,-.072])
 // Vitreous is transparent. Its membrane must not steal clicks on the fundus.
 add('vitreous',revolve(arc(7.96,ora),true,34,55),'#90ddff',.087,'film')
 add('vitreous',egg([.18,-.16,-.88],[3.86,5.11,1.46],28),'#b4ecff',.01,'aperture')
 anchor('vitreous',[.2,2.1,0])
 const fundus=(a,b,r=7.96)=>[r*cos(a)*cos(b),r*sin(a),-r*cos(a)*sin(b)]
 const patch=(id,a,b,depth,h,w,r,c)=>add(id,discShape(fundus(a,b,r),fundus(a,b),depth,h,w),c)
 // Raised parafoveal rim and a shallow central pit, painted on the retina.
 for(const [id,lo,hi] of [['macula',.46,1],['fovea',0,.46]]){
  add(id,grid(18,56,(u,v)=>{
   const d=mix(lo,hi,u)
   const r=8.012-.13*Math.exp(-((d-.44)**2)*10)
   return fundus(.165*d*cos(v*tau),.154+.15*d*sin(v*tau),r)
  },(u,v)=>id==='macula'?gradient('#ffb636','#f28424',u):gradient('#802c25','#ef6335',u)),white)
 }
 patch('disc',.068,.50,.31,.93,.86,7.78,'#ffdfa0')
 patch('disc',.068,.50,.24,.57,.55,7.58,'#ffd08c')
 anchor('macula',fundus(-.125,.154,7.99))
 anchor('fovea',fundus(0,.154,7.98))
 anchor('disc',fundus(.103,.447,7.45))

 // Paired superior and inferior retinal arcades curve around the avascular centre.
 for(const s of [-1,1])for(const vein of [false,true]){
  const color=vein?'#722245':'#bd2b2d'
  function vessel(pts,r){
   const path=curve(pts.map(([a,b])=>[a*s+.068,b+(vein?.021:-.021),0]))
   const stem=pts[0][0]===0
   const points=sequence(25,u=>{
    const p=path.getPoint(u)
    const depth=stem?mix(7.32,7.96,smooth(u*5)):7.96
    return fundus(p.x,p.y,depth-(vein?.06:0))
   })
   add('retina',tube(points,r*(vein?1.22:1),28,6),color)
  }
  vessel([[0,.5],[.14,.47],[.3,.38],[.38,.19],[.36,.01]],.061)
  vessel([[0,.5],[.155,.61],[.252,.86],[.29,1.15],[.45,1.44],[.38,1.79],[.51,2.01]],.067)
  vessel([[.155,.61],[.063,.79],[.12,1.1],[.037,1.48],[.096,1.99]],.041)
  vessel([[.252,.86],[.5,.9],[.64,1.17],[.84,1.43],[.72,1.98]],.041)
  vessel([[.3,.38],[.57,.41],[.74,.21],[.78,.015]],.041)
  vessel([[.57,.41],[.83,.69],[.95,1.14],[1.11,1.36]],.033)
  vessel([[.45,1.44],[.58,1.62],[.53,1.91]],.025)
  vessel([[.12,1.1],[.18,1.23],[.15,1.53]],.023)
  vessel([[.64,1.17],[.57,1.32],[.45,1.44]],.022)
  vessel([[.29,1.15],[.253,1.31],[.286,1.51],[.245,1.71]],.019)
  vessel([[.037,1.48],[.136,1.63],[.18,1.83]],.019)
  vessel([[.3,.38],[.377,.568],[.34,.748]],.023)
  vessel([[.38,.19],[.53,.13],[.56,.02]],.021)
  vessel([[.5,.9],[.62,.71],[.776,.59],[.87,.46]],.025)
 }
 const opticPath=[[8.49,.57,-4.15],[9.7,.68,-4.41],[12.48,.17,-4.9],[15.78,-.21,-4.72]]
 add('optic',tube(opticPath,1.59,28,32),'#e6a562')
 for(let i=0;i<28;i++){
  const a=tau*i/28
  add('optic',tube(opticPath.map(([x,y,z])=>[x,y+1.53*cos(a),z+1.53*sin(a)]),.112,20,6),i%3===0?'#f4bf78':'#ffdb8c')
 }
 add('optic',egg(opticPath.at(-1),[.23,1.58,1.58],32),'#eeb36f')
 anchor('optic',[13.79,-.02,-3.31])
 for(const k of [-1,0,1]){
  pulse([[-14.67,k*1.31,0],[-12.34,k*1.31,0],[-10.46,k*1.31,0],[-9.35,k*1.17,0],[-7.61,k*.97,0],[-4.49,k*.67,-.16],[1.46,k*.33,-.49],fundus(0,.154,7.96)],'#fff175',0,1,.058)
 }

 // A separate magnified slab of retina. Light enters from the vitreous (+Y),
 // reaching the photoreceptors beside the pigment epithelium. The principal
 // neural pathway proceeds in the opposite direction. Branches are schematic.
 frame('cells',[0,0,0],.151,-.078)
 const rod='#65cdef',cone='#ff8651'
 function axon(id,p,r=.095,c=lookup.get(id).color){
  add(id,tube(p,r,3*p.length,6),c)
 }
 function soma(id,p,r,c=lookup.get(id).color,axis=1){
  const [x,y,z]=p
  add(id,egg(p,[r,r*axis,r*.90],17),c)
  add(id,egg([x-.06*r,y+.04*r,z+.70*r],[r*.54,r*.54*axis,.30*r],14),
   gradient(c,'#362462',.57).getStyle())
 }
 // Honeycomb of pigment cells with fine apical processes around outer segments.
 for(let row=0;row<4;row++)for(let i=-7;i<=7;i++){
  const x=i*1.62+(row%2?.405:-.405),z=1.28-row*1.405
  const y=-8.91+.11*rand()
  add('pigment',new T.CylinderGeometry(.933,.93,1.27,6).translate(x,y,z),row%2?'#8d4b48':'#ac6151')
  add('pigment',new T.CylinderGeometry(.84,.87,.22,6).translate(x,y+.61,z),'#d18968')
  if(row===0){
   add('pigment',egg([x,y,z+.71],[.43,.32,.24],10),'#6b3545')
   for(let j=0;j<4;j++){
    const a=x+(j-1.5)*.34
    axon('pigment',[[a,y+.56,z-.17],[a+.04,y+1.18+.26*rand(),z-.18]],.086,'#a96351')
   }
  }
 }
 anchor('pigment',[8,-8.7,2])
 // Two staggered rows. Cylindrical, disc-bearing rods alternate with cones
 // whose outer segments taper towards the pigment layer.
 for(let row=0;row<2;row++)for(let i=-7;i<=7;i++){
  const x=i*1.57+(row?.5:0),z=row?-2.05:.66
  const isCone=(i+row)%3===0,id=isCone?'cones':'rods'
  const c=row?(isCone?'#c56c56':'#3d799e'):(isCone?cone:rod)
  const k=isCone?.49:.365,y=-3.035-.09*rand()
  const tip=isCone?-7.97:-8.13,base=-5.94+.23*rand()
  const bodyRadius=isCone?.49:.367,tipRadius=isCone?.115:.337
  const taper=u=>mix(bodyRadius,tipRadius,u)
  add(id,new T.CylinderGeometry(bodyRadius,tipRadius,base-tip,14).translate(x,(tip+base)/2,z),c)
  for(let j=0;j<9;j++){
   const u=(j+.5)/9
   add(id,new T.CylinderGeometry(taper(u)+.025,taper(u)+.018,.056,12).translate(x,mix(base,tip,u),z),isCone?'#ffc286':'#b2f1ff')
  }
  add(id,egg([x,tip,z],[tipRadius,.115,tipRadius]),c)
  add(id,egg([x,base+.53,z],[k,.69,k]),c)
  axon(id,[[x,base+.56,z],[x,-4.53,z],[x+.05,y,z]],.14,c)
  soma(id,[x,-4.07,z],isCone?.465:.39,c,1.27)
  if(isCone){
   add(id,new T.CylinderGeometry(.55,.21,.47,12).translate(x,y-.13,z),c)
   for(let j=-1;j<2;j++)add(id,egg([x+j*.27,y+.115,z],[.15,.09,.19],9),'#ffd5a1')
  }else add(id,egg([x,y,z],[.31,.244,.29]),c)
 }
 anchor('rods',[-6.28,-6.88,.9])
 anchor('cones',[4.71,-6.21,.99])
 // Bipolar cells span the two synaptic layers.
 for(let i=-2;i<=2;i++){
  const x=i*4.71,z=.54+.22*cos(2*i)
  const y=.055+.28*sin(i*2)
  soma('bipolar',[x,y,z],.74,undefined,1.35)
  axon('bipolar',[[x,y-.5,z],[x-.1,-1.1,z],[x,-1.97,z]],.183)
  axon('bipolar',[[x,y+.5,z],[x+.14,1.48,z],[x,2.5,z]],.181)
  for(let j=-1;j<=1;j++){
   const a=x+j*1.51
   axon('bipolar',[[x,-1.53,z],[x+j*.63,-1.98,z],[a,-2.33,z],[a,-2.7,z]],.108)
   add('bipolar',egg([a,-2.74,z],[.147,.16,.144],9),'#c1f8d5')
   const b=x+j*1.26
   axon('bipolar',[[x,1.72,z],[x+j*.44,2.23,z],[b,2.76,z],[b,3.31,z]],.13)
   add('bipolar',egg([b,3.31,z],[.256,.19,.23],10),'#8cedbb')
   for(const side of [-1,1]){
    axon('bipolar',[[b,2.87,z],[b+.31*side,3.20,z+.28],[b+.38*side,3.52,z+.48]],.055)
   }
  }
 }
 anchor('bipolar',[0,.15,1.3])
 for(const x of [-7.065,2.355,7.065]){
  const z=1.61
  soma('horizontal',[x,-1.24,z],.843,undefined,.72)
  for(const s of [-1,1]){
   axon('horizontal',[[x,-1.3,z],[x+s*.82,-1.48,z],[x+s*1.92,-1.36,z],[x+s*3,-1.67,z],[x+s*3.59,-2.21,z]],.115)
   for(let i=0;i<2;i++){
    const a=x+s*(.75+i*1.23)
    axon('horizontal',[[a,-1.43,z],[a+s*.23,-1.82,z],[a+s*.18,-2.21,z-.48],[a,-2.77,.88]],.088)
   }
  }
 }
 anchor('horizontal',[-7.06,-1.24,1.95])
 for(const x of [-7.065,-2.355,7.065]){
  const z=1.49
  soma('amacrine',[x,1.23,z],.696)
  for(const s of [-1,1]){
   axon('amacrine',[[x,1.5,z],[x+.51*s,2.08,z],[x+s*1.38,2.18,z],[x+s*2.83,2.76,z],[x+s*3.57,2.54,z]],.101)
   for(let i=0;i<3;i++){
    const a=x+s*(.51+i*.95)
    axon('amacrine',[[a,2.17+i*.26,z],[a+.25*s,2.69,z],[a+.11*s,3.31,z-.4]],.072)
    add('amacrine',egg([a+.11*s,3.31,z-.4],[.15,.119,.13],8),'#ff9db8')
   }
  }
 }
 anchor('amacrine',[7.065,1.21,2.1])
 // Dendrites receive bipolar and amacrine input. Each axon turns at the
 // vitreous face and travels towards the optic disc, here beyond the right edge.
 for(let i=-2;i<=2;i++){
  const x=i*4.71,z=.48+.18*cos(2*i),y=5.65+.29*sin(i*3.77)
  soma('ganglion',[x,y,z],.99,undefined,1.08)
  axon('ganglion',[[x,y+.73,z],[x,7.01,z],[x+.64,8.11-i*.33,z],[x+2.42,8.31-i*.34,z],[12.35,8.36-i*.34,z]],.142)
  for(let j=-1;j<=1;j++){
   const a=x+j*1.28
   axon('ganglion',[[x,y-.46,z],[x+j*.53,y-1.07,z],[a,4.25,z],[a,3.62,z]],.134)
   for(const s of [-1,1]){
    axon('ganglion',[[a,4.26,z],[a+s*.34,4.04,z+.21],[a+s*.43,3.72,z+.33]],.086)
    axon('ganglion',[[a+s*.34,4.04,z+.21],[a+s*.72,3.95,z+.11],[a+s*.86,3.68,z+.02]],.058)
   }
  }
 }
 anchor('ganglion',[-4.71,5.85,1.22])
 for(const x of [-4.71,0,4.71]){
  pulse([[x,9.79,2.88],[x,1.3,2.7],[x,-4.63,1.69],[x,-7.05,1.16]],'#fff683',0,.49,.079)
  pulse([[x,-7.02,1.2],[x,-4.01,1.46],[x,-2.74,1.19],[x,0,1.69],[x,3.2,1.23],[x,5.63,1.74],[x,6.91,1.36],[x+.82,8.13-x*.073,1.07],[x+2.77,8.31-x*.073,.92],[12.35,8.35-x*.073,.9]],'#92fff4',.49,1,.078)
 }

 // Orbit, viewed from anterolateral. The four recti share the posterior
 // annulus. The superior oblique reflects at the superomedial trochlea,
 // whereas the inferior oblique starts on the anterior orbital floor.
 frame('orbit',[-3.74,-.21,3.82],.267,.738,-.12)
 const R=6.58,lim=.528
 const globeSkin=arc(R,lim)
 const scleraShade=(u,v)=>{
  const q=clamp(.32+.68*sin(PI*u+.47))-.19*sin(18*v+u*11)**2
  return gradient('#ce9c94','#fff5e8',q)
 }
 add('sclera',revolve(globeSkin,false,64,80,scleraShade),white)
 for(let i=0;i<32;i++){
  const angle=i*tau/32
  const a=.586+.40*rand()
  const vessel=sequence(10,t=>globe(R+.019,mix(a,1.39,t),angle+.037*sin(t*7+i)+.017*cos(17*t)))
  add('sclera',tube(vessel,.016,16,4),'#d8857f')
  if(i%2===0)add('sclera',tube([vessel[5],globe(R+.02,1.2,angle+.09),globe(R+.02,1.39,angle+.13)],.012,6,4),'#db8783')
 }
 const h=R*sin(lim),x0=-R*cos(lim)
 const lensX=x0-.27
 const frontIris=u=>[lensX-.12*sin(PI*u)+.27*u**4,1.24+(h-1.24)*u]
 add('iris',revolve(frontIris,false,26,232,irisTone),white)
 add('pupil',egg([lensX+.12,0,0],[.098,1.39,1.39],42),'#090e1d')
 const dome=u=>[x0-1.127*(1-u**2),h*u]
 add('cornea',revolve(dome,false,26,56),'#b9ecff',.115,'glass')
 for(const [y,z,r] of [[1.17,.49,.35],[1.02,1.29,.125]]){
  add('cornea',egg([dome(Math.hypot(y,z)/h)[0],y,z],[.096,r,r*.83],14),'#fffefe',.91,'glass')
 }
 // The ocular surface, off the cornea, is covered by a thin transparent film.
 add('conjunctiva',revolve(arc(R+.068,lim,1.063),false,16,60),'#6bded0',.18,'glass')
 anchor('conjunctiva',globe(R+.1,.984,1.593))
 const optic=[[6.07,.38,-1.42],[10.1,-.53,-2.35],[15.78,-.97,-2.49],[19.45,-.81,-2.33]]
 add('optic',tube(optic,1.02,36,24),'#f1c784')
 for(let i=0;i<15;i++){
  const a=i*tau/15
  add('optic',tube(optic.map(([x,y,z])=>[x,y+cos(a),z+sin(a)]),.059,21,6),'#ffdf92')
 }
 const ring=new T.TorusGeometry(1.31,.35,12,38).rotateY(PI/2).translate(19.28,-.81,-2.33)
 add('optic',ring,'#edcab4')
 function muscle(id,points,axis,width,depth,tendon,mark){
  const path=curve(points)
  const axisVec=vec(axis).normalize()
  const tone=lookup.get(id).color
  // Cross sections are flattened ellipses aligned with the globe,
  // with a broad anterior tendon and a narrowing posterior origin.
  const sections=sequence(52,t=>{
   const p=path.getPointAt(t),d=path.getTangentAt(t)
   const across=axisVec.clone().addScaledVector(d,-axisVec.dot(d)).normalize()
   const normal=d.clone().cross(across)
   const belly=smooth((t-tendon)*6+.36)*smooth((1.10-t)*3.6)
   const w=width*(.89+.16*sin(PI*t)-.39*t**3)
   return {p,across:across.multiplyScalar(w),normal:normal.multiplyScalar(depth*(.21+.79*belly))}
  })
  const location=(u,v)=>{
   const {p,across,normal}=sections[Math.round(u*52)]
   const a=v*tau
   return p.clone().addScaledVector(across,cos(a)).addScaledVector(normal,sin(a)).toArray()
  }
  add(id,grid(52,42,location,(u,v)=>{
   const fibres=.21*sin(v*tau*14+1.27*sin(5*u))+.085*cos(v*tau*18+u*7)
   const pale=smooth((tendon+.045-u)*11)+smooth((u-.91)*10)*.72
   return gradient(tone,'#ffe5ce',pale).multiplyScalar(.84+.12*sin(PI*u)+fibres)
  }),white)
  for(const t of [0,1]){
   const {p,across,normal}=sections[t*52]
   add(id,grid(1,30,(u,v)=>p.clone().addScaledVector(across,u*cos(v*tau)).addScaledVector(normal,u*sin(v*tau)).toArray()),'#f9d7bd')
  }
  for(let i=0;i<15;i++){
   const v=i/15+.006
   const pts=sequence(12,t=>location((1+49*t)/52,v+.007*sin(t*8+i)))
   add(id,tube(pts,.022,24,4),'#ffd3b0',.58)
  }
  anchor(id,path.getPointAt(mark))
 }
 const sideAxis=[0,1,0],upAxis=[0,0,1]
 muscle('medialRectus',[[-2.78,.05,-5.99],[-1,.27,-6.65],[1.9,.37,-6.79],[5,.73,-6.62],[10.62,.88,-6.27],[15.29,.36,-5.27],[19.2,-.75,-3.74]],sideAxis,1.38,.54,.16,.813)
 muscle('lateralRectus',[[-2.04,0,6.28],[-.26,0,6.76],[2.3,.03,6.79],[5.16,-.17,6.32],[10.68,-.43,4.11],[15.62,-.62,1.38],[19.31,-.81,-.95]],sideAxis,1.54,.57,.17,.44)
 muscle('inferiorRectus',[[-2.31,-6.21,-.22],[-.11,-6.78,-.1],[2.53,-6.83,-.03],[5.08,-6.45,-.09],[10.86,-5.32,-.62],[14.63,-4.1,-1.46],[19.21,-2.04,-2.34]],upAxis,1.44,.56,.22,.54)
 muscle('superiorRectus',[[-1.56,6.45,.12],[.11,6.83,.03],[2.12,7.01,.08],[5.77,6.69,.015],[10.8,5.18,-.64],[15.42,3.17,-1.61],[19.26,.41,-2.29]],upAxis,1.53,.54,.225,.51)
 muscle('superiorOblique',[[-4.33,5.33,-5.21],[-2.37,5.55,-5.22],[2.94,5.46,-5.62],[8.42,4.75,-5.44],[14.97,3.39,-4.41],[19.41,1.07,-3.33]],sideAxis,.867,.53,.19,.55)
 const trochlea=[-3.91,5.37,-5.19]
 add('superiorOblique',new T.TorusGeometry(.881,.249,11,34).rotateY(1.4).translate(...trochlea),'#f4cba7')
 const reflected=[[-4.35,5.33,-5.21],[-4.70,5.41,-4.62],[-4.06,5.72,-3.56],[-1.4,6.42,-2.01],[.58,6.59,-.31],[1.64,6.15,1.84],[2.39,5.47,2.92]]
 for(let i=-2;i<=2;i++)add('superiorOblique',tube(reflected.map(([x,y,z],j)=>[x+i*.068*j,y+.011*i,z-i*.017*j]),.108,29,8),i===0?'#b8f4e3':'#d5e9ca')
 muscle('inferiorOblique',[[2.16,-3.74,5.01],[1.97,-4.89,4.45],[.89,-6.29,3.24],[-.51,-7.37,1.27],[-1.66,-7.31,-1.43],[-2.71,-6.49,-3.83],[-4.68,-5.22,-5.16]],[1,0,0],.99,.51,.12,.39)
 muscle('levator',[[-4.85,4.49,.32],[-3.37,6.04,.22],[-1.12,7.32,.015],[2.63,8.08,-.19],[6.38,7.52,-.64],[11.33,6.04,-1.02],[16.3,3.71,-1.55],[19.86,1.74,-2.09]],upAxis,1.76,.424,.248,.42)

 // The two lids wrap over the anterior pole. The palpebral margins bound an
 // open fissure. Short ducts from the superolateral gland reach the upper fornix.
 function lid(u,t,s){
  const a=u*2-1,b=max(0,1-a*a)
  const z=5.47*a
  const y=.35*a+s*((s>0?3.36:2.88)*b**.68+t*(s>0?2.09:1.69)*b**.48)
  const r=R+.44+.17*sin(t*PI)
  return [-sqrt(max(.1,r*r-y*y-z*z)),y,z]
 }
 for(const s of [-1,1]){
  add('eyelid',grid(48,12,(u,v)=>lid(u,v,s),(u,v)=>gradient('#ce7165','#ffbaa3',.19+.8*sin(v*PI))),white)
  add('eyelid',tube(sequence(40,u=>lid(u,0,s)),.14,48,8),'#f5a796')
  add('eyelid',tube(sequence(40,u=>lid(u,1,s)),.081,48,8),'#ba6564')
  for(let i=0;i<34;i++){
   const u=.08+.84*i/33,[x,y,z]=lid(u,0,s)
   const length=(s>0?.78:.49)*(.67+.31*rand())*sin(PI*u)
   add('eyelid',tube([[x,y,z],[x-.39*length,y+.08*s*length,z+.09],[x-.78*length,y+.51*s*length,z+.26]],.028,5,5),'#693e46')
  }
 }
 anchor('eyelid',lid(.64,.41,-1))
 for(let i=0;i<24;i++){
  const a=i*2.4,k=sqrt(i/24)
  const p=[-3.2+k*1.55*cos(a),5.13+k*.82*sin(a),4.22+k*.76*cos(a+.68)]
  add('lacrimal',egg(p,[.72,.54,.562],15),i%3?'#f4a452':'#ffcd70')
 }
 for(let i=0;i<5;i++){
  const a=i*.28
  add('lacrimal',tube([[-3.27-a,5.23,4.38],[-3.55-a,4.81,4.05-a*.28],[-3.96-a,4.17-a*.35,3.75-a*.44]],.07,9),'#ffd787')
 }
 anchor('lacrimal',[-3.44,5.13,4.87])

 // Merge only within one selectable structure, material and scene. A hidden
 // mesh is also excluded from raycasts so a flat targets list is safe to use.
 for(const entry of chunks.values()){
  const {id,color,alpha,kind,list,scene:mode}=entry
  const geometry=list.length===1?list[0]:mergeGeometries(list)
  const material=new T.MeshStandardMaterial({
   color,vertexColors:!!geometry.getAttribute('color'),
   side:T.DoubleSide,roughness:kind==='glass'?.23:.62,
   transparent:alpha<1,opacity:alpha,depthWrite:alpha===1
  })
  material.forceSinglePass=true
  const mesh=new T.Mesh(geometry,material)
  mesh.name=mode+'_'+id
  mesh.userData.id=mesh.userData.key=id
  mesh.userData.system=lookup.get(id).system
  mesh.raycast=function(ray,hits){
   if(this.visible&&kind!=='film')T.Mesh.prototype.raycast.call(this,ray,hits)
  }
  lookup.get(id).meshes.push(mesh)
  parts.push({mesh,id,base:material.color.clone(),alpha,kind,mode})
  root.add(mesh)
 }
 chunks.clear()
 let current
 const up=new T.Vector3(0,1,0)
 function animate(t){
  for(const r of rays){
   const {head,light,trail,path,count,sides}=r
   const on=current===r.scene&&t>=r.start&&t<=r.end
   head.visible=trail.visible=light.visible=on
   if(!on)continue
   const progress=clamp((t-r.start)/(r.end-r.start))
   trail.geometry.setDrawRange(0,Math.floor(progress*count)*sides*6)
   path.getPointAt(progress,head.position)
   head.quaternion.setFromUnitVectors(up,path.getTangentAt(progress))
   path.getPointAt(max(0,progress-.021),light.position)
  }
 }
 function highlight(id,system=lookup.get(id)?.system||'optics'){
  const next=sceneOf[system]||'section'
  if(current!==next)animate(-1)
  current=next
  for(const {mesh,id:key,base,alpha,kind,mode} of parts){
   mesh.visible=mode===current
   if(!mesh.visible)continue
   const m=mesh.material,active=key===id
   const muted=!!id&&!active
   m.color.copy(base).multiplyScalar(muted?.61:1)
   m.emissive.copy(m.vertexColors?new T.Color(lookup.get(key).color):base).multiplyScalar(active?.27:.015)
   m.opacity=alpha
   if(active&&kind==='aperture')m.opacity=.29
   if(active&&kind==='film')m.opacity=.36
   if(active&&kind==='glass')m.opacity=min(.97,alpha*1.5)
   if(active&&kind==='matte'&&alpha===1)m.color.multiplyScalar(1.06)
   if(current==='orbit'&&system==='muscles'&&id&&['eyelid','lacrimal'].includes(key))m.opacity=alpha*.36
   if(current==='orbit'&&system==='extra'&&lookup.get(key).system==='muscles')m.color.multiplyScalar(.52)
   if(current==='orbit'&&id==='superiorOblique'&&['superiorRectus','levator'].includes(key))m.opacity=.27*alpha
   if(current==='orbit'&&['medialRectus','superiorOblique'].includes(id)&&['sclera','optic'].includes(key))m.opacity=.28*alpha
   m.transparent=m.opacity<1
   m.depthWrite=!m.transparent
  }
 }
 highlight(null,'optics')
 return {root,targets,highlight,animate,rays}
}
