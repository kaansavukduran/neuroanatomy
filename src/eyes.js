import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Original schematic for brain.glb. +X posterior, +Y superior, +Z patient's left.
// Distances are for display. Neither a tractography result nor a biometric model.
const pi = Math.PI, tau = 2*pi, sin = Math.sin, cos = Math.cos
const centre = [-73,-48,32], limbus = .53, radius = 12
const point = (x,y,z) => new T.Vector3(x,y,z)
const span = (n,fn) => Array.from({length:n+1}, (_,i)=>fn(i/n))
const arc = (r,a,b=pi,steps=48) => span(steps,t=>[-r*cos(a+(b-a)*t),r*sin(a+(b-a)*t)])
const globe = (r=radius) => arc(r,limbus)
const anchors = {
  eye:centre, cornea:[-85.5,-46,32], iris:[-83,-44,31], lens:[-80.5,-48,32],
  retina:[-69,-44,23], disc:[-63,-47.55,29], optic:[-53,-47,26],
  chiasm:[-17,-19,0], tract:[-6,-13,14], lgn:[10,-7.8,20], radiation:[39,4,35]
}

// Profiles revolved around the visual axis. The cut model retains the nasal half.
// End strips expose each shell's actual thickness at the section plane.
function revolve(profile,half=false,steps=half?48:64) {
  const p=[],normal=[],uv=[],index=[]
  const stride=steps+1
  for(const [i,[x,r]] of profile.entries()) {
    const prev=profile[Math.max(0,i-1)], next=profile[Math.min(profile.length-1,i+1)]
    const dx=next[0]-prev[0], dr=next[1]-prev[1], length=Math.hypot(dx,dr)
    for(let j=0;j<=steps;j++) {
      const phi=half?pi*(1+j/steps):tau*j/steps, c=cos(phi), s=sin(phi)
      p.push(x,r*c,r*s)
      normal.push(-dr/length,dx*c/length,dx*s/length)
      uv.push(j/steps,i/(profile.length-1))
      const a=i*stride+j
      if(i<profile.length-1 && j<steps) {
        if(r>1e-6) index.push(a,a+1,a+stride)
        if(next[1]>1e-6) index.push(a+1,a+stride+1,a+stride)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index)
  return g
}
function edge(a,b) {
  const p=[],index=[]
  for(const side of [-1,1]) {
    for(let i=0;i<a.length;i++) {
      const j=p.length/3
      p.push(a[i][0],a[i][1]*side,0,b[i][0],b[i][1]*side,0)
      if(i<a.length-1)index.push(j,j+1,j+2,j+1,j+3,j+2)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}
function line(points,r,steps=36,sides=12) {
  const curve=new T.CatmullRomCurve3(points.map(p=>point(...p)))
  return new T.TubeGeometry(curve,steps,r,sides,false)
}
function oval(x,y,z,a,b,c) {
  return new T.SphereGeometry(1,32,20).scale(a,b,c).translate(x,y,z)
}

// Locally drawn textures. The same seed is used on every device and offline.
function paint(w,h,draw) {
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  const ctx=canvas.getContext('2d')
  let seed=7721
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  ctx.lineCap='round'
  draw(ctx,random)
  const t=new T.CanvasTexture(canvas)
  t.colorSpace=T.SRGBColorSpace
  t.flipY=false
  t.wrapS=T.RepeatWrapping
  t.anisotropy=4
  return t
}
function gradient(ctx,stops,height) {
  const grad=ctx.createLinearGradient(0,0,0,height)
  for(const [t,tint] of stops) grad.addColorStop(t,tint)
  ctx.fillStyle=grad
  ctx.fillRect(0,0,ctx.canvas.width,height)
}
function irisTexture() {
  return paint(1024,192,(ctx,rnd)=>{
    gradient(ctx,[[0,'#111921'],[.08,'#172936'],[.21,'#9b8464'],[.32,'#357284'],
      [.6,'#4994ae'],[.8,'#2c6b82'],[.94,'#102639'],[1,'#101e28']],192)
    for(let i=0;i<2200;i++) {
      const x=rnd()*1024, y=rnd()*126+10
      ctx.strokeStyle=i%2?'rgba(202,237,227,.26)':'rgba(11,25,42,.32)'
      ctx.lineWidth=.3+rnd()*2
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.quadraticCurveTo(x+10*rnd()-5,y+25,x+5*rnd()-2.5,Math.min(177,y+rnd()*100))
      ctx.stroke()
    }
  })
}
function reflection() {
  // Soft highlights on the rotating corneal cap preserve the colour underneath.
  return paint(512,128,ctx=>{
    gradient(ctx,[[0,'#ffffff09'],[.8,'#bce6ff18'],[1,'#c8e9ff50']],128)
    for(const [x,y,w,h] of [[70,67,22,17],[44,82,7,7]]) {
      ctx.save()
      ctx.translate(x,y)
      ctx.scale(w,h)
      const g=ctx.createRadialGradient(0,0,0,0,0,1)
      g.addColorStop(0,'#ffffff')
      g.addColorStop(.46,'#ffffffee')
      g.addColorStop(1,'#ffffff00')
      ctx.fillStyle=g
      ctx.fillRect(-1,-1,2,2)
      ctx.restore()
    }
  })
}
function scleraTexture() {
  return paint(1024,512,(ctx,rnd)=>{
    gradient(ctx,[[0,'#b2a5a1'],[.055,'#dedad7'],[.29,'#e0e2df'],
      [.61,'#ded7ce'],[.86,'#c49d8f'],[1,'#87564d']],512)
    for(let i=0;i<55;i++) {
      let x=rnd()*1024, y=330+rnd()*175
      ctx.strokeStyle='rgba(176,72,62,.38)'
      ctx.lineWidth=rnd()*1.25+.8
      ctx.beginPath()
      ctx.moveTo(x,y)
      while(y>35 && rnd()<.92) {
        const dx=rnd()*34-17, dy=12+rnd()*25
        ctx.quadraticCurveTo(x+dx,y-dy*.4,x+=dx,y-=dy)
        ctx.lineWidth*=.96
      }
      ctx.stroke()
    }
  })
}
function nerveTexture() {
  return paint(32,128,(ctx,rnd)=>{
    for(let i=0;i<128;i++) {
      ctx.fillStyle='hsl(42,9%,'+(80+20*rnd())+'%)'
      ctx.fillRect(0,i,32,1)
    }
  })
}

export function createEyes() {
  const root=new T.Group(), entries=[]
  root.name='Visual system'
  const tracks={1:{incoming:[],outgoing:[]},[-1]:{incoming:[],outgoing:[]}}
  let mode
  const iris=irisTexture(), white=scleraTexture(), striae=nerveTexture(), shine=reflection()
  const two={side:T.DoubleSide}
  function add(modes,key,geometry,color,options={},at) {
    const material=new T.MeshStandardMaterial({color,roughness:.56,...options})
    const m=new T.Mesh(geometry,material)
    if(at)m.position.set(...at)
    m.name='visual_'+key
    m.userData.key=key
    entries.push({m,modes,key,base:material.color.clone(),material})
    root.add(m)
    return m
  }
  const rw=radius*sin(limbus), lx=-radius*cos(limbus), angle=Math.asin(rw/7.8)
  const cap=arc(7.8,0,angle,18).map(([x,r])=>[x+lx+7.8*cos(angle),r])
  const irisDisc=span(12,t=>[-10-.195*sin(pi*t)-.355*t**7,2.35+t*(rw-2.35)])
  const full=revolve(globe()), irisFull=revolve(irisDisc), dome=revolve(cap)
  const glass={transparent:true,opacity:.15,roughness:.17,depthWrite:false}
  const yellow='#ffdb84', nerve={map:striae,roughness:.53}
  for(const side of [1,-1]) {
    const at=[centre[0],centre[1],centre[2]*side]
    const both=(geometry,color,opts)=>add('whole path','eye',geometry,color,opts,at)
    both(full,0xffffff,{map:white,roughness:.36})
    both(irisFull,0xffffff,{map:iris,roughness:.38})
    both(oval(-9.45,0,0,.32,3,3),'#080d18',{roughness:.91})
    both(dome,0xffffff,{...glass,map:shine,opacity:1,emissive:0x444444})
    const orient=path=>path.map(([x,y,z])=>[x,y,z*side])
    const nerveCentres=[[-62.9,-47.55,29],[-57,-47.7,27.55],[-48,-46,24],[-39,-39.9,17.7],[-30,-32.7,10.1],[-22,-24,4.8],[-17,-19,0]]
    const tract=[[-17,-19,0],[-12,-16.8,7.2],[-5,-12.9,15.5],[2,-10.7,19],[10,-7.8,20]]
    add('whole','optic',line(orient(nerveCentres),2.36,42,24),yellow,nerve)
    add('whole','tract',line(orient(tract),1.85),yellow,nerve)
    add('whole path','lgn',oval(10,-7.8,20*side,4.3,2.7,3.1),'#ffad68').userData.destination=side
    if(side===1) {
      const end=nerveCentres[2]
      add('cut','optic',line(nerveCentres.slice(0,3),2.36,28,32),yellow,nerve)
      add('cut','optic',oval(...end,.76,2.29,2.29),'#dca660')
    }
    // Two bundles per eye. Nasal retinal fibres alone cross, temporal stay ipsilateral.
    const bundle=sign=>sign>0?'#55cfe1':'#ffd168'
    for(const nasal of [false,true]) {
      const f=nasal?-1:1, tint=bundle(side*f)
      const pre=nerveCentres.slice(0,-1).map(([x,y,z])=>[x,y,z+1.15*f])
      const post=tract.slice(1).map(([x,y,z])=>[x,y,z+.96*f])
      const cross=nasal?[[-17,-19.4+side*1.6,0]]:[[-17,-20.45,6],[-14.7,-18.45,6.6]]
      const dest=post[0].map((n,j)=>j===2?n*f:n)
      add('path','optic',line(orient(pre),1.24,36,14),tint).userData.destination=side*f
      // Round the joints where the separately selectable bundles meet.
      const join=[pre.at(-1),...cross,dest]
      const junctions=orient([join[0],dest]).map(p=>oval(...p,1.19,1.19,1.19))
      add('path','chiasm',mergeGeometries([line(orient(join),1.22,24,14),...junctions]),tint).userData.destination=side*f
      add('path','tract',line(orient(post),1.04,32,14),bundle(side)).userData.destination=side
      // Pre-chiasmatic fibres from both eyes end in different layers of one LGN.
      const incoming=orient([...pre,...cross,...post.map(([x,y,z])=>[x,y,z*f])])
      tracks[side*f].incoming.push(new T.CatmullRomCurve3(incoming.map(p=>point(...p))))
    }
    // Schematic dorsal fan and ventral Meyer's loop. Ends at pericalcarine cortex.
    const ends=side>0?[[64.3,5.8,10.3],[66,2.8,12.8],[73.4,.1,11.2],[73.2,-3.6,12.7],[76.8,-9.3,13]]
      :[[63.3,5,11.5],[66.4,2,13.2],[72.6,-.1,12.9],[72.6,-3.6,10.1],[76.9,-8.2,15.1]]
    const rays=ends.map((end,i)=>{
      const dorsal=i<3
      const way=dorsal?[[20,4-i*5,28+i*3],[37,12-i*5,29+i*3],[53,10-i*4,25+i*3]]
        :[[3,-9-i,26],[16-i*6,-10-i*2,29],[11-i*6,-13-i*2,33],[15-i*6,-14-i*2,37],[4,-13-i*2,38+i],[33,-2-i*3,29+i*3.8],[56,4-i*4.5,16+i*4.2]]
      const tube=line(orient([[10,-7.8,20],...way,end]),.77,84,10)
      tracks[side].outgoing.push(tube.parameters.path)
      return tube
    })
    add('path','radiation',mergeGeometries(rays),bundle(side)).userData.destination=side
    const targets=orient(ends).map(p=>oval(...p,1.62,1.62,1.62))
    add('path','radiation',mergeGeometries(targets),'#bd95fa').userData.destination=side
  }
  add('whole','chiasm',oval(-17,-19,0,5.6,3.6,6.65),yellow)

  const cut=(k,g,c,opts={})=>add('cut',k,g,c,{...two,...opts},centre)
  const retina=arc(10.61,1.13), pigment=arc(10.95,1.13)
  // Shared cross-section corners keep the anterior/posterior rim watertight.
  const rim=r=>arc(r,limbus,1.13,20).slice(0,-1).concat(arc(r,1.13))
  cut('eye',revolve(rim(radius),true),0xffffff,{map:white})
  cut('eye',edge(rim(radius),rim(11.28)),'#ede6d8')
  cut('eye',edge(arc(11.28,1.13),pigment),'#893d38')
  cut('eye',revolve(pigment,true),'#722e31')
  cut('retina',edge(pigment,retina),'#ffce66')
  const fundus=paint(4,256,ctx=>gradient(ctx,[[0,'#9d462e'],[.2,'#d6743d'],
    [.58,'#ec9b55'],[.88,'#dd7035'],[1,'#c85932']],256))
  cut('retina',revolve(retina,true),0xffffff,{map:fundus,roughness:.75})
  const innerCap=cap.map(([x,r],i)=>i===cap.length-1?rim(11.28)[0]:[x+.54,r*.956])
  cut('cornea',revolve(cap,true),'#86c6e5',{...glass,opacity:.37})
  cut('cornea',edge(cap,innerCap),'#b6e6f9',{roughness:.32})
  cut('iris',revolve(irisDisc,true),0xffffff,{map:iris})
  const irisBack=irisDisc.map(([x,r],i)=>[x+.26+.2*i/12,r])
  cut('iris',revolve(irisBack,true),'#245770')
  cut('iris',edge(irisDisc,irisBack),'#60c7d6')
  const muscle=new T.CatmullRomCurve3([innerCap.at(-1),[-9.54,rw],[-8.3,5.77],[-7.5,6.1],[-6.7,7.6],
    [-5.8,8.72],retina[0]].map(([x,r])=>point(x,r,0)))
  const ciliary=span(20,t=>muscle.getPoint(t).toArray().slice(0,2))
  cut('eye',revolve(ciliary,true),'#94413a')
  cut('eye',edge(ciliary,arc(11.28,limbus,1.13,20)),'#b2554c')
  const folds=[], fibres=[]
  for(let i=0;i<32;i++) {
    const phi=pi+(i+.5)*pi/32
    const spoke=(x,r)=>[x,r*cos(phi),r*sin(phi)]
    folds.push(line([spoke(-9.4,6.14),spoke(-8.4,5.72),spoke(-7.45,5.97),spoke(-6.8,7.38)],.19,8,7))
    for(const off of [-.6,.6])
      fibres.push(line([spoke(-8.16,5.68),spoke(-7.72+off,4.24)],.043,1,5))
  }
  cut('eye',mergeGeometries(folds),'#bc6a51')
  cut('eye',mergeGeometries(fibres),'#f1d59b')
  const lens=span(32,t=>[-7.72-2.1*cos(t*pi)+.24*cos(t*pi)**2,4.45*sin(t*pi)])
  const nucleus=paint(4,128,ctx=>gradient(ctx,[[0,'#8cc9e8'],[.31,'#72bfdf'],[.46,'#a5e3f2'],
    [.56,'#9fdbf3'],[.89,'#5797ba'],[1,'#548ca8']],128))
  cut('lens',revolve(lens,false,64),0xffffff,{map:nucleus,roughness:.29})
  const surface=(y,z,r=10.56)=>{
    const a=Math.hypot(y,z), k=sin(a)*r/a
    return [r*cos(a),k*y,-k*z]
  }
  const disc=oval(0,0,0,.29,1.07,.96).rotateY(.287).translate(...surface(.04,.285,10.47))
  cut('disc',disc,'#ffe5a5')
  for(const branch of [-1,1]) {
    const lines=[]
    for(const sign of [1,-1]) {
      const path=(pairs,w)=>{
        // Map angular coordinates onto the inside surface of the nasal hemiretina.
        const curve=new T.CatmullRomCurve3(pairs.map(([y,z])=>point(.039+y*sign,z+branch*.023,0)))
        lines.push(line(span(26,t=>{
          const p=curve.getPoint(t)
          return surface(p.x,p.y,10.6-w*.8)
        }),w,28,5))
      }
      path([[.01,.286],[.17,.355],[.42,.326],[.68,.212],[.78,.03]],.057)
      path([[.42,.326],[.625,.425],[.875,.39],[1.09,.15],[1.13,.03]],.036)
      path([[.625,.425],[.786,.594],[1.03,.688],[1.34,.675],[1.58,.53],[1.77,.34]],.032)
      path([[.01,.286],[.13,.414],[.235,.639],[.431,.864],[.47,1.21],[.66,1.52],[.72,1.79]],.056)
      path([[.431,.864],[.76,.97],[.864,1.073],[.976,1.32],[1.128,1.49]],.035)
      path([[.13,.414],[.04,.75],[.118,.978],[.18,1.3],[.132,1.53],[.24,1.86]],.03)
    }
    cut('retina',mergeGeometries(lines),branch>0?'#9a3032':'#6b3f52')
  }

  function setMode(next) {
    if(mode===next)return
    mode=next
    for(const {m,modes,key} of entries) {
      m.visible=modes.includes(mode)
      m.userData.key=mode==='whole'?'eye':key
    }
  }
  const gray=new T.Color('#62687a'), ivory=new T.Color('#e6bcad')
  function setHighlight(selected,hover,mono=false,destination=0) {
    for(const {m,base,material} of entries) {
      if(!m.visible)continue
      const k=m.userData.key, active=k===selected, over=k===hover
      const c=material.color.copy(base)
      if(mode==='path'&&destination&&m.userData.destination){
        const match=m.userData.destination===destination
        if(!match)c.lerp(gray,.88).multiplyScalar(.42)
        material.emissive.copy(c).multiplyScalar(match?.28:0)
        continue
      }
      if(mono&&!active)c.lerp(ivory,.56)
      if(selected&&!active&&!over)c.lerp(gray,.34).multiplyScalar(.79)
      if(active||over)c.multiplyScalar(1.12)
      material.emissive.copy(c).multiplyScalar(material.map===shine ? .12 : over ? .15 : active ? .08 : 0)
    }
  }
  setMode('whole')
  return {root,anchors,setMode,setHighlight,tracks}
}
