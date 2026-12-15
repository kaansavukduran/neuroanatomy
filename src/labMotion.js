import {translate} from './lang.js'
// Teaching diagrams. Each frame is a function of the experiment's continuous
// phase. Scrubbing backwards restores the same geometry and particle positions.
const {PI,cos,sin,min,max}=Math, TAU=2*PI
const clamp=x=>min(1,max(0,x))
const mix=(x,y,t)=>x+(y-x)*t
const ramp=(t,a,b)=>clamp((t-a)/(b-a))
const ease=(t,a,b)=>{const x=ramp(t,a,b);return x*x*(3-2*x)}
const pulse=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d))
const amber='#ffb65a', mint='#7ceacf', pale='#d9e6ff', blue='#78caff'
const water=['#efffff','#69d9ff','#2460b1'], gold=['#fff7ac','#ffb045','#b05020']
const teal=['#beffe9','#3dbca5','#19535e'], coral=['#ffc6b0','#f58574','#843c4c']
const violet=['#e8ccff','#c291f3','#75479a']
function gradient(g,colors){
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
function linear(c,y1,y2,...colors){return gradient(c.createLinearGradient(0,y1,0,y2),colors)}
function shape(c,d,fill,stroke,width=2){
  const p=typeof d==='string'?new Path2D(d):d
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
}
function line(c,d,col,width=2){shape(c,d,null,col,width)}
function oval(c,x,y,rx,ry,color,rot=0) {
  c.fillStyle=color
  c.beginPath()
  c.ellipse(x,y,rx,ry,rot,0,TAU)
  c.fill()
}
function ball(c,x,y,r,colors) {
  const g=c.createRadialGradient(x-r*.36,y-r*.45,r*.05,x,y,r*1.08)
  oval(c,x,y,r,r,gradient(g,colors))
}
function glow(c,x,y,r,color){
  oval(c,x,y,r,r,gradient(c.createRadialGradient(x,y,0,x,y,r),[color,color.slice(0,7)+'00']))
}
function label(c,x,y,text,color=pale,size=21){
  c.font='620 '+size+'px "Inter Variable",sans-serif'
  c.fillStyle=color
  c.textAlign='center'
  c.textBaseline='middle'
  c.fillText(translate(text),x,y)
}
function specks(c,x,y,w,h,col,count=52){
  for(let i=0;i<count;i++){
    const r=1+i%5*.36
    oval(c,x+w*(.5+.49*sin(i*37.1+2)),y+h*(.5+.49*sin(i*23.14+4)),r,r,col)
  }
}
function lead(c,x,y,u,v){
  line(c,`M${x} ${y}L${u} ${v}`,'#dce6ff92',1.6)
  oval(c,u,v,3,3,'#e1efff')
}
// Lipids in two opposed leaflets. Leave a gap for integral membrane proteins.
function bilayer(c,left,right,y,color,gaps=[]){
  for(let x=left+4;x<right;x+=9){
    if(gaps.some(([mid,r])=>Math.abs(x-mid)<r))continue
    line(c,`M${x-2} ${y-5}l1 10M${x+2} ${y-5}l-1 10`,color[1]+'ac',1.5)
    for(const sign of [-1,1])oval(c,x,y+sign*7,3.6,3.6,sign>0?color[1]:color[0])
  }
}
function mitochondrion(c,x,y,r,rot=0){
  c.save()
  c.translate(x,y)
  c.rotate(rot)
  c.scale(r,r)
  shape(c,'M-93 13C-98 -24 -56 -54 -12 -42C32 -32 68 -57 93 -10C115 42 47 40 9 35C-37 31 -75 62 -93 13Z',linear(c,-44,44,'#ffbda7','#c66557','#784047'),'#ffc8a8',2)
  shape(c,'M-82 7Q-78 -27 -46 -29C-34 -28 -65 21 -47 23C-35 21 -29 -32 -17 -28C-5 -25 -23 13 -13 16C-3 20 0 -27 12 -26C24 -22 5 11 19 16C34 18 27 -28 41 -24C52 -18 34 19 47 22C61 23 60 -28 73 -17C90 -4 86 24 61 27C30 29 0 18 -30 28Q-80 41 -82 7Z','#743b43','#ffd4ac',4)
  line(c,'M-82 -8Q-59 -43 -24 -35M22 -34Q64 -39 76 -24','#fff0cfaa',2)
  c.restore()
}
function molecule(c,x,y,r,kind=0,angle=0){
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  if(kind===0){
    const p=new Path2D()
    for(let i=0;i<6;i++)p.lineTo(r*cos(i*PI/3),r*sin(i*PI/3))
    p.closePath()
    shape(c,p,linear(c,-r,r,...gold),'#ffe5a6',max(1,r*.09))
    if(r>10)for(let i=0;i<6;i++)ball(c,r*cos(i*PI/3),r*sin(i*PI/3),r*.25,gold)
  }else if(kind===1){
    ball(c,-r*.47,0,r*.72,water)
    ball(c,r*.47,0,r*.72,water)
  }else{
    for(const [u,v,a] of [[-.7,-.12,.53],[.4,-.47,.58],[-.35,.58,.53],[.72,.22,.48],[.28,.53,.46],[-.16,-.35,.58],[.3,.04,.41]])
      ball(c,u*r,v*r,a*r,violet)
  }
  c.restore()
}
function redCell(c,x,y,r,angle){
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(r,r*.53)
  oval(c,0,6,51,47,'#621a3d')
  oval(c,0,0,51,47,gradient(c.createRadialGradient(0,1,4,-2,-3,56),['#7a1b36','#ad233f','#e14960','#ff8b85','#ae2542']))
  line(c,'M-41 -20Q-22 -49 14 -38','#ffb39e88',4)
  c.restore()
}
// Alternating access: the substrate is enclosed before the opposite face opens.
function carrier(c,x,y,t){
  const outer=1-ease(t,-.07,.09), inner=pulse(t,.12,.27,.52,.72)
  c.save()
  c.translate(x,y)
  for(const side of [1,-1]){
    c.save()
    c.scale(side,1)
    const u=5+outer*18, v=5+inner*18
    const d=`M${u} -27 C${u-3} -14 16 -12 16 0 C16 14 ${v-2} 13 ${v} 26 Q${v+3} 33 ${v+13} 29 C40 24 30 16 32 4 C32 -7 44 -24 34 -30 Q${u+5} -36 ${u} -27Z`
    shape(c,d,linear(c,-34,31,...teal),'#a6fbe1',1.2)
    line(c,'M26 -19C20 -9 31 5 24 18','#1d776caa',4)
    c.restore()
  }
  c.restore()
}
export function bloodPosition(mode,t){
    const gas=mode===1
    if(mode===2){
      const u=ease(t,0,1)
      return [mix(161,195,u)+7*sin(t*6)*sin(t*PI)**2+394*ease(t,1.7,4),
        mix(57,93,u)-36*ease(t,1.3,2.2)+11*ease(t,1.8,2.3)*sin(t*6)]
    }
    if(gas)return [489+14*sin(t*4)+4*cos(t*21),48+73*t+6*sin(t*8)]
    const side=t>2?1:0, a=t-side*2
    const cx=side?416:359
    const x=a<=1?mix(side?395:259,cx,ease(a,0,.62)):mix(cx,side?456:395,ease(a,1.51,2))
    const y=[55,127,196,261,332]
    const i=min(3,Math.floor(t))
    const yy=mix(y[i],y[i+1],ease(t,i+(i%2?.15:0),i+1))
    return [x+sin(a*16)*sin(a*PI)**2*3,yy]
  }

function blood(c,t,mode){
  const sugar=mode===0
  shape(c,'M0 0H720V130H0Z',linear(c,0,130,'#311b30','#612738','#340e24'))
  specks(c,0,1,720,110,'#ffc7de38',83)
  for(let i=0;i<8;i++){
    const x=(i*113+145*t+32)%906-88
    const y=50+sin(1.6*i+t*2)*23
    c.globalAlpha=.49+.18*(i%3)
    redCell(c,x,y,.68+.175*(i%3),.39*sin(i+t*2.5))
  }
  c.globalAlpha=1
  shape(c,'M0 265H720V390H0Z',linear(c,265,390,'#122736','#123438','#0c1e28'))
  specks(c,0,284,720,100,'#65e8bc45')
  // Astrocytic endfeet flank the vessel on the parenchymal side.
  const feet='M0 390V335Q43 331 58 310Q68 278 135 283C178 285 165 302 137 306Q84 310 70 345L44 390M718 277Q655 280 629 302Q623 309 661 318Q708 329 688 390H720Z'
  shape(c,feet,linear(c,279,390,'#357f74','#184547','#113137'),'#5db5a9',2)
  const cells='M-4 127H169Q190 127 190 149V239Q190 261 169 261H-4M724 127H221Q201 127 201 149V239Q201 261 221 261H724'
  shape(c,cells,linear(c,120,260,'#327498','#1a4161','#245279','#125178'),'#7bcded',2)
  specks(c,4,142,711,92,'#bcdcff33',116)
  for(const [x,y] of [[86,192],[655,216]]){
    oval(c,x,y,59,30,linear(c,y-34,y+34,'#748edc','#3f5390','#30365d'),-.07)
    oval(c,x-21,y-4,15,12,'#344679')
    specks(c,x-39,y-17,70,32,'#dce3ff45',16)
  }
  for(const [y,x] of [[127,359],[261,416]]){
    bilayer(c,0,181,y,water)
    bilayer(c,209,720,y,water,[[x,31]])
    carrier(c,x,y,sugar?t-(y===127?1:3):1)
  }
  for(let i=0;i<5;i++){
    const y=147+i*21
    line(c,`M180 ${y-3}l10 7 10 -8 11 5`,'#564885',10)
    line(c,`M180 ${y-6}l10 7 10 -8 11 5`,mode===2?'#ffadb1':'#c4bcf0',6)
  }
  lead(c,305,177,341,152)
  lead(c,305,211,385,244)
  lead(c,183,315,194,211)
  const track=t=>bloodPosition(mode,t)
  const [x,y]=track(t)
  for(let j=1;j<=12;j++){
    const u=t-j*.049
    if(u<0)break
    const [px,py]=track(u)
    c.globalAlpha=(13-j)/19
    ball(c,px,py,4-.22*j,[gold,water,violet][mode])
  }
  c.globalAlpha=1
  glow(c,x,y,42,['#ffc56e83','#79c9ff77','#d08eff73'][mode])
  molecule(c,x,y,[12,12,21][mode],mode,.55*sin(t*PI*2))
  if(mode===2&&t>.76&&t<1.85){
    line(c,'M168 116Q195 108 222 116','#ff9198',4)
  }
}

function receptor(c,x,y,open,scale=1){
  c.save()
  c.translate(x,y)
  c.scale(scale,scale)
  for(const side of [-1,1]){
    c.save()
    c.scale(side,1)
    c.translate(open*7,0)
    const d='M1 13C1 1 5 -9 3 -21Q-3 -39 9 -43Q14 -29 24 -40C37 -32 27 -23 21 -14C16 -4 23 19 9 23Q1 23 1 13Z'
    shape(c,d,linear(c,-42,22,...teal),'#94ffe3',1.7)
    line(c,'M9 -22Q15 -8 10 9','#2d7e78',4)
    c.restore()
  }
  c.restore()
}
function vesicle(c,x,y,s=1){
  c.save()
  c.translate(x,y)
  c.scale(s,s)
  ball(c,0,0,34,['#ac6364','#753f4f','#4d2639'])
  for(let i=0;i<25;i++)oval(c,33*cos(i*TAU/25),33*sin(i*TAU/25),3.4,3.4,'#fcaa95')
  for(let i=0;i<6;i++)molecule(c,17*cos(i*PI/3),17*sin(i*PI/3),6)
  molecule(c,0,0,6)
  c.restore()
}
function synapse(c,t,blocked){
  const u=blocked?0:t, opening=pulse(u,.32,.49,1.2,1.55)
  const binding=pulse(u,3,3.32,4,4.23), uptake=ease(u,4,5)
  shape(c,'M0 0H720V390H0Z',linear(c,0,390,'#231a29','#162237','#131c2a','#0e2c34'))
  specks(c,3,12,692,356,'#bccdf622',126)
  shape(c,'M287 -6C286 25 128 15 122 94Q118 151 210 155H502Q583 152 573 87C565 30 437 34 438 -6',linear(c,0,161,'#3f262e','#824451','#492635','#aa5d55'),'#f39b81',3)
  specks(c,149,65,383,76,'#ffc48347')
  mitochondrion(c,372,33,.65,.04)
  vesicle(c,239,78,.97)
  vesicle(c,480,87+3*sin(t*2),1.15)
  const shock=pulse(t,.01,.16,.34,.54)
  if(shock){
    const x=335-114*ease(t,0,.42),y=14+137*ease(t,0,.42)
    c.globalAlpha=shock
    glow(c,x,y,56,'#ffc156ed')
    line(c,`M${x+13} ${y-19}l-22 17 16 2 -25 20`,'#ffffb0',4)
    c.globalAlpha=1
  }
  bilayer(c,208,501,155,coral,[[231,23],[366,36]])
  for(const side of [-1,1]){
    const x=231+side*(8+opening*8)
    oval(c,x,155,8,24,linear(c,130,180,...water),side*.09)
  }
  for(let i=0;i<5;i++){
    const shift=i*.092, p=ease(u,.39+shift,.68+shift)
    const q=ease(u,.65+shift,1.05+shift)
    const x=mix(170+i*23+sin(t*5+i)*6,231,ease(u,.17+shift,.48+shift))+q*(53+i*7)
    const y=mix(200+sin(4*t+i)*11+i*4,123+cos(i)*11,p)
    c.globalAlpha=1-.83*ease(u,1.27+i*.06,2.25)
    ball(c,x,y,6.8,water)
  }
  c.globalAlpha=1
  if(blocked)line(c,'M214 139L248 171M214 171L248 139','#ff9d9e',5)
  // A spherical vesicle approaches the membrane. Its bottom opens and the
  // neck broadens as the curved vesicular membrane is incorporated.
  const dock=ease(u,1,1.32), fuse=ease(u,1.32,2.14)
  const cy=mix(91+2*sin(t*3),121,dock), cx=366
  if(u<=1.32){
    bilayer(c,331,400,155,coral)
    ball(c,cx,cy,34,['#bb7972','#733c4b','#412137'])
    for(let i=0;i<26;i++)oval(c,cx+34*cos(i*TAU/26),cy+34*sin(i*TAU/26),3.2,3.2,'#ffb69e')
  }else if(u>=2.14){
    bilayer(c,331,400,155,coral)
  }else{
    const a=PI/2+PI*fuse*.5
    const d=new Path2D(), r=max(.02,34*(1-fuse)), h=155-r
    d.moveTo(330,155)
    d.lineTo(cx+34*cos(a),155)
    d.ellipse(cx,h,34,r,0,a,TAU+PI-a)
    d.lineTo(cx-34*cos(a),155)
    d.lineTo(402,155)
    shape(c,d,'#172033','#ffb598',4)
    for(let i=0;i<22;i++){
      const b=mix(a,TAU+PI-a,i/21)
      oval(c,cx+34*cos(b),h+r*sin(b),2.7,2.7,'#ffb79a')
    }
  }
  shape(c,'M21 395C45 293 94 291 176 291H506Q624 290 677 395',linear(c,286,390,'#2b8574','#193f45','#123941'),'#7adebf',3)
  specks(c,88,320,508,60,'#91ffcd38')
  bilayer(c,155,519,293,teal,[[313,22],[430,22]])
  for(const x of [313,430]){
    glow(c,x,315,68,'#41d4ee'+Math.round(21+binding*62).toString(16))
    receptor(c,x,292,binding)
    if(binding>0){
      for(let i=0;i<5;i++){
        const p=ease(u,3.15+i*.149,3.72+i*.149)
        const xx=x+sin(i*8)*(4+max(0,p-.66)*48)
        c.globalAlpha=binding*pulse(p,0,.12,.88,1)
        ball(c,xx,234+127*p,5.8,water)
      }
      c.globalAlpha=binding
      label(c,370,352,'Na⁺',blue,25)
      c.globalAlpha=1
    }
  }
  shape(c,'M724 140C682 148 677 161 637 161C573 159 560 184 572 223C588 263 636 230 677 255L724 291',linear(c,138,283,'#725887','#523d72','#34305b'),'#dfa0f5',2)
  for(const s of [-1,1])oval(c,572,200+s*12,19,7,linear(c,181,218,...violet),s*.26)
  // Diffusion is irregular. Four example ligands bind, the others stay free
  // until uptake by the adjacent astrocyte.
  for(let i=0;i<10;i++){
    const progress=i*.041
    const out=ease(u,1.42+progress,1.78+progress)
    const through=ease(u,1.7+progress,2.21+progress)
    const away=ease(u,2.02+progress,3.0+progress)
    const detach=ease(u,4+progress*.5,4.71+progress*.4)
    const ingest=ease(u,4.62+progress*.4,4.98+progress*.04)
    const bound=i<4, angle=i*2.4
    const endX=bound?(i<2?313:430)+(i%2?1:-1)*(14+binding*7):236+(i-4)*52
    const endY=bound?253:210+18*sin(i*1.4+t*4)
    let x=cx+(12+i)*cos(angle)*(1-out),y=mix(cy+(12+i)*sin(angle),155,out)
    const wobble=sin((through+away)*PI/2)
    x=mix(x,endX,away)+wobble*12*sin(10*t+i*4)
    y=mix(mix(y,184+sin(i)*16,through),endY,away)+wobble*8*cos(t*17+i)
    x=mix(mix(x,572,detach),600+(i%5)*19,ingest)
    y=mix(mix(y,200,detach),183+Math.floor(i/5)*28+5*sin(i*3),ingest)
    molecule(c,x,y,6.3,0,.45*sin(i+t*6))
  }
  lead(c,129,49,167,72)
  lead(c,586,64,511,79)
  lead(c,139,197,210,168)
  lead(c,491,341,446,308)
  lead(c,637,122,644,166)
  if(uptake>0)glow(c,573,197,34,'#e7bcff64')
}

function phosphate(c,x,y,active=true){
  ball(c,x,y,17,active?gold:water)
  label(c,x,y+1,'P','#182232',20)
}
function energy(c,t,empty){
  shape(c,'M0 0H720V390H0Z',linear(c,0,390,'#152634','#1f263b','#181b28'))
  specks(c,0,0,720,390,'#b5c7df29',132)
  mitochondrion(c,128,92,1.04,-.14)
  const work=pulse(t,.04,.31,.72,1), donate=empty?0:ease(t,1.1,1.88)
  const recharge=empty?0:ease(t,2.17,2.89), restore=ease(t,3.09,3.9)
  shape(c,'M330 0H720V95H330Z',linear(c,0,95,'#121d29','#16414b'))
  bilayer(c,329,725,97,teal,[[514,41]])
  for(const side of [-1,1]){
    c.save()
    c.translate(514+side*(24+work*7),96)
    c.rotate(.23*side*(1-2*work))
    oval(c,0,0,19,43,linear(c,-45,44,...teal))
    oval(c,1,side*21,23,18,'#53bda7')
    c.restore()
  }
  for(let i=0;i<3;i++){
    const p=ease(t,.2+i*.08,.56+i*.08)
    ball(c,494+18*i+9*sin(p*PI),156-125*p,9,water)
  }
  for(let i=0;i<2;i++){
    const p=ease(t,.54+i*.06,.88+i*.06)
    ball(c,524+14*i-9*sin(p*PI),31+124*p,9,violet)
  }
  label(c,410,45,'3 Na⁺ ↑',blue,25)
  label(c,607,149,'2 K⁺ ↓','#d1b4ff',25)
  const base='M47 248L68 219H140L159 248L140 277H68Z'
  const hasATP=t<.3||(!empty&&t>=1.86&&t<2.26)||t>=3.86
  line(c,'M115 248H225','#a0caea',5)
  shape(c,base,linear(c,218,278,'#447fba','#224878'),'#82c6ff',2)
  label(c,104,250,hasATP?'ATP':'ADP','#e0f0ff',26)
  phosphate(c,184,248,false)
  phosphate(c,228,248,false)
  const saved=!empty&&(t<1.21||t>2.82)
  shape(c,'M506 248Q521 201 576 217Q623 222 631 248Q606 290 560 281Q516 276 506 248Z',linear(c,217,282,'#409580','#194e4b'),'#7dd9be',2)
  label(c,567,250,'Cr',mint,26)
  if(!empty){
    const progress=1-donate+recharge
    const x=mix(272,483,progress),y=248+sin(progress*PI)*49
    line(c,`M${x} ${y}H${progress>.5?508:228}`,progress<.05||progress>.95?'#ffd385':'#00000000',4)
    phosphate(c,x,y)
  }
  const paid=ease(t,.02,.39), released=ease(t,.51,.98)
  const px=mix(mix(mix(272,489,paid),299,released),272,restore)
  const py=mix(mix(mix(248,123,paid),153,released),248,restore)
  if(paid<.08||restore>.95)line(c,'M228 248H272','#ffd385',4)
  if(t>3&&t<4) {
    glow(c,134,98,106,'#fcd2906b')
    const k=ease(t,3,3.65)
    for(let i=0;i<4;i++)ball(c,198+70*k-6*i,118+50*k-4*i,5-i*.5,gold)
  }
  phosphate(c,px,py)
  label(c,166,313,hasATP?'3 fosfat':'2 fosfat',blue,24)
  label(c,554,313,saved?'Fosfokreatin':'Kreatin',mint,24)
  if(empty&&t>=1&&t<=3)label(c,339,201,'Yedek yok','#ffa0b4',22)
}

function plasticity(c,t,mode){
  shape(c,'M0 0H720V390H0Z',linear(c,0,390,'#231a2c','#162235','#172433'))
  shape(c,'M138 -1C137 42 21 25 23 92Q26 134 84 134H319Q375 134 373 81C366 32 253 36 252 -1',linear(c,0,135,'#522c3f','#9a535a','#502134'),'#ffab83',2)
  specks(c,66,50,266,64,'#ffddc244')
  vesicle(c,104,90,.9)
  vesicle(c,193,80,1.06)
  vesicle(c,294,85,.83)
  shape(c,'M132 393Q155 335 115 317C-4 318 5 239 83 241H313C382 241 400 310 274 320Q231 336 263 394',linear(c,241,390,'#277e72','#183c45','#2b6458'),'#81e0bc',3)
  bilayer(c,60,336,243,teal)
  const change=ease(t,.08,.98), delivery=ease(t,1,1.99), response=ease(t,2,3)
  const baseline=[[138,244],[258,244]]
  const target=[[[75,244],[155,244],[235,244],[315,244]],baseline,[[198,244],[211,347]]][mode]
  const xs=target.map(([x,y],i)=>{
    const [a,b]=mode===0?[[157,340],baseline[0],baseline[1],[216,347]][i]:baseline[i]
    return [mix(a,x,change),mix(b,y,change)]
  })
  for(const [x,y] of xs){
    if(y>287)oval(c,x,y,34,39,'#223a4b')
    receptor(c,x,y,y>280?0:pulse(t,1.82,2.11,2.28,2.89),.87)
  }
  for(let i=0;i<8;i++){
    const [x,y]=xs[Math.floor(i/2)%xs.length],p=ease(t,1+i*.045,1.65+i*.045)
    const start=72+i*35
    const end=y>280?start:x+(i%2?12:-12)
    const stick=i<xs.filter(([,h])=>h<280).length*2
    c.globalAlpha=1-response
    const dx=stick?mix(start,end,p):start
    molecule(c,dx+sin(i+t*9)*(1-p)*7,mix(154+sin(i*4)*10,stick?210:172,p),6)
  }
  c.globalAlpha=1
  // Qualitative experiment: compare two traces on a single unscaled axis.
  const trace=(height,amount)=>{
    const d=new Path2D()
    for(let i=0;i<=230*amount;i++){
      const q=max(0,(i-31)/31)
      d.lineTo(443+i,274-height*q*Math.exp(1-q))
    }
    return d
  }
  for(const y of [115,168,221,274])line(c,`M437 ${y}H680`,'#3f4c61')
  line(c,'M436 91V276H682','#8a9db8',2)
  c.setLineDash([8,7])
  shape(c,trace(92,1),null,'#cfd5e4',3)
  c.setLineDash([])
  const height=[147,92,47][mode]
  if(delivery>.8)shape(c,trace(height,ramp(t,1.8,2.93)),null,amber,5)
  label(c,625,305,'Zaman',pale,22)
  if(t>2.3)label(c,550,355,['Daha güçlü','Benzer','Daha zayıf'][mode],amber,24)
}

export function drawLab(canvas,index,condition,phase){
  const c=canvas.getContext('2d')
  c.save()
  c.setTransform(canvas.width/720,0,0,canvas.height/390,0,0)
  c.lineCap='round'
  c.lineJoin='round'
  c.clearRect(0,0,720,390)
  const draw=[synapse,blood,energy,plasticity][index]
  draw(c,phase,condition)
  c.restore()
}
