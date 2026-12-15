import './lab.css'
import { ico } from './icons.js'

// The illustrations use only static, local labels and bounded state indices.
const ink = '#f1f2f6', amber = '#ffbc79', mint = '#69e1be', blue = '#84cbff', pink = '#ffa0b4'
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('')
const path = (d, color, width=2, fill='none') =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const spot = (x,y,r,c,stroke='none',w=1.8) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
const word = (x,y,label,color=ink,anchor='middle',s=18) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${s}" font-weight="600" text-anchor="${anchor}">${label}</text>`
const place = (x,y,markup,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${markup}</g>`
const arrow = (x,y,angle=0,col=amber,length=43) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">${path(`M0 ${-length}V0m-7 -8L0 0l7 -8`,col,3.5)}</g>`
const leader = (d,x,y) => path(d,'#c9cdda',1.5)+spot(x,y,3,'#c9cdda')
const glu = (x,y) => place(x,y,path('M-6 0L-3 -5H3L6 0L3 5H-3Z','#ffe0a4',1,'#ffab58'))
const cargo = (x,y) => [[0,0],[11,-8],[-12,-8],[-11,9],[11,9],[0,15]].map(([a,b])=>glu(x+a,y+b)).join('')
const bubble = (x,y) => spot(x,y,25,'#372833','#e69377',3)+cargo(x,y)
const gate = (x,y,open=false,bound=false) => place(x,y,
  [1,-1].map(dir=>`<g transform="scale(${dir} 1) translate(${open?6:0} 0)">
  ${path('M1 12Q6 2 2 -14C-1 -23 3 -31 8 -32Q15 -26 19 -33C29 -30 27 -20 20 -12L17 -7L16 14Q10 28 1 18Z','#8cead7',2,'#338a80')}
  ${bound ? glu(13,-35) : ''}</g>`).join('')+(open?'':path('M-5 4H5',mint,4)))
const specks=(x,y,w,h,c,n=32)=>`<g opacity=".16">${repeat(n,i=>spot(x+((i*97+21)%w),y+((i*49+2)%h),1+(i%4)*.5,c))}</g>`
const membrane = (x,y,w,c) => place(x,y,
  repeat(Math.floor(w/12),(i)=>place(i*12,0,
    path('M-1 -6L-2 6M2 -6L2 6',c,1.5)+spot(0,-8,3.6,c)+spot(0,8,3.6,c))))
const rbc=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="39" ry="19" fill="#ab3e53" stroke="#f37d8f" stroke-width="2"/><ellipse cy="-2" rx="23" ry="10" fill="#762b40"/>${path('M-29 -7C-12 -21 16 -15 25 -10','#ec7183',3)}</g>`
const mito=(x,y,s=1)=>place(x,y,
  path('M-74 9C-76 -28 -40 -40 -9 -31C18 -24 37 -39 61 -14C87 12 55 37 18 33C-17 26 -68 49 -74 9Z','#f59885',3,'#6e3c46')+
  path('M-62 6C-64 -19 -42 -25 -43 -12L-46 -1Q-48 16 -39 5L-29 -16Q-15 -31 -21 -12L-24 1Q-22 12 -15 3L-5 -13Q5 -23 4 -10L2 4Q9 12 14 1L21 -15Q32 -24 30 -11L28 4Q28 18 39 6L45 -9Q58 -22 58 4Q57 28 17 22C-14 17 -62 39 -62 6Z','#ffb699',3,'#473042'),s)
function synapse(step,mode){
  const calcium = mode===0 && step>0
  const release = calcium && step===2
  const bind = calcium && step===3
  const vesicle=release ? 'H247 C273 149 239 92 281 91 C323 92 289 149 314 149' : ''
  return `
  ${path(`M224 8C226 45 101 21 107 92Q111 148 184 149${vesicle}H377Q450 149 454 92C459 20 333 46 336 8`, '#e88e74',3,'#50313a')}
  ${specks(155,48,245,79,amber)}
  ${bubble(202,77)}${bubble(361,86)}${mito(283,56,.47)}
  ${(!release&&step<3)||mode?bubble(281,119):''}
  ${step===0?arrow(279,34,0,amber,26):''}
  ${place(145,140,`<g transform="rotate(20)">${path('M-17 -15V15M15 -15V15','#80c6ff',10)}${calcium?'':path('M-8 0H7',blue,5)}</g>`)}
  ${(calcium?[[151,106],[173,117],[187,124]]:[[100,168],[116,182],[133,167]]).map(([x,y])=>spot(x,y,6,blue)).join('')}
  ${step===1&&calcium?arrow(161,109,201,blue,68):''}
  ${mode?path('M134 127l23 24m0 -24l-23 24',pink,4):''}
  ${path('M19 305Q28 234 113 234H446Q533 234 541 305','#67cdb9',3,'#1b4245')}
  ${specks(64,253,403,53,mint)}
  ${membrane(125,240,310,'#418878')}
  ${gate(244,239,bind,bind)}${gate(327,239,bind,bind)}
  ${release ? [[278,119],[280,142],[272,165],[299,171],[238,181],[318,189],[250,198],[281,196],[303,204]].map(([x,y])=>glu(x,y)).join(''):''}
  ${bind ? arrow(244,291,0,blue,86)+arrow(327,291,0,blue,86)+word(285,298,'Na⁺',blue):''}
  ${step===4&&calcium?path('M422 166Q461 143 515 159L538 209Q485 227 430 206Q409 200 422 166Z','#a99dd7',2,'#3f365d')+cargo(480,184)+arrow(438,185,-90,amber,49):''}
  ${word(12,34,'Gönderen',amber,'start')}${leader('M100 42H142L172 55',172,55)}
  ${word(538,61,'Kese',amber,'end')}${leader('M516 72H442L389 84',389,84)}
  ${word(13,184,'Ca²⁺',blue,'start')}${word(61,287,'Alan hücre',mint,'start')}
  ${word(476,284,'AMPA',mint)}${leader('M439 278H406L358 249',358,249)}
  ${release||bind?word(424,185,'Glutamat',amber):''}`
}
function blood(step,mode){
  const sugar=mode===0, gas=mode===1, protein=mode===2
  const x=[290,407,165][mode], y=protein?(step===0?53:88):[59,158,264][step]
  const molecule=sugar?place(x,y,path('M-15 0L-8 -13H8L15 0L8 13H-8Z','#ffe3b8',2,amber))
    :gas?spot(x-7,y,11,'#3fa1cf',ink)+spot(x+7,y,11,'#3fa1cf',ink)
    :place(x,y,path('M-20 -6Q-23 -21 -6 -14Q9 -27 13 -13Q33 -9 20 5Q27 20 9 14Q-6 27 -9 12Q-28 15 -20 -6Z','#e2caef',2,'#a783d6'))
  return `
  ${path('M12 13H548V109H12Z','none',0,'#421f2c')}
  ${rbc(65,68,-15)}${rbc(478,46,22)}
  ${path('M12 109H146Q159 109 159 125L159 191Q154 206 136 206H12M548 109H184Q171 109 171 125L171 191Q171 206 185 206H548','#79acd4',3,'#223e55')}
  ${specks(25,120,491,70,blue)}
  ${repeat(3,i=>path(`M151 ${124+i*15}l9 4l8 -8l11 4`,protein?pink:'#c0c1d3',4))}
  <ellipse cx="72" cy="156" rx="53" ry="22" fill="#455883" stroke="#8eace2" stroke-width="2"/>
  ${word(72,162,'Çekirdek',ink,'middle',15)}
  ${[109,206].map((a,i)=>place(290,a, `<g transform="rotate(${i*180})">${path('M-24 -14H-15Q-1 -8 -8 18H-25ZM24 -14H15Q1 -8 8 18H25Z',mint,2,'#327d74')}</g>`)).join('')}
  ${word(216,171,'GLUT1',mint)+leader('M229 151L264 128',264,128)}
  ${word(472,168,'Endotel',blue)}
  ${path('M11 313Q38 277 68 284C131 304 146 247 194 270Q239 292 236 315M441 315Q491 295 496 251Q534 226 548 254V315', '#62c7b4',2,'#1f4342')}
  ${word(24,37,'Kan',pink,'start')}${word(313,303,'Beyin dokusu',mint)}
  ${word(103,246,'Sıkı bağlantı',protein?pink:ink)}
  ${leader('M125 225L165 183V160',165,160)}
  ${!protein&&step>0?arrow(x,y-20,0,sugar?amber:blue,step===1?59:78):''}
  ${molecule}
  ${protein&&step>0?path('M146 110H184',pink,5):''}
  ${word(x+(protein?43:gas?-27:29),y+6,['Glikoz','O₂','Albümin'][mode],sugar?amber:gas?blue:'#e1c8ff',gas?'end':'start')}`
}
const phosphate=(x,y,active=true)=>spot(x,y,16,active?'#a55b2e':'#34414c',active?amber:'#77899e',2)+word(x,y+6,'P',ink)
const nucleotide=(n,x,y)=>place(x,y,
  path('M-7 0H124','#93a8c6',4)+
  path('M-53 1L-38 -26H-9L7 0L-9 26H-38Z','#82bff7',2,'#285379')+
  word(-23,6,n===3?'ATP':'ADP',ink,'middle',16)+
  repeat(n,i=>phosphate(27+i*39,0,i===2))+
  (n===2?spot(113,0,14,'#19222c','#748493'):''))
function energy(step,mode){
  const hasReserve=!mode&&step!==2
  const hasATP=step===0||step===3||(!mode&&step===2)
  return `
  ${mito(132,67,1.06)}${word(131,125,'Mitokondri',pink)}
  ${path('M332 32Q358 20 380 33Q414 56 435 32L504 32V94H332Z','#759d94',2,'#234745')}
  ${membrane(344,60,160,'#51a28c')}
  ${path('M389 47Q378 17 407 26L421 35L430 21Q455 13 444 51L450 78Q421 106 399 92Z','#97dac7',2,'#3e8374')}
  ${arrow(411,17,180,blue,65)}${arrow(430,105,0,amber,55)}
  ${word(414,128,'İyon pompası',mint)}
  ${step===1?arrow(335,70,-90,amber,82):(step===2&&!mode?'':arrow(143,161,0,blue,22))}
  ${nucleotide(hasATP?3:2,106,201)}
  ${step===1?phosphate(266,156):''}
  ${place(420,202,path('M-36 -27Q0 -42 36 -27L55 0L36 27Q0 42 -36 27L-55 0Z','#94dbbc',2,'#204c47')+word(0,6,'Cr',mint))}
  ${hasReserve?phosphate(350,203):''}
  ${step===2&&!mode?arrow(229,202,90,amber,90):step===3&&!mode?arrow(321,202,-90,amber,87):''}
  ${word(134,265,hasATP?'3 fosfat':'2 fosfat',blue)}
  ${word(415,265,hasReserve?'Fosfokreatin':'Kreatin',mint)}
  ${step===2||step===3?word(280,306,mode?'Fosfat desteği yok':'Kreatin kinaz',amber):''}`
}
function plasticity(step,mode){
  const number=step===2?[4,2,1][mode]:2
  const peak=step===2?[91,48,22][mode]:48
  const trace=n=>`M326 215H366 C380 215 375 ${215-n} 401 ${215-n}S459 215 529 215`
  return `
  ${path('M111 10C120 49 34 27 28 92Q27 140 117 138H206Q281 135 276 84C269 33 195 45 201 10', '#df957d',3,'#54313b')}
  ${bubble(85,92)}${bubble(171,80)}${bubble(228,100)}
  ${[60,86,115,138,171,196,219,251].map((x,i)=>glu(x,160+13*(i%2))).join('')}
  ${word(151,36,'Aynı girdi',ink)}
  ${path('M105 307Q133 266 80 260C4 254 13 211 54 210L255 210Q310 245 230 259Q177 263 211 307', '#73d8be',3,'#1d4749')}
  ${membrane(55,217,210,'#428f7b')}
  ${(number===4?[67,126,185,244]:number===2?[107,200]:[155]).map(x=>gate(x,216,false,true)).join('')}
  ${word(step===1&&mode!==1?101:153,262,'AMPA',mint)}
  ${path('M326 81V230H532','#8993a8',2)}
  ${repeat(3,i=>path(`M328 ${110+40*i}H528`,'#333842',1))}
  ${word(423,58,'Hücre yanıtı',ink)}
  <g stroke-dasharray="5 7">${path(trace(48),'#bdc3ce',2.5)}</g>
  ${path(trace(peak),amber,4)}${word(527,254,'Zaman',ink,'end',16)}
  ${word(425,301,step===2?['Daha güçlü','Benzer','Daha zayıf'][mode]:'İlk yanıt',amber)}
  ${step===1&&mode!==1?arrow(164,mode===0?221:294,mode===0?180:0,amber,63):''}`
}
// Each state has a short observation, a mechanism and one optional lesson.
const experiments=[
  {
    name:'Sinaps', icon:'Zap', title:'Haber diğer hücreye nasıl geçer?',
    control:'Kalsiyum kanalı', choices:['Çalışıyor','Kapalı kalıyor'], draw:synapse,
    lesson:'m-binding', lessonTitle:'Reseptör nasıl çalışır?',
    note:'Bir haberciyi turuncu altıgenle, kalsiyumu mavi daireyle gösteriyoruz. AMPA, alıcı hücredeki bir kapının adı.',
    stages:['Sinyali gönder','Keseyi izle','Kapıyı incele','Haberi bitir'],
    explain(s,m){
      if(m&&!s)return ['Kalsiyumun yolu kapalı','Kapının üzerinde bir çarpı var. Elektrik sinyalini gönder ve mavi noktaların hareket edip etmediğine bak.']
      if(m&&s) return [
        ['Kalsiyum dışarıda kaldı','Elektrik sinyali geldi ama kapı açılmadı. Mavi kalsiyum noktaları hücrenin dışında.'],
        ['Kese kapalı','Kalsiyum girmeyince bu örnekte kese zara karışmıyor. Glutamat kesenin içinde kalıyor.'],
        ['AMPA’ya haber ulaşmadı','Glutamat gelmediği için bu sinyalle AMPA kanalı açılmıyor.'],
        ['İletim durdu','Kanalı “Çalışıyor” durumuna getir. Aynı sinyalin bu kez ne yaptığını karşılaştır.']
      ][s-1]
      return [
        ['Küçük keselerde bir haber var','Üstteki hücrenin keseleri glutamat adlı haberciyi taşıyor. Elektrik sinyalini gönder ve mavi noktaları izle.'],
        ['Kalsiyum içeri giriyor','Sinyal gelince bir kapı açıldı. Kalsiyum iyonlarının (Ca²⁺) içeri girmesi, kesenin hücre zarıyla birleşmesini tetikliyor.'],
        ['Glutamat aralığa yayılıyor','Kese zarla birleşti. Turuncu haberciler iki hücre arasındaki küçük boşluğa dağılıyor.'],
        ['AMPA kapısı açılıyor','Glutamat bağlanınca AMPA kanalının açılma olasılığı artar. Bu örnekte sodyum (Na⁺) içeri giriyor. Potasyum da dışarı çıkabilir.'],
        ['Haberciler geri toplanıyor','Glutamat ayrılınca kanal kapanabilir. Komşu destek hücresindeki taşıyıcılar aradaki glutamatı toplar.']
      ][s]
    }
  },
  {
    name:'Kan-beyin bariyeri', icon:'HeartPulse', title:'Kandan beyne ne geçebilir?',
    control:'Madde', choices:['Glikoz','Oksijen','Albümin'],draw:blood,
    lesson:'m-transport',lessonTitle:'Taşıyıcıları keşfet',
    note:'Endotel, kılcal damarın iç yüzeyini döşeyen hücrelerdir. Mavi hücrelerin birbirine tutunduğu yere sıkı bağlantı denir.',
    stages:['Damar duvarına yaklaş','Geçişi kontrol et'],
    explain(s,m){
      return [
        [
          ['Şeker kanda','Glikoz hücrelerin enerji elde etmekte kullandığı bir şekerdir. Sarı altıgenin izini sür.'],
          ['GLUT1 şekeri alıyor','Glikoz, damar hücresinin zarını tek başına kolayca geçemez. GLUT1 adlı taşıyıcı biçim değiştirerek onu içeri bırakır.'],
          ['Glikoz beyin tarafında','Öteki zardaki GLUT1 glikozu dışarı bırakır. Bu örnekte glikoz, çok olduğu taraftan az olduğu tarafa ilerler. Bu taşıma doğrudan ATP harcamaz.']
        ],
        [
          ['Oksijen kanda','Kırmızı kan hücrelerinin taşıdığı oksijenin bir kısmı ayrılır. Sıvıda çözünmüş bir oksijen molekülünü takip et.'],
          ['Oksijen zardan geçiyor','Oksijen küçük bir moleküldür. Glikozun kullandığı özel kapıya gerek duymadan damar hücresinin zarından geçebilir.'],
          ['Oksijen beyin tarafında','Oksijen, kısmi basıncının yüksek olduğu kandan daha düşük olduğu dokuya doğru yayılır. Bu geçişin adı difüzyondur.']
        ],
        [
          ['Büyük bir protein kanda','Albümin, kanda bulunan bir proteindir. Hücrelerin arasından geçip geçemediğine bak.'],
          ['Aralık sıkıca kapalı','Damar hücreleri arasındaki sıkı bağlantılar albüminin buradan serbestçe geçmesini sınırlar.'],
          ['Albümin kanda kaldı','Sağlıklı bariyerden beyne geçen albümin miktarı çok azdır. Bu örnekte seçtiğimiz protein damarın içinde kaldı.']
        ]
      ][m][s]
    }
  },
  {
    name:'ATP ve kreatin', icon:'Orbit', title:'Hücre ATP’yi nasıl yeniler?',
    control:'Fosfokreatin yedeği', choices:['Var','Tükendi'],draw:energy,
    lesson:'m-creatine', lessonTitle:'Kreatinin rolünü incele',
    note:'Cr kreatini, P daireleri fosfat gruplarını gösterir. Şema tek bir aktarımı izler. Takviye almanın belleği güçlendireceği sonucunu buradan çıkaramayız.',
    stages:['Pompayı çalıştır','Yedeği dene','Yenilenmeyi izle'],
    explain(s,m){
      return [
        ['Üç fosfatlı ATP hazır','İyon pompası küçük yüklü parçacıkları zarın iki yanına taşır. Bunu yapmak için hücrenin enerji taşıyan ATP molekülünü kullanır.'],
        ['ATP bir fosfatını bıraktı','Pompa çalıştı. ATP’den geriye iki fosfatlı ADP ve serbest bir fosfat kaldı.'],
        m?['Hızlı yedek kullanılamadı','Fosfokreatin tükendiği için bu yolla ATP hemen yenilenemedi. Hücre başka yollarla, örneğin mitokondrilerde ATP üretmeye devam eder.']:
        ['Yedekten bir fosfat geldi','Kreatin kinaz adlı enzim fosfokreatinden ADP’ye bir fosfat aktarır. Böylece ATP hızla yenilenir. Geriye kreatin kalır.'],
        m?['Mitokondri ATP üretiyor','Hücre besinlerden aldığı enerjiyi kullanarak ADP ve fosfattan yeniden ATP yapabilir. Bu örnekte yedek henüz dolmadı.']:
        ['Yedek yeniden doluyor','Enerji üretimi ihtiyacı karşıladığında, yeni üretilen ATP’den kreatine bir fosfat aktarılabilir. Böylece fosfokreatin yeniden oluşur.']
      ][s]
    }
  },
  {
    name:'Nöroplastisite', icon:'Network',title:'Aynı haber farklı yanıt alabilir mi?',
    control:'Bağlantı', choices:['Güçlensin','Aynı kalsın','Zayıflasın'],draw:plasticity,
    lesson:'m-plasticity',lessonTitle:'Plastisiteyi öğren',
    note:'Kesikli çizgi ilk yanıtı, turuncu çizgi yeni yanıtı gösterir. Çizgiler ve kapı sayıları temsili. Bir kişinin öğrenme kapasitesini ölçmez.',
    stages:['Koşulu uygula','Aynı haberi gönder'],
    explain(s,m){
      if(!s) return ['İlk yanıtı gözle','Bir sinir hücresi diğerinden haber alınca küçük bir elektriksel yanıt oluşur. Sağdaki eğri bu yanıtın zamanla nasıl değiştiğini gösteriyor.']
      return [
        [
          ['Yeni kapılar eklenebilir','Bazı hipokampus bağlantılarında uygun etkinlik, NMDA kanallarından kalsiyum girişini artırabilir. Bu, hücre yüzeyine ek AMPA kapıları gelmesine katkı sağlayabilir.'],
          ['Yanıt büyüdü','Aynı haber bu kez daha fazla AMPA kanalını açabiliyor. Artış uzun süre korunursa buna uzun süreli güçlenme (LTP) denir.']
        ],
        [
          ['Kapılar yerinde','Bu örnekte bağlantıyı değiştirecek koşullar oluşmuyor. Yüzeydeki AMPA kapılarının sayısı korunuyor.'],
          ['Yanıt benzer kaldı','Aynı girişle benzer bir yanıt aldık. Turuncu eğri ilk eğrinin üzerinde. Her tekrar kalıcı bir değişim yaratmaz.']
        ],
        [
          ['Bazı kapılar içeri alınabilir','Farklı bir etkinlik örüntüsü, bazı bağlantılarda yüzeydeki AMPA kanallarının hücre içine alınmasını sağlayabilir.'],
          ['Yanıt küçüldü','Aynı haber daha az AMPA kanalını açabiliyor. Kalıcı azalmaya uzun süreli zayıflama (LTD) denir. Bu da öğrenmede rol oynayabilir.']
        ]
      ][m][s-1]
    }
  }
]

export function mountLab(panel,stage,selectLesson){
  let current=0, condition=0, step=0
  // Keep listeners on our own nodes, since the host reuses panel and stage.
  panel.innerHTML=`<div class="lab-panel">
    <h2 class="lab-title">Laboratuvar</h2>
    <div class="lab-list" role="group" aria-label="Deney seç">
      ${experiments.map(exp=>`<button type="button">${ico(exp.icon,21)}<span>${exp.name}</span>${ico('ChevronRight',17)}</button>`).join('')}
    </div>
    <h2>Şemayı okurken</h2><p></p>
    <button type="button" class="lab-lesson btn">${ico('BookOpen')}<span></span>${ico('ArrowUpRight',17)}</button>
  </div>`
  stage.innerHTML=`<div class="lab-stage">
    <div class="lab-content">
      <label class="lab-mobile">Deney seç
        <select>${experiments.map(exp=>`<option>${exp.name}</option>`).join('')}</select>
      </label>
      <h1></h1>
      <div class="lab-choice" role="group"><span></span><div></div></div>
      <figure>
        <div class="lab-art"></div>
        <figcaption aria-live="polite" aria-atomic="true"><strong></strong><p></p></figcaption>
      </figure>
      <div class="lab-actions">
        <button type="button" class="btn lab-back" aria-label="Önceki adım">${ico('ArrowLeft')}</button>
        <span class="lab-count"></span>
        <button type="button" class="primary lab-next"></button>
      </div>
    </div>
  </div>`
  const $=key=>stage.querySelector('.lab-stage '+key)
  const buttons=panel.querySelectorAll('.lab-list button')
  const menu=$('select'), next=$('.lab-next'), prev=$('.lab-back')
  const choices=$('.lab-choice div')
  const show=()=>{
    const exp=experiments[current]
    const [label,explanation]=exp.explain(step,condition)
    const end=step===exp.stages.length
    const counter=`${step+1} / ${exp.stages.length+1}`
    for(const [i,btn] of Array.from(choices.children).entries())btn.setAttribute('aria-pressed',i===condition)
    $('.lab-art').innerHTML=`<svg role="img" viewBox="0 0 560 320"><title>${exp.name}. ${exp.choices[condition]}. ${label}.</title>${exp.draw(step,condition)}</svg>`
    $('figcaption strong').textContent=label
    $('figcaption p').textContent=explanation
    $('.lab-count').textContent=counter
    if(step===0&&document.activeElement===prev)next.focus({preventScroll:true})
    prev.disabled=step===0
    next.innerHTML=end?`${ico('RotateCcw')}Başa dön`:`${exp.stages[step]}${ico('ArrowRight')}`
  }
  function select(index){
    current=index
    condition=step=0
    const exp=experiments[index]
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index))
    menu.selectedIndex=index
    panel.querySelector('.lab-panel p').textContent=exp.note
    panel.querySelector('.lab-lesson span').textContent=exp.lessonTitle
    $('h1').textContent=exp.title
    $('.lab-choice span').textContent=exp.control
    $('.lab-choice').setAttribute('aria-label',exp.control)
    choices.replaceChildren(...exp.choices.map((label,i)=>{
      const button=document.createElement('button')
      button.type='button'
      button.textContent=label
      button.addEventListener('click',()=>{
        if(i===condition)return
        condition=i
        show()
      })
      return button
    }))
    stage.scrollTop=0
    show()
  }
  buttons.forEach((btn,i)=>btn.addEventListener('click',()=>select(i)))
  menu.addEventListener('change',()=>select(menu.selectedIndex))
  prev.addEventListener('click',()=>{if(step>0)step--;show()})
  next.addEventListener('click',()=>{step=(step+1)%(experiments[current].stages.length+1);show()})
  panel.querySelector('.lab-lesson').addEventListener('click',()=>selectLesson(experiments[current].lesson))
  select(0)
}
