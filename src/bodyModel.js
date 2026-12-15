import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Original teaching geometry. Centimetres, anatomical left +X, anterior +Z.
// Curves indicate the pathways of peripheral nerves. They are not tractography.
const cranial='#64dcf6', peripheral='#ffb760', autonomic='#56e1b8', spinal='#ffdb9c'
const vec=([x,y,z],sign=1)=>new T.Vector3(sign*x,y,z)
const spline=pts=>new T.CatmullRomCurve3(pts,false,'centripetal')
function skin(data){
 const [n,f]=new Uint32Array(data,0,2)
 if(8+6*(n+f)!==data.byteLength)throw Error('Vücut yüzeyi okunamadı')
 const geo=new T.BufferGeometry()
 const points=Float32Array.from(new Int16Array(data,8,3*n),v=>v/100)
 geo.setAttribute('position',new T.BufferAttribute(points,3))
 geo.setIndex(new T.BufferAttribute(new Uint16Array(data,8+6*n,3*f),1))
 geo.computeVertexNormals()
 // View-dependent rim highlights keep the outline clear at different angles.
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec3 N;
    void main(){
      N=normalMatrix*normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,
  fragmentShader:`varying vec3 N;
    void main(){
      vec3 n=normalize(N);
      float fresnel=1.-abs(n.z);
      float rim=pow(fresnel,2.3);
      float fill=max(0.,dot(n,normalize(vec3(-0.55,0.9,0.48))));
      vec3 col=mix(vec3(.118,.218,.38),vec3(.55,.81,1.),rim);
      gl_FragColor=vec4(col,.12+.075*fill+.64*rim);
      #include <colorspace_fragment>
    }`
 })
 const m=new T.Mesh(geo,material)
 m.renderOrder=9
 m.name='body-outline'
 return m
}

export function createBody(brainTemplate,skinData){
 const root=new T.Group(), groups=new Map(), targets=[]
 const chunks=new Map()
 const sideName=s=>s===1?'left':'right'
 const disc=new T.SphereGeometry(1,16,11)
 const lite=new T.SphereGeometry(1,8,6)
 function target(id,color){
  const item={id,color,meshes:[],anchor:null,curve:null,branches:[]}
  groups.set(id,item)
  targets.push(item)
  return item
 }
 for(let i=1;i<=12;i++)target('cn'+i,cranial)
 for(const id of ['cervical','phrenic','axillary','musculocutaneous','radial','median','ulnar','intercostal','femoral','obturator','sciatic','tibial','fibular','pudendal'])target(id,peripheral)
 for(const id of ['heart','lungs','stomach','intestine','bladder'])target(id,autonomic)
 target('cord',spinal)
 function part(id,geo,kind='nerve',color='#b5d6ef',alpha=1){
   const key=[id,kind,color,alpha].join('/')
   if(!chunks.has(key))chunks.set(key,{id,kind,color,alpha,geos:[]})
   chunks.get(key).geos.push(geo)
 }
 function egg(id,center,size,color,alpha=1,angle=0,sign=1){
   const v=vec(center,sign)
   const geo=(size[0]>.38?disc:lite).clone().scale(...size)
   if(angle)geo.rotateZ(angle*sign)
   geo.translate(...v.toArray())
   part(id,geo,alpha===1?'detail':'organ',color,alpha)
 }
 function tube(id,coords,r=.23,s=1,main=false,opt=null){
   const values=coords.map(p=>vec(p,s))
   const curve=spline(values)
   const segments=Math.max(5,(coords.length-1)*(r<.16?3:5))
   const geo=new T.TubeGeometry(curve,segments,r,r>.25?8:6,false)
   if(opt)part(id,geo,...opt)
   else part(id,geo)
   const obj=groups.get(id)
   if(main&&obj){
    if(!obj.curve||s===1){obj.curve=curve;obj.anchor=values.at(-1).clone()}
    obj.branches.push({curve,side:sideName(s),segments})
   }
   return curve
 }
 const signCurve=(id,coords,r,s=1)=>tube(id,coords,r,s,true)
 const mirror=(id,coords,r,s)=>tube(id,coords,r,s)
 if(skinData)root.add(skin(skinData))
 // FreeSurfer data in this atlas: +X posterior, +Y superior and +Z left.
 if(brainTemplate){
   const b=brainTemplate.clone()
   b.rotation.y=Math.PI/2
   b.scale.setScalar(.1)
   b.position.set(0,166.45,-.87)
   b.name='brain'
   b.traverse(m=>{
    if(!m.isMesh)return
    m.geometry=m.geometry.clone()
    const code=m.name.split('_')[0]
    m.material=new T.MeshStandardMaterial({color:({frontal:'#f78d60',temporal:'#52cbb6',parietal:'#62baed',occipital:'#bf99f5',brainstem:'#ffcd7e',cerebellum:'#ffcc82'})[code]||'#f3af83',roughness:.76})
    m.userData.bodyAnatomy=code
   })
   root.add(b)
 }
 // Spinal cord, conus and paired spinal nerve roots. Lumbar and sacral roots
 // travel inferiorly within the canal before leaving it (cauda equina).
 const levels=[[159,-2.8],[152,-2.75],[143,-4.1],[134,-6.05],[125,-6.8],[113,-5.2],[104,-3.9],[96,-4.6],[85,-5.51]]
 function mid(y){
  let i=0
  while(i<levels.length-2&&y<levels[i+1][0])i++
  const [a,b]=levels[i], [c,d]=levels[i+1]
  return b+(y-a)*(d-b)/(c-a)
 }
 const cordPath=levels.slice(0,7).map(([y,z])=>[0,y,z])
 signCurve('cord',cordPath,.75)
 tube('cord',[[0,106,-4.2],[0,104,-3.9],[0,102.7,-3.94]],.39)
 const exits=[157,154.5,152,149.5,147,144.5,142,139.5,137,134.3,131.6,128.9,126.2,123.5,120.8,118.1,115.4,112.7,110,107.3,104.4,101.1,97.8,94.5,91.2,89.3,87.8,86.5,85.5,84.75,84.1]
 const rootAt=i=>[1.87,exits[i],mid(exits[i])]
 const sacral=[3.5,88.1,-3.2]
 // Sympathetic trunks with segmental ganglia. Adjacent organ pathways
 // illustrate selected autonomic branches only.
 for(const s of [-1,1]){
  const line=(id,p,r)=>mirror(id,p,r,s)
  const nerve=(id,p,r)=>signCurve(id,p,r,s)
  const dot=(id,v,r=.31)=>egg(id,v,[r,r*1.18,r],groups.get(id)?.color||spinal,1,0,s)
  for(const [i,y] of exits.entries()){
    const offset=Math.min(1.04,Math.max(0,(i-16)*.074))
    const from=Math.max(104.5+Math.max(0,30-i)*.61,y+(i<9 ? .47 : 2.25))
    const spine=[.39,from,mid(from)]
    const cordSide=[.98-offset*.64,y+.65,mid(y)-offset*.14]
    const anchor=rootAt(i)
    line('cord',[spine,cordSide,anchor],i>19 ? .122 : .174)
    dot('cord',anchor,i>23 ? .2 : .29)
    const depth = Math.min(2.36, (y-84)*.42)
    line('cord',[anchor,[2.31,y+.05,mid(y)-depth*.5],[3.29,y-.24,mid(y)-depth]],.104)
  }
  const chain=exits.slice(1,27).map(y=>[2.16,y,mid(y)+2.18])
  line('sympath',[...chain,[1.27,85.4,-4.36],[0,84.03,-4.6]],.19)
  for(let j=7;j<20;j++){
    egg('sympath',chain[j],[.28,.52,.25],autonomic,1,0,s)
    line('sympath',[chain[j],rootAt(j+1)],.135)
  }
  for(const j of [1,5,7])egg('sympath',chain[j],[.37,.72,.38],autonomic,1,-.21,s)
  // Cervical plexus, accessory and phrenic branches.
  const neck=[4.05,149.5,-1.45]
  for(const j of [1,2,3,4])line('cervical',[rootAt(j),[3.1,exits[j]-.18,mid(exits[j])+.65],neck],.188)
  nerve('cervical',[neck,[4.75,152,-.41],[5.32,154.2,.39],[6.23,157.3,.48]],.216)
  for(const end of [[4.8,155,-5.5],[1.8,149,3.4],[7.7,144.4,4.1],[11.75,141,4.59],[16.26,140,3.74]]){
    line('cervical',[neck,[5.14,148.85,-.81],end],.137)
  }
  const phr=[3.91,146.89,.01]
  for(const j of [2,3,4])line('phrenic',[rootAt(j),[3.39,exits[j]-.27,-1.2],phr],.137)
  nerve('phrenic',[phr,[4.1,143,1.85],[3.35,137,2.8],[4.65,132,3.93],[5.48,126,4.69],[6.6,120,3.36],[6.1,116.4,2.86]],.239)
  for(const z of [-2.36,2,5.54])line('phrenic',[[6.1,116.4,2.86],[8.55,116.7,z],[10.61,114.25,z]],.153)
  // Brachial plexus with upper, middle and lower trunks.
  const plexus=[16.46,135,1.18]
  for(let j=4;j<=8;j++){
   const shift=(j-6)*.79
   line('plexus',[rootAt(j),[5.31,exits[j]-.66,mid(exits[j])+1.58],[8.75,141.8-shift,.77+shift],[12.17,139.8-shift,1.8],[14.87,137.06-shift,.84],plexus],.262)
  }
  nerve('axillary',[plexus,[18.84,134.92,-2.11],[21.84,135.69,-4.8],[25.42,137.43,-3.02],[25.1,139,.3]],.302)
  for(const v of [[22.45,141.52,-3.61],[25.74,133,-.3],[24.2,135.59,2.44]])line('axillary',[[25.42,137.43,-3.02],v],.171)
  nerve('musculocutaneous',[plexus,[19.76,131.2,2.8],[22.84,127.46,3.9],[26.51,120.4,3.52],[30.98,113.56,2.39],[34.08,106.83,2.86],[38.9,95,3.46]],.251)
  for(const v of [[23.28,131.3,3.73],[25.71,126.32,4.15],[28.9,121.31,3.11]])line('musculocutaneous',[[22.84,127.46,3.9],[24.43,124.45,3.96],v],.14)
  const wrist=[40.5,90.3,1.92]
  nerve('radial',[plexus,[20.34,131.72,-3.2],[24.42,127,-5.86],[28.71,121,-4.61],[31.61,115.4,-1.18],[33.4,111,.61],[36.12,104,.35],wrist,[44.47,84.23,2.88],[47.6,81.85,3.58]],.272)
  for(const v of [[35.37,106,-3.47],[36.42,99.2,-1.46],[39,93,-.71]])line('radial',[[33.4,111,.61],[33.6,107,-2.02],v],.18)
  for(const v of [[44.66,80.43,1.95],[42.81,79.4,2.19],[40.14,80.42,2.24]])line('radial',[wrist,[41.64,85.91,1.52],v],.144)
  const palm=[40.26,85.65,3.84]
  nerve('median',[plexus,[19.04,130.1,.7],[21.79,124.36,1.32],[25.34,117.1,1.74],[28.5,112.37,2.03],[33.71,104.61,2.81],[38.94,90.33,3.32],palm,[43.98,81.56,3.84],[47.43,74.99,4.18]],.293)
  for(const v of [[34.52,104.34,3.65],[33.68,101.65,1.45],[36.23,96.5,3.06]])line('median',[[28.5,112.37,2.03],[31.4,107.92,2.67],v],.145)
  for(const v of [[44.22,73.49,4.24],[40.87,74.38,4.2]])line('median',[palm,[(v[0]+40.26)/2,81.97,4.06],v],.167)
  line('median',[palm,[44.54,84.2,3.64],[47.95,81.76,4.13]],.167)
  const uHand=[38.37,85.29,3.26]
  nerve('ulnar',[plexus,[18.89,128.35,-1.43],[22.36,121.37,-1.94],[26.67,113.23,-3.2],[28.95,108.83,-1.78],[33.46,100.05,1.46],[37.38,89.95,3.25],uHand,[38.42,81.87,3.56],[37.65,76.82,4.24]],.275)
  line('ulnar',[uHand,[39.89,81.75,3.81],[40.27,75,4.18]],.17)
  line('ulnar',[uHand,[40.83,83.07,3.6],[43.69,84.19,3.68]],.15)
  // Thoracic ventral rami encircle the thorax; lower ones continue
  // across the abdominal wall. T12 is subcostal.
  for(let j=0;j<12;j++){
   const y=exits[8+j], w=[14.91,15.12,15.37,14.89,14.17,13.66,13.05,12.76,12.44,11.91,11.75,12.31][j]
   const a=j/11
   const p=[rootAt(j+8),[6,y+.6,mid(y)-2.75],[w*.78,y-1.03,-6.19],[w,y-2.4,-.93],[w*.82,y-4.7,4.32],[w*.5,y-5.22-2*a,7.03],[2.61,y-4.82-2.75*a,8.33]]
   if(j===5)nerve('intercostal',p,.236)
   else line('intercostal',p,.194)
   line('intercostal',[p[3],[w*.965,y-4.16,-1.58],[w*.95,y-5.26,-2.74]],.096)
  }
  const lumbar=[5.2,96.3,-1.27]
  for(const j of [21,22,23]){
   line('plexus',[rootAt(j),[3.3,exits[j]-.3,-1.95],lumbar],.234)
  }
  for(const j of [23,24,25,26,27,28]){
    line('plexus',[rootAt(j),[2.6,exits[j],-4.17],sacral],.214)
  }
  // Lumbar plexus, medial thigh and the saphenous branch below the knee.
  nerve('femoral',[lumbar,[6.92,92.22,2.18],[8.19,88,5.6],[9.91,82,7.32],[11.87,74,7.96],[10.69,65,7.41],[9.96,54.5,5.84]],.364)
  for(const v of [[15.22,78.24,4.35],[14.82,65.28,4.26],[7.31,63.37,6.66],[5.76,55.07,3.77]]){
    line('femoral',[[9.91,82,7.32],[10.14,79,7.56],v],.17)
  }
  line('femoral',[[9.91,82,7.32],[6.05,71.35,5.89],[5.62,58,3.69],[5.61,48.63,2.38],[6.92,35,2.01],[9.31,19,.97],[9.91,8.18,.95],[10.21,5.16,3.72],[9.41,3.93,8.58]],.184)
  nerve('obturator',[lumbar,[4.65,92,1.84],[3.68,87.94,2.93],[4.45,82.66,3.36],[2.92,74.33,2.23],[3.6,67.78,2.81]],.279)
  for(const end of [[6.23,72.78,.82],[3.19,78.86,-1.95],[6.08,75.85,4.78]])line('obturator',[[4.45,82.66,3.36],end],.164)
  const division=[10.64,53.2,-3.72]
  nerve('sciatic',[sacral,[7.08,86.5,-6.48],[10.64,83.19,-7.3],[10.82,76.83,-6.35],[10.24,66.13,-4.52],division],.533)
  for(const end of [[13.28,69.66,-4.38],[7.17,65.29,-4.13],[12.33,59.35,-2.63],[6,73.4,-4.37]]){
   line('sciatic',[[10.82,76.83,-6.35],[10.55,73.02,-5.63],end],.213)
  }
  const medialFoot=[11.45,2.45,3.16]
  nerve('tibial',[division,[10.22,48,-3.24],[10.32,41.1,-4.06],[10.19,30.27,-4.56],[10.31,17.35,-3.66],[9.54,7.48,-1.56],medialFoot,[10.12,1.93,10.78],[10.63,1.12,18]],.332)
  for(const v of [[7.59,36.19,-5.48],[13.84,34.45,-5.85],[12.25,26.43,-5.01],[8.83,25.63,-4.84]])line('tibial',[[10.22,48,-3.24],[10.38,42.18,-4.27],v],.184)
  for(let n=0;n<4;n++)line('tibial',[medialFoot,[12.82+n*.75,1.54,11.7],[12.83+n*1.64,1.31,17.78-.78*n]],.149)
  const fork=[14.44,43.14,.64],ankle=[13.23,8.24,1.36]
  nerve('fibular',[division,[13,49.53,-2.82],[14.57,46.64,-1.85],fork,[13.84,35.48,2.32],[13.47,24.13,2.14],ankle,[13.5,5.97,4.21],[13.95,4.27,9.81],[12.63,1.9,17.22]],.288)
  line('fibular',[fork,[15.4,36.82,.82],[15.45,29.36,.19],[14.34,17.14,1.07],ankle],.186)
  for(let i=0;i<3;i++)line('fibular',[ankle,[13.52+i*.47,5.73,4.27],[14.11+i*.81,3.97,11.68],[14.85+i*1.6,2.04,16.51-.71*i]],.166)
  const pelvis=[3.33,84,-4.46]
  for(const i of [26,27,28])line('pudendal',[rootAt(i),pelvis],.17)
  nerve('pudendal',[pelvis,[4.73,83.43,-5.84],[4.51,82.03,-4.16],[3.1,82.04,.9],[1.55,82.19,3.15]],.225)
  line('pudendal',[[4.51,82.03,-4.16],[2.32,82.68,-3.82],[1.21,83.07,-3.11]],.15)
  // Ocular globe. Iris and pupil on the anterior surface.
  const globe=[3.15,162.33,7.14]
  egg('cn2',globe,[1.22,1.22,1.22],'#fff5e8',1,0,s)
  egg('cn2',[3.15,162.33,8.26],[.66,.66,.23],'#38a7c7',1,0,s)
  egg('cn2',[3.15,162.33,8.42],[.33,.33,.135],'#132739',1,0,s)
  egg('cn2',[3.01,162.57,8.57],[.11,.11,.061],'#ffffff',1,0,s)
  // Origin landmarks at the base of the forebrain, midbrain, pons and medulla.
  nerve('cn1',[[1.16,163.63,3.05],[1.36,163.31,5.85],[1.03,162.91,6.53],[.87,161.14,6.99],[.89,159.5,7.45]],.167)
  for(let i=0;i<3;i++)line('cn1',[[1.03,162.91,6.53],[.68,161.62,6.69-i*.42],[.58,160.01,7.61-i*.73]],.09)
  nerve('cn2',[[0,163.18,1.81],[1.02,163.08,2.31],[2.1,162.45,4.68],[3.15,162.33,6.27]],.246)
  line('cn2',[[0,163.18,1.81],[1.29,163.49,.54],[2.17,164.06,-1.4]],.178)
  nerve('cn3',[[.33,163.68,-.71],[1.55,163.51,.62],[2.12,163.31,3.68],[2.71,163.53,5.47],[3.44,163.79,7.32]],.143)
  line('cn3',[[2.12,163.31,3.68],[1.93,162.57,5.96],[2.07,161.83,7.16]],.113)
  nerve('cn4',[[.22,163.09,-3.23],[1.73,163.21,-2],[2.33,163.69,.65],[2.57,163.82,4.31],[2.06,163.46,6.27]],.126)
  const ganglion=[3.4,161.29,1.69]
  nerve('cn5',[[1.17,161.83,-1.37],ganglion,[4.82,160.88,4.29],[4.69,159.7,6.56],[3.97,159.29,7.38]],.202)
  line('cn5',[ganglion,[4.17,162.72,5.03],[4.45,164.22,7.23],[3.81,167.2,7.01]],.151)
  line('cn5',[ganglion,[5.27,159.38,2.31],[5.16,156.6,3.66],[3.39,154.17,5.26],[2.03,153.71,7.18]],.162)
  nerve('cn6',[[.38,160.69,-1.25],[1.25,161.88,.86],[2.94,162.32,3.92],[4.13,162.45,5.63],[4.35,162.32,7.14]],.137)
  const facial=[6.27,159,1.21]
  nerve('cn7',[[1.22,160.26,-2.11],[4.64,160.91,-1.32],[5.6,159.65,-.46],facial,[5.62,158.69,5.13],[2.21,155.48,7.95]],.186)
  for(const end of [[5.7,164.38,4.85],[5.27,162.63,5.93],[4.49,158.66,6.89],[3.71,154.26,5.68],[4.2,152,3.62]])line('cn7',[facial,[6.3,159.38,2.67],end],.146)
  nerve('cn8',[[1.37,160.48,-2.31],[3.97,160.85,-1.75],[5.98,160.96,-.69]],.197)
  for(const a of [0,1.57]){
   const loop=[]
   for(let j=0;j<11;j++){
    const ang=j*Math.PI*.2
    loop.push([5.89+.48*Math.cos(ang)*Math.cos(a),161.46+.55*Math.sin(ang),-.86+.51*Math.cos(ang)*Math.sin(a)])
   }
   line('cn8',loop,.095)
  }
  nerve('cn9',[[.72,160,-2.8],[3.68,159,-1.85],[3.98,157.61,.83],[2.31,156.56,3.48],[1.6,155.97,4.72]],.174)
  const heart=[1.93,127.67,4.38]
  const vagus=[2.04,137.4,-.36]
  nerve('cn10',[[.73,159.57,-2.76],[3.25,158.28,-1.36],[3.01,153.58,1.19],[2.85,146.66,1.05],vagus,[2.36,133.73,-1.33],[1.31,129.9,-1.17],[.71,120.4,-.32],[1,116.49,1.35]],.231)
  line('cn10',[s>0?[2.36,133.73,-1.33]:[2.85,146.66,1.05],[3.4,s>0?132.38:141.23,1.73],[1.95,s>0?131.47:140.48,2.47],[1.02,144.59,2.57],[1.19,151.52,3.13]],.151)
  nerve('cn11',[rootAt(3),[1.37,153.56,-3.38],[1.12,159.61,-3.13],[3.24,158.07,-2.55],[4.39,154.46,-1.48],[5.54,148.63,-1.56],[10.19,144.53,-3.03],[16.22,142.19,-4.89]],.209)
  nerve('cn12',[[.69,159.27,-2.16],[2.94,157.85,-.68],[3.02,155.28,1.43],[2.22,154.3,4.69],[.62,155.4,7.29]],.172)
  // Branches from vagal and sympathetic pathways to the target organs.
  nerve('heart',[vagus,[2.69,134.26,2.41],[1.42,131.74,3.69],[s*heart[0],heart[1],heart[2]]],.25)
  line('heart',[chain[6],[3.42,135,.03],[1.42,131.74,3.69]],.165)
  nerve('lungs',[[2.36,133.73,-1.33],[4.53,132.29,-.31],[6.55,129.84,1.54],[8.5,125.5,2.65]],.256)
  line('lungs',[chain[8],[4,132.69,-1.55],[4.53,132.29,-.31]],.167)
  for(const end of [[9.4,135.21,1],[11.68,130.41,1.31],[12.45,125.65,.35],[9.82,120.94,1.45]])line('lungs',[[6.55,129.84,1.54],[7.69,129.48,1.57],end],.143)
  const gastric=[5.73,114.05,4.53]
  const trunk=[1,116.49,1.35]
  nerve('stomach',[trunk,[s*2.22,116.91,s>0?3.9:2.31],[s*gastric[0],gastric[1],gastric[2]]],.228)
  line('stomach',[chain[14],[3.52,115.24,-.47],[s*gastric[0],gastric[1],gastric[2]]],.179)
  const bowel=[5.11,103.04,3.52]
  nerve('intestine',[trunk,[1.71,112.04,1.52],[2.55,108.18,2.4],bowel],.232)
  for(const end of [[9.6,105.92,3.41],[8.53,99.08,4.34],[3.01,97.46,5.61]])line('intestine',[bowel,end],.172)
  if(s>0)line('intestine',[pelvis,[3.12,91.72,-.86],[7.74,99.29,3.59]],.23)
  nerve('bladder',[pelvis,[4.1,87.29,-1.94],[3.58,89,1.02],[2.09,89.03,4.12]],.256)
  line('bladder',[chain[18],[1.81,99.4,-1.52],[2.31,94.12,-.66],[3.58,89,1.02]],.176)
  // Anatomical landmarks: heart, lungs, diaphragm and upper abdominal organs.
  egg('lungs',[8.38,127.1,-1.59],[5.69,10.37,6.8],'#6db5d6',.19,.14,s)
  egg('phrenic',[6.11,115.19,.44],[6.71,1.21,5.56],'#50caba',.21,.11,s)
 }
 egg('heart',[1.75,126.92,4.77],[4.56,6.01,3.72],'#ef6474',.54,.59)
 egg('heart',[-.69,130.04,4.61],[3.04,3.38,3.06],'#e9747b',.43)
 tube('heart',[[.44,129.44,6.17],[-.38,133.86,4.44],[.53,135.37,2.49],[2.03,134.27,1.76],[2.03,130,.23]],1.08,1,false,['organ','#eb788a',.49])
 const stomachPath=[[.84,118,.37],[2.42,114.16,3.88],[6.44,114.31,4.04],[7.09,111.87,4.6],[3.54,109.66,4.36],[-2.36,110.43,4.37]]
 tube('stomach',stomachPath,1.76,1,false,['organ','#c497be',.32])
 egg('stomach',[6.63,112.58,4.49],[3.27,4.13,2.26],'#dfa385',.22,-.42)
 tube('intestine',[[-8.99,96.26,3.09],[-9.46,102,3.87],[-8.39,106.79,4.28],[-3.51,106.52,5.34],[2.6,105.62,5.47],[8.91,107.24,3.86],[9.21,102.46,3.52],[8.21,96.08,3.93],[4.21,94.55,3.46],[.24,92.11,-2.37],[.11,84.49,-2.7]],1.29,1,false,['organ','#d99888',.32])
 tube('intestine',[[2,109,2.28],[-6.65,108.31,2.26],[-6.24,103.12,3.54],[5.36,102.51,4.22],[5.71,100.62,4.51],[-5.81,100.71,4.3],[-5.3,98.46,4.67],[5.3,98.22,4.41],[5.19,95.74,3.4],[-7.14,95.19,3.76],[-8.99,96.26,3.09]],.97,1,false,['organ','#d88479',.25])
 egg('bladder',[0,89.49,4.29],[4.19,3.47,3.65],'#83bce6',.49)
 const used=[]
 for(const {id,kind,color,alpha,geos} of chunks.values()){
   const item=groups.get(id)
   const nerve=kind==='nerve'
   const tint=nerve?(item?.color||(id==='sympath'?autonomic:peripheral)):color
   const geo=mergeGeometries(geos)
   const mat=new T.MeshStandardMaterial({color:tint,emissive:tint,emissiveIntensity:nerve ? .42 : .1,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1,roughness:.57})
   const m=new T.Mesh(geo,mat)
   m.name=id
   if(item){
    item.meshes.push(m)
    m.userData.bodyId=id
   }
   if(nerve)m.renderOrder=1
   used.push({id,m,tint,nerve,kind})
   root.add(m)
   geos.forEach(g=>g.dispose())
 }
 disc.dispose();lite.dispose()
 const brain=root.getObjectByName('brain')
 function highlight(id){
  if(!groups.has(id))id=''
  for(const {id:key,m,tint,nerve,kind} of used){
   const active=key===id, dim=!!id&&!active
   const mat=m.material
   mat.color.set(tint)
   mat.emissive.set(tint)
   if(active&&nerve)mat.color.lerp(new T.Color('#fffcde'),.52)
   if(dim){mat.color.multiplyScalar(.27);mat.emissive.multiplyScalar(.14)}
   mat.emissiveIntensity=nerve?(active ? .8 : .42):.1
   if(kind==='nerve'){
    mat.depthTest=!active
    mat.transparent=active
    mat.depthWrite=!active
    m.renderOrder=active?7:1
   }
  }
  if(brain)brain.traverse(m=>{
   if(!m.isMesh)return
   const alpha=id ? .41 : 1
   m.material.opacity=alpha
   m.material.depthWrite=alpha===1
   m.material.transparent=alpha<1
  })
 }
 return {root,targets,highlight}
}
