import './slice.css'

// FreeSurfer indices (i,j,k) increase leftwards, downwards and anteriorly.
// App axes are +X posterior, +Y superior, +Z anatomical left.
// See docs/build_slices.py and docs/build_brain.py for the common transform.
const N = 192, columns = 12
const planes = {
  y:{name:'Aksiyel', hint:'Alttan bakış', edges:['Ön','Sol','Arka','Sağ'], from:'Alt', to:'Üst',
    offset:0, length:35, dim:1, first:188, stride:-4, mm:j=>123.4107933-j,
    xy:([i,j,k])=>[i-32,207-k], ijk:(x,y,j)=>[x+32,j,207-y]},
  x:{name:'Koronal', hint:'Önden bakış', edges:['Üst','Sol','Alt','Sağ'], from:'Ön', to:'Arka',
    offset:35, length:44, dim:2, first:196, stride:-4, mm:k=>110.271-k,
    xy:([i,j])=>[i-32,j-28], ijk:(x,y,k)=>[x+32,y+28,k]},
  z:{name:'Sagittal', hint:'Sol yandan bakış', edges:['Üst','Arka','Alt','Ön'], from:'Sağ', to:'Sol',
    offset:79, length:35, dim:0, first:60, stride:4, mm:i=>i-127.36136246,
    xy:([i,j,k])=>[207-k,j-28], ijk:(x,y,i)=>[i,y+28,207-x]}
}

// FreeSurferColorLUT.txt, the numeric values present in fsaverage/mri/aseg.mgz.
const regions = {}
function pair(left,right,name,text,color) {
  regions[left]=['Sol '+name,text,color]
  regions[right]=['Sağ '+name,text,color]
}
pair(2,41,'beyaz cevher','Büyük beynin bölgelerini bağlayan sinir liflerinin çoğu buradan geçer. Miyelin, bu liflere açık rengini verir.',0x86b9e7)
pair(3,42,'beyin kabuğu','Büyük beynin kıvrımlı dış tabakası. Görmek, hissetmek ve hareket etmek için farklı bölümleri birlikte çalışır.',0xff9466)
pair(4,43,'yan karıncık','Beynin içinde beyin omurilik sıvısıyla dolu bir boşluk. İki yan karıncık da üçüncü karıncığa açılır.',0x68d9d9)
pair(5,44,'yan karıncığın alt boynuzu','Yan karıncığın şakak lobuna uzanan kolu. Hipokampus bu boşluğun tabanına komşudur.',0x68d9d9)
pair(7,46,'beyincik beyaz cevheri','Beyincikteki sinir lifleri ağaç dalları gibi yayılır. Bu dalları yandan kesitte ara.',0xf8df95)
pair(8,47,'beyincik kabuğu','Hareketlerin zamanını ve doğruluğunu ayarlamaya yardım eden kıvrımlı tabaka.',0xf4c46c)
pair(10,49,'talamus','Duyulardan gelen pek çok sinyali ilgili beyin kabuğu bölgelerine yönlendirir. İki talamus arasında üçüncü karıncığı ara.',0xffce62)
pair(11,50,'kaudat çekirdek','Yan karıncığın kıvrımını izler. Seçim yapma ve deneyimden öğrenme devrelerine katılır.',0xab9cff)
pair(12,51,'putamen','Bir hareketi öğrenirken ve tekrarlarken çalışan bazal çekirdeklerden biridir.',0xbc90f3)
pair(13,52,'pallidum','Bazal çekirdeklerdeki hareket devrelerinde sinyallerin akışını düzenler.',0xe697cf)
pair(17,53,'hipokampus','Yeni anılar oluştururken ve yolunu bulurken çalışır. Şakak lobunun iç kısmında yer alır.',0x56d7b3)
pair(18,54,'amigdala','Hangi olayların önemli olduğunu öğrenmeye katılır. Hipokampusun ön ucuna komşudur.',0xff8278)
pair(26,58,'akumbens bölgesi','Öğrenme, ödül ve bir işe başlama isteğiyle ilgili ağlara katılır.',0xc699ff)
pair(28,60,'ventral diensefalon','Ara beynin altındaki çeşitli yapıları birlikte gösteren atlas etiketi. Hipotalamusun bir bölümünü de kapsar.',0xcea7bd)
pair(30,62,'damar','Kan taşıyan bir damarın işaretli kısmı. Bu atlas bütün damarları göstermez.',0xf47e8d)
pair(31,63,'koroid pleksus','Karıncıkların içindeki bu doku beyin omurilik sıvısının üretimine katılır.',0x7ebdea)
Object.assign(regions,{
  0:['Etiketli yapı yok','Gri görüntüde bir doku görülebilir. Bu noktaya şablonda bir yapı adı atanmamış.',0],
  14:['Üçüncü karıncık','İki talamus arasında beyin omurilik sıvısıyla dolu ince boşluk.',0x68d9d9],
  15:['Dördüncü karıncık','Beyin sapı ile beyincik arasında yer alır. Sıvı buradan beynin çevresindeki boşluklara ulaşır.',0x68d9d9],
  16:['Beyin sapı','Beyin ile omuriliği bağlar. Solunum gibi yaşamsal işleri düzenleyen merkezler içerir.',0xf48aa1],
  24:['Beyin omurilik sıvısı','Beyin ve omuriliği çevreleyen, karıncıkları dolduran sıvı. Darbelerin etkisini azaltır.',0x68d9d9],
  77:['Beyaz cevherde düşük sinyal','Bu isim şablondaki görüntü özelliğini anlatır. Tek başına bir hastalık göstermez.',0x9bbdd3],
  85:['Optik kiazma','İki gözden gelen görme sinirlerinin bazı lifleri burada karşı tarafa geçer.',0xffdb84]
})
;['arka','orta arka','orta','orta ön','ön'].forEach((name,i)=>{
  regions[251+i]=['Korpus kallozum · '+name,'İki yarımküre arasında bilgi taşıyan büyük lif demeti. Bu beşli bölümleme atlasın konum tarifidir.',0xeee1b5]
})

const labels = Object.keys(regions).map(Number).filter(Boolean)
const clamp = (x,max)=>Math.min(max,Math.max(0,x))
const buttons = Object.entries(planes).map(([key,p])=>'<button type="button" data-axis="'+key+'">'+p.name+'</button>').join('')

// Find one interior pixel in each visible label. A centroid can lie in the
// middle of a ventricle or outside a crescent-shaped region.
function interiors(ids) {
  const best = new Map(), d = new Uint8Array(N*N)
  for(let i=N+1;i<ids.length-N-1;i++) {
    if(!ids[i])continue
    d[i]=1+Math.min(ids[i]===ids[i-1]?d[i-1]:0,ids[i]===ids[i-N]?d[i-N]:0)
  }
  for(let i=ids.length-N-2;i>N;i--){
    const code=ids[i]
    if(!code)continue
    d[i]=Math.min(d[i],code===ids[i+1]?d[i+1]+1:1,code===ids[i+N]?d[i+N]+1:1)
    if(!best.has(code)||d[i]>d[best.get(code)])best.set(code,i)
  }
  return best
}

export function mountSlices(container,onPlane=()=>{}) {
  container.innerHTML=`<section class="mr-slices" aria-label="MR kesitleri">
    <p>Bir kesit seç. İçindeki bir noktaya dokunarak adını öğren.</p>
    <div class="mr-planes" role="group" aria-label="Kesit yönü">${buttons}</div>
    <div class="mr-heading"><strong></strong><span></span></div>
    <div class="mr-image">
      <canvas width="192" height="192" tabindex="0" aria-label="T1 ağırlıklı MR kesiti. Bir noktaya dokun veya ok tuşlarıyla işaretçiyi taşı."></canvas>
      <i class="mr-marker" aria-hidden="true" hidden></i>
      <span></span><span></span><span></span><span></span>
      <div role="status">Kesitler yükleniyor…</div>
    </div>
    <strong class="mr-name"></strong>
    <div class="mr-slider">
      <button type="button" aria-label="Önceki kesit" data-move="-1">−</button>
      <input type="range" min="0" step="1" aria-label="Kesit numarası">
      <button type="button" aria-label="Sonraki kesit" data-move="1">+</button>
    </div>
    <div class="mr-options">
      <label><input type="checkbox"> Yapıları boya</label>
      <button type="button" class="mr-reset">Başa dön</button>
    </div>
    <label class="mr-label">Bu kesitteki yapılar<select disabled></select></label>
    <div class="mr-readout" role="status"></div>
    <details><summary>Kesit nasıl okunur?</summary>
      <p>MR, vücudun içini manyetik alan ve radyo dalgalarıyla görüntüler. Bu T1 ağırlıklı görüntüde beyaz cevher genellikle kabuktan daha açık, karıncıklardaki sıvı daha koyu görünür.</p>
      <p>Aksiyel kesite alttan, koronal kesite önden bakarsın. Bu iki görünümde ekranın solunda kişinin sağı vardır. Sagittal kesite kişinin solundan bakarsın.</p>
      <p>Kaydırıcı her adımda 4 mm ilerler. Yönü değiştirince işaretçiye en yakın kesit açılır. Yapıyı listeden de seçebilirsin.</p>
      <p>Bu eğitim görüntüsü FreeSurfer fsaverage ortalama şablonundan gelir. Renkler ve adlar otomatik bölge etiketlerini gösterir. Sınırlar yaklaşık olup kişisel tanı için kullanılamaz.</p>
    </details>
  </section>`
  const root=container.querySelector('.mr-slices')
  const get=q=>root.querySelector(q)
  const slider=get('input[type=range]'), colors=get('input[type=checkbox]'), select=get('select')
  const canvas=get('canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true})
  const busy=get('.mr-image [role=status]'), marker=get('.mr-marker')
  const texture=document.createElement('canvas')
  texture.width=texture.height=N
  const pixels=texture.getContext('2d')
  const image=new Image()
  let axis='y',point=[140,128,108],ready=false,disposed=false,activeTile=-1,centers
  const ids=new Uint8Array(N*N), gray=new Uint8Array(N*N)
  const output=ctx.createImageData(N,N)
  function loadTile(n) {
    if(activeTile===n)return
    ctx.drawImage(image,(n%columns)*N,Math.floor(n/columns)*N,N,N,0,0,N,N)
    const src=ctx.getImageData(0,0,N,N).data
    for(let i=0;i<ids.length;i++){
      gray[i]=Math.min(255,Math.round(src[i*4]*1.75))
      ids[i]=src[i*4+1]
      if(!regions[ids[i]])throw Error('Geçersiz yapı kodu')
    }
    activeTile=n
    centers=interiors(ids)
    select.innerHTML='<option value="0" disabled>Listeden bir yapı seç</option>'+labels.filter(id=>centers.has(id))
      .sort((a,b)=>regions[a][0].localeCompare(regions[b][0],'tr'))
      .map(id=>'<option value="'+id+'">'+regions[id][0]+'</option>').join('')
    select.disabled=false
  }
  function paint() {
    if(!ready||disposed)return
    const p=planes[axis], [x,y]=p.xy(point)
    const selected=ids[y*N+x]
    for(let i=0;i<ids.length;i++){
      const code=ids[i], c=regions[code][2], value=gray[i]
      const opacity=!code ? 0 : code===selected ? .66 : colors.checked ? .36 : 0
      const v=value*(1-opacity)
      output.data[4*i]=v+(c>>16)*opacity
      output.data[4*i+1]=v+((c>>8)&255)*opacity
      output.data[4*i+2]=v+(c&255)*opacity
      output.data[4*i+3]=255
    }
    ctx.putImageData(output,0,0)
    marker.hidden=false
    marker.style.left=(x+.5)/N*100+'%'
    marker.style.top=(y+.5)/N*100+'%'
    select.value=String(selected)
    const [title,body]=regions[selected]
    get('.mr-readout').innerHTML='<strong>'+title+'</strong><p>'+body+'</p>'
    get('.mr-name').textContent=title
    // Keep the black background on the diagnostic view only. It would
    // otherwise hide the rest of the 3D model through the cut plane.
    for(let i=0;i<ids.length;i++)if(!ids[i])output.data[4*i+3]=Math.min(64,gray[i]*1.6)
    pixels.putImageData(output,0,0)
    pixels.strokeStyle='#fff'
    pixels.lineWidth=1.5
    pixels.beginPath()
    pixels.arc(x+.5,y+.5,2.4,0,2*Math.PI)
    pixels.stroke()
    onPlane(axis,p.mm(point[p.dim]),texture)
  }
  function show(n) {
    const p=planes[axis]
    n=clamp(n,p.length-1)
    point[p.dim]=p.first+n*p.stride
    for(const b of root.querySelectorAll('[data-axis]'))b.setAttribute('aria-pressed',String(b.dataset.axis===axis))
    const coord=p.mm(point[p.dim])
    const ordinal=(n+1)+' / '+p.length
    get('.mr-heading strong').textContent=p.hint
    get('.mr-heading span').textContent='Kesit '+ordinal
    root.querySelectorAll('.mr-image span').forEach((s,i)=>{s.textContent=p.edges[i]})
    slider.max=String(p.length-1)
    slider.value=String(n)
    slider.setAttribute('aria-valuetext',p.name+' kesit '+ordinal+', '+p.from+' yönünden '+p.to.toLocaleLowerCase('tr')+' yönüne')
    get('[data-move="-1"]').disabled=n===0
    get('[data-move="1"]').disabled=n===p.length-1
    if(ready){
      loadTile(p.offset+n)
      paint()
    }
    else onPlane(axis,coord,null)
  }
  function switchPlane(next) {
    axis=next
    const p=planes[axis]
    show(Math.round((point[p.dim]-p.first)/p.stride))
  }
  function choose(x,y) {
    const p=planes[axis]
    point=p.ijk(clamp(x,N-1),clamp(y,N-1),point[p.dim])
    paint()
  }
  for(const b of root.querySelectorAll('[data-axis]'))b.onclick=()=>switchPlane(b.dataset.axis)
  for(const b of root.querySelectorAll('[data-move]'))b.onclick=()=>show(+slider.value+Number(b.dataset.move))
  slider.oninput=()=>show(+slider.value)
  colors.onchange=paint
  select.onchange=()=>{
    const idx=centers.get(+select.value)
    if(idx!==undefined)choose(idx%N,Math.floor(idx/N))
  }
  get('.mr-reset').onclick=()=>{
    colors.checked=false
    point=[140,128,108]
    switchPlane('y')
  }
  canvas.onclick=e=>{
    if(!ready)return
    const r=canvas.getBoundingClientRect()
    choose(Math.floor((e.clientX-r.left)*N/r.width),Math.floor((e.clientY-r.top)*N/r.height))
  }
  canvas.onkeydown=e=>{
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
    if(!d||!ready)return
    e.preventDefault()
    const [x,y]=planes[axis].xy(point)
    choose(x+d[0],y+d[1])
  }
  function fail() {
    ready=false
    busy.hidden=false
    busy.innerHTML='Kesitler açılamadı.<button type="button">Yeniden dene</button>'
    busy.querySelector('button').onclick=load
  }
  function load() {
    busy.textContent='Kesitler yükleniyor…'
    image.onerror=fail
    image.onload=()=>{
      if(disposed)return
      ready=true
      try { loadTile(planes[axis].offset+Number(slider.value)) }
      catch {fail();return}
      busy.hidden=true
      paint()
    }
    image.src='./slices.png'
  }
  switchPlane('y')
  load()
  return ()=>{disposed=true;image.onload=image.onerror=null;root.remove()}
}
