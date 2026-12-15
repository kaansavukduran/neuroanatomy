import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {bloodPosition} from './labMotion.js'

// A cutaway of two endothelial cells, not a to-scale model. x/y follow the
// section view. z exposes the bilayer, junctions and blood flow in depth.
const {cos,sin,PI}=Math, TAU=2*PI
const vector=(...a)=>new T.Vector3(...a)
const ease=(x,a,b)=>{const u=T.MathUtils.clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)}
export function createBarrier(canvas,gl,leaders){
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-386,386,209.0833,-209.0833,1,2400)
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
  const controls=new OrbitControls(camera,canvas)
  controls.enablePan=false
  controls.minZoom=.86
  controls.maxZoom=3.4
  controls.rotateSpeed=.58
  controls.minAzimuthAngle=-1.25
  controls.maxAzimuthAngle=1.25
  controls.minPolarAngle=.57
  controls.maxPolarAngle=2.48
  const center=vector(0,0,-38)
  controls.target.copy(center)
  camera.position.set(339,229,876).add(center)
  controls.update()
  controls.saveState()
  scene.add(new T.HemisphereLight(0xf7fbff,0x9fa6ec,1.52))
  for(const [x,y,z,power,col] of [[-4,6,4,2.25,0xfff4e3],[2,5,-5,2.6,0x8bd9ff],[3,2,4,.98,0xffe4e4]]){
    const l=new T.DirectionalLight(col,power)
    l.position.set(x,y,z)
    scene.add(l)
  }
  const sphere=new T.SphereGeometry(1,20,14)
  const makeMat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.4,...options})
  const mesh=(parent,geometry,material,x=0,y=0,z=0)=>{
    const m=new T.Mesh(geometry,material)
    m.position.set(x,y,z)
    parent.add(m)
    return m
  }
  const egg=(parent,mat,x,y,z,a,b=a,d=a)=>{
    const m=mesh(parent,sphere,mat,x,y,z)
    m.scale.set(a,b,d)
    return m
  }
  const group=(x=0,y=0,z=0)=>{
    const g=new T.Group()
    scene.add(g)
    g.position.set(x,y,z)
    return g
  }
  const tube=(points,r=2)=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>vector(...p))),18,r,8)
  // Lathe the two shallow depressions of an erythrocyte around its normal.
  const profile=[]
  for(let j=0;j<=28;j++){
    const a=PI*j/28, r=sin(a)
    profile.push(new T.Vector2(43*r,-cos(a)*(6+20*r*r)))
  }
  const disc=new T.LatheGeometry(profile,32)
  const cells=Array.from({length:7},()=>mesh(scene,disc,makeMat('#d4425c',{roughness:.32})))
  const liquid=makeMat('#2d91c4',{transparent:true,opacity:.26,depthWrite:false})
  const nuclei=makeMat('#6a6bc3'), spots=makeMat('#b3aff5')
  const feet=makeMat('#429d94'), footShade=makeMat('#306f75')
  for(const side of [-1,1]){
    // Paired cell bodies leave a narrow paracellular cleft.
    const size=side<0?119:449
    const x=side<0?-236:68
    mesh(scene,new RoundedBoxGeometry(size,119,118,3,14),liquid,x,0,-42)
    const xx=side<0?-237:221
    const n=egg(scene,nuclei,xx,0,-41,48,29,37)
    n.rotation.z=side*.13
    egg(scene,spots,xx+7,5,-8,12,10,7)
    for(let i=0;i<9;i++)egg(scene,spots,xx+30*cos(i*2.1),18*sin(i*2.1),-13,2+i%3)
    const foot=group(side*207,-111,-43)
    egg(foot,feet,side*9,7,2,86,14,59).rotation.z=side*.04
    mesh(foot,tube([[side*77,-66,-11],[side*55,-27,-12],[side*7,6,0]],13),footShade)
    mesh(foot,tube([[side*62,-38,-11],[side*26,-24,8],[-side*31,6,11]],8),feet)
  }
  // Instancing keeps hundreds of polar heads and their tails to two draw calls.
  const heads=[],tails=[]
  const part=(list,x,y,z,sx,sy,sz,col)=>list.push({x,y,z,sx,sy,sz,col})
  for(const [y,cx] of [[68,-1],[-66,56]]){
    for(let i=0;i<49;i++){
      const x=-288+i*12
      if(Math.abs(x+165)<12)continue
      for(let j=0;j<10;j++){
        const z=-98+j*12
        if(Math.hypot(x-cx,z)<43)continue
        const h=y+sin(x*.04+z*.07)*1.2
        for(const sign of [1,-1]){
          part(heads,x,h+sign*9,z,5.86,5,5.86,sign===1?'#7bc2ea':'#367fae')
        }
        part(tails,x,h,z,3.8,8,3.1,'#235a89')
      }
    }
  }
  for(let z=-94;z<15;z+=12)for(let y=-51;y<60;y+=12){
    for(const side of [-1,1])part(heads,-165+side*12,y,z,5.4,5.6,5.5,'#5496c9')
  }
  for(let i=0;i<89;i++){
    const x=281*sin(i*11.47), y=42*cos(i*3.43), z=-53+34*cos(i*17.21)
    if(Math.abs(x+165)>25)part(heads,x,y,z,2,2,2,'#9ad6fc')
  }
  function batch(geo,data){
    const m=new T.InstancedMesh(geo,makeMat('#ffffff',{roughness:.48}),data.length)
    const tmp=new T.Object3D()
    data.forEach(({x,y,z,sx,sy,sz,col},i)=>{
      tmp.position.set(x,y,z)
      tmp.scale.set(sx,sy,sz)
      tmp.updateMatrix()
      m.setMatrixAt(i,tmp.matrix)
      m.setColorAt(i,new T.Color(col))
    })
    scene.add(m)
  }
  batch(new T.SphereGeometry(1,8,6),heads)
  batch(new T.CylinderGeometry(1,1,2,5,1,true),tails)
  const seal=makeMat('#bc92df')
  for(let i=0;i<5;i++){
    const h=45-i*22
    mesh(scene,tube([[-165,h,-100],[-161,h-3,-60],[-167,h,-31],[-165,h,14]],6),seal)
    for(const dir of [-1,1])egg(scene,seal,-165+dir*8,h,17,12,5.5,6).rotation.z=dir*.45
  }
  // A schematic GLUT1 binding pocket. The two sides never form an open pore.
  // The lobes close around the sugar before the opposing face opens.
  const carriers=[[68,-1,1],[-66,56,3]].map(([y,x,at])=>{
    const body=group(x,y)
    const mint=makeMat('#5ae8ac'), dark=makeMat('#239678')
    const halves=[]
    for(const sign of [-1,1]){
      egg(body,dark,sign*29,0,-9,12,25,21)
      for(const up of [-1,1]){
        const lobe=new T.Group()
        body.add(lobe)
        lobe.position.set(sign*24,0,0)
        for(let i=0;i<3;i++){
          const a=i-1
          const h=egg(lobe,i===1?mint:dark,sign*(5-5*a*a),up*15,13*a,9,22,8.5)
          h.rotation.z=sign*up*a*.12
        }
        halves.push({lobe,sign,up})
      }
    }
    egg(body,dark,0,0,-22,23,10,8)
    return {halves,at,mint}
  })
  const sugar=group(), gas=group(), protein=group()
  const gold=makeMat('#ffae23',{emissive:0xb94b01,emissiveIntensity:.7})
  const bond=makeMat('#fff19c')
  mesh(sugar,new T.TorusGeometry(11,2.7,8,6),bond)
  for(let i=0;i<6;i++)egg(sugar,gold,11*cos(i*PI/3),11*sin(i*PI/3),0,5.6)
  const oxy=makeMat('#97f2ff',{emissive:0x1877ca,emissiveIntensity:.62})
  for(const side of [-1,1])egg(gas,oxy,side*8,0,0,11)
  const violet=['#e8bbff','#b47af3','#9161bc'].map(c=>makeMat(c))
  for(let i=0;i<21;i++){
    const a=i*2.4,r=14+3*sin(i)
    egg(protein,violet[i%3],r*cos(a),.88*r*sin(a),11*cos(i*1.4),9+2*cos(i*.9))
  }
  const particles=[sugar,gas,protein]
  const rim=mesh(scene,new T.TorusGeometry(23,1.35,7,48),new T.MeshBasicMaterial({color:0xffffff}))
  // The thin tracking reticle stays visible while the molecule is behind lipids.
  rim.material.depthTest=false
  rim.material.depthWrite=false
  rim.material.transparent=true
  rim.material.opacity=.88
  rim.renderOrder=2
  const trail=Array.from({length:14},()=>egg(scene,gold,0,0,0,2))
  const point=(phase,mode)=>{
    const [x,y]=bloodPosition(mode,phase)
    return vector(x-360,195-y,mode===0?4*sin(phase*PI):8*sin(phase*4))
  }
  const lines=[[0,[-190,128,-72]],[1,[-24,57,12]],[1,[31,-51,9]],[2,[202,17,12]],
    [3,[-165,-32,19]],[4,[146,-113,-8]]]
  leaders.innerHTML=lines.map(()=>'<path/>').join('')
  const marks=[[67,37],[288,194],[622,175],[151,332],[605,350]]
  function render(){
    if(canvas.hidden||!canvas.isConnected)return
    rim.quaternion.copy(camera.quaternion)
    renderer.render(scene,camera)
    lines.forEach(([index,p],i)=>{
      const pos=vector(...p).project(camera)
      const [x,y]=marks[index]
      const d=leadsVisible(pos)?'M'+x+' '+y+'L'+(360+pos.x*360)+' '+(195-pos.y*195):''
      leaders.children[i].setAttribute('d',d)
    })
  }
  function leadsVisible(p){return Math.abs(p.x)<1&&Math.abs(p.y)<1&&camera.zoom<1.36}
  function resize(){
    if(canvas.hidden)return
    const {clientWidth:w,clientHeight:h}=canvas
    if(!w||!h)return
    renderer.setPixelRatio(Math.min(1.6,devicePixelRatio||1))
    renderer.setSize(w,h,false)
    render()
  }
  function draw(t,mode){
    cells.forEach((cell,i)=>{
      const x=((i*113+111*t+14)%790)-395
      cell.position.set(x,128+sin(t*4+i)*8,-77-21*cos(i*1.28))
      cell.rotation.set(.36+.23*sin(i+t*2),i+t*.42,.32*sin(i+t))
      cell.scale.setScalar(.89*(1-ease(Math.abs(x),283,355)))
      cell.visible=cell.scale.x>.01
    })
    carriers.forEach(({halves,at,mint})=>{
      const a=mode===0?t-at:1
      const outer=1-ease(a,-.12,.05)
      const inner=ease(a,.08,.26)*(1-ease(a,.57,.76))
      mint.emissive.setHex(0x29f6a8).multiplyScalar(.24*(1-ease(Math.abs(a),0,.53)))
      for(const {lobe,sign,up} of halves){
        const open=up>0?outer:inner
        lobe.rotation.z=sign*up*(.58-.84*open)
      }
    })
    seal.color.set(mode===2&&t>.6&&t<1.7?'#ff87a7':'#bc92df')
    particles.forEach((m,i)=>m.visible=i===mode)
    const active=particles[mode]
    active.position.copy(point(t,mode))
    active.rotation.set(.25*sin(t*6),.34*cos(t*4),sin(t*3)*.5)
    rim.position.copy(active.position)
    rim.scale.setScalar(mode===2?1.38:1.05)
    const material=[gold,oxy,violet[0]][mode]
    rim.material.color.copy(material.color)
    trail.forEach((m,i)=>{
      const u=t-.046*(i+1)
      m.visible=u>=0
      if(m.visible){
        m.material=material
        m.position.copy(point(u,mode))
        m.scale.setScalar(3.5-i*.2)
      }
    })
    render()
  }
  function zoom(by){
    camera.zoom=T.MathUtils.clamp(camera.zoom*by,controls.minZoom,controls.maxZoom)
    camera.updateProjectionMatrix()
    render()
  }
  function keys(event){
    const d={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]}[event.key]
    if(d){
      controls.rotateLeft(d[0]);controls.rotateUp(d[1]);controls.update()
    }else if(event.key==='+'||event.key==='=')zoom(1.18)
    else if(event.key==='-')zoom(1/1.18)
    else if(event.key==='Home')controls.reset()
    else return
    event.preventDefault()
  }
  controls.addEventListener('change',render)
  canvas.addEventListener('keydown',keys)
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  return {draw,resize,zoom,reset:()=>controls.reset(),dispose(){
    observer.disconnect()
    canvas.removeEventListener('keydown',keys)
    controls.removeEventListener('change',render)
    controls.dispose()
    const resources=new Set()
    scene.traverse(m=>{
      if(m.geometry)resources.add(m.geometry)
      if(m.material)resources.add(m.material)
      if(m.isInstancedMesh)resources.add(m)
    })
    resources.forEach(r=>r.dispose())
    renderer.dispose()
  }}
}
