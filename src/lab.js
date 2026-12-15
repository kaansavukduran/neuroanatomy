import './lab.css'
import {ico} from './icons.js'
import {drawLab} from './labMotion.js'
import {createBarrier} from './barrier3d.js'

// Text, destinations and probes for each teaching sequence. A probe can be
// opened with the keyboard even when motion is disabled.
const experiments=[
 {
  name:'Sinaps', icon:'Zap', title:'Haber diğer hücreye nasıl geçer?',
  control:'Kalsiyum kanalı', choices:['Çalışıyor','Kapalı kalıyor'],
  lesson:'m-binding', lessonTitle:'Reseptör nasıl çalışır?',
  note:'Mavi noktalar kalsiyumu, turuncu altıgenler glutamatı gösterir. Kanalı kapalı tutup aynı sinyali yeniden gönder. Küçük keseye ne oluyor?',
  probes:[
    [73,47,'Gönderen','Uçtaki küçük keseler haberci taşır. Elektrik sinyali gelince üstteki bu sinir hücresi haber gönderebilir.'],
    [622,50,'Kese','Küçük bir zar baloncuğu. İçindeki turuncu işaretler glutamat denen haberciyi gösteriyor.'],
    [72,197,'Ca²⁺','Kalsiyum iyonu iki pozitif yük taşır. Sinir ucuna girdiğinde kesenin içindekileri bırakmasını tetikleyebilir.'],
    [622,108,'Astrosit','Yakındaki bu destek hücresi aralıkta kalan glutamatı taşıyıcılarıyla toplar.'],
    [537,346,'AMPA','Glutamatı tanıyan bir alıcıdır. Açıldığında küçük yüklü parçacıkların geçmesine izin verir.'],
    [165,346,'Alan hücre','Alttaki hücre, habercinin açtığı kanallar sayesinde elektriksel bir yanıt verir.']
  ],
  actions:['Sinyali gönder','Keseyi aç','Yayılmayı izle','Kapıyı incele','Geri alımı izle'],
  frames:[
    [
      ['Haber kesede bekliyor','Üstteki hücrenin küçük keseleri var. İçlerinde glutamat adlı haberciyi taşıyorlar. Mavi noktaları izle.','Sinaps, sinir hücresinin bir başka hücreyle iletişim kurduğu yerdir. Bu örnekte iki hücre arasında çok küçük bir boşluk var. Glutamat taşıyan keseye sinaptik vezikül denir.'],
      ['Kalsiyum içeri giriyor','Elektrik sinyali bir kapı açıyor. Mavi kalsiyum iyonları içeri girince kese, hücrenin kenarına yaklaşıyor.','Aksiyon potansiyeli sinir ucuna gelince voltaja duyarlı kalsiyum kanallarının açılma olasılığı artar. Kanal çevresindeki kalsiyum artışı çok kısa sürer.'],
      ['Kese açılıyor','Kesenin ince duvarı hücrenin dış zarıyla birleşiyor. İçindeki turuncu haberciler dışarı çıkıyor.','Kalsiyum, sinaptotagmin gibi algılayıcılara bağlanır. SNARE proteinlerinin katıldığı zar kaynaşması bir açıklık oluşturur. Bu yolla salgılamaya ekzositoz denir.'],
      ['Haber aralığı geçiyor','Haberciler küçük boşlukta sağa sola yayılıyor. Bazıları alttaki hücrenin yeşil kapılarına tutunuyor.','Glutamat sinaptik aralıkta difüzyonla yayılır. Yüzeye ulaşan molekül, reseptörde uygun bir bağlanma yerine rastlarsa oraya geçici olarak tutunabilir.'],
      ['Yeşil kapılar açılıyor','Glutamat tutununca AMPA kapısı açılabilir. Küçük sodyum iyonları içeri giriyor ve alttaki hücrenin elektrik durumu değişiyor.','AMPA kanalı açıldığında sodyum içeri, potasyum dışarı akabilir. Dinlenime yakın zar potansiyelinde net pozitif yük girişi genellikle depolarizasyona yol açar. Tek bir sinapsın yanıtı yeni bir sinyal başlatmaya yetmeyebilir.'],
      ['Haber sona eriyor','Haberciler kapılardan ayrılıyor. Mor destek hücresi arada kalan glutamatı topluyor.','Astrositlerdeki yüksek afiniteli EAAT taşıyıcıları glutamatı hücre içine alır. Glutamatın bir kısmı glutamine çevrilerek nöronlara geri verilebilir. Geri alım ve difüzyon, sinyalin yayılmasını sınırlar.']
    ],[
      ['Bu kez kapı kapalı','Aynı elektrik sinyalini gönder. Mavi noktaların hücrenin içine geçip geçmediğine bak.','Yalnızca kalsiyum girişini değiştiriyoruz. Bu basitleştirilmiş deneyde kendiliğinden gerçekleşebilen küçük salımlar gösterilmiyor.'],
      ['Kalsiyum dışarıda kaldı','Sinyal geldi ama kapı açılmadı. Mavi noktalar hâlâ hücrenin dışında.','Bu örnekte voltaja duyarlı kanaldan kalsiyum akımı yok. Böylece salımı başlatan yerel kalsiyum artışı oluşmuyor.'],
      ['Kese kapalı kaldı','Kalsiyum girmeyince bu kese açılmıyor. Turuncu haberciler içeride kalıyor.','Hızlı salım için gereken kalsiyum sinyali olmadan örnekteki kesenin zarla kaynaşması tetiklenmiyor.'],
      ['Aralıkta haberci yok','Turuncu haberciler üstteki hücrede kaldı. Alttaki hücreye ulaşamadılar.','Bu sinyal sırasında glutamat bırakılmadığı için örnekteki aralıkta glutamat derişimi artmıyor.'],
      ['AMPA kapısı açılmadı','Haberciler tutunmadı. Bu kez yeşil kapılardan sodyum girmiyor.','Glutamatla açılan AMPA kanalından bu sinyale bağlı bir akım oluşmuyor. Başka sinapslar aynı hücreyi etkileyebilir.'],
      ['İki deneyi karşılaştır','Kanalı “Çalışıyor” durumuna getir. Aynı sinyali bu kez baştan izle.','Burada karşılaştırılan değişken kalsiyum girişidir. Üstteki hücrenin etkinleşmesi tek başına alttaki hücrede yanıt oluşacağını garanti etmez.']
    ]
  ]
 },
 {
  name:'Kan-beyin bariyeri', icon:'HeartPulse', title:'Kandan beyne ne geçebilir?',
  control:'Madde', choices:['Glikoz','Oksijen','Albümin'],
  lesson:'m-transport', lessonTitle:'Taşıyıcıları keşfet',
  note:'Bir madde seç. Onu kandan başlayarak izle. Sonra maddeyi değiştir. Turuncu şeker, iki mavi küreyle gösterilen oksijen ve mor protein aynı yoldan geçebilir mi?',
  probes:[
    [67,37,'Kan','Kırmızı diskler alyuvarlardır. Damar içindeki sıvıda şekerler, proteinler ve çözünmüş gazlar da taşınır.'],
    [288,194,'GLUT1','Şekeri bir taraftan alır, biçim değiştirip öbür tarafa bırakır. Hücrenin iki yüzünde ayrı taşıyıcılar var.'],
    [622,175,'Endotel','Damarın içini döşeyen hücreler. Şekildeki mavi alan bu hücrelerden birinin içini gösteriyor.'],
    [151,332,'Sıkı bağlantı','Komşu hücrelerin yan yana tutunduğu yer. Maddelerin aradan sızmasını sınırlar.'],
    [605,350,'Beyin dokusu','Damar duvarının öbür yanında hücrelerin çevresini saran sıvı yer alır. Yeşil uzantılar astrosit adı verilen destek hücrelerine aittir.']
  ],
  actions:['Zara yaklaş','Hücreyi izle','Öteki zara git','Sonucu gör'],
  frames:[
    [
      ['Şeker kanda','Glikoz bir çeşit şekerdir. Hücreler onu enerji elde etmek için kullanır. Turuncu altıgeni takip et.','Beyin kılcal damarlarını döşeyen endotel hücreleri sıkı bağlantılarla birbirine tutunur. Glikoz suda çözünür ve yağlı hücre zarından tek başına kolayca geçemez.'],
      ['İlk taşıyıcı şekeri alıyor','Damarın iç yüzünde yeşil bir taşıyıcı var. Adı GLUT1. Şeker ona tutunuyor.','Kanın bulunduğu boşluğa lümen denir. Lümene bakan zardaki GLUT1 glikozu dışa dönük bağlanma cebine alır.'],
      ['Şeker hücrenin içinde','Taşıyıcı biçim değiştirince şeker mavi hücrenin içine geçiyor. Hâlâ damar duvarının içindeyiz.','Bağlanma cebi önce kapanır, sonra hücrenin içine açılır. Bu, iki tarafı sürekli açık bir delik oluşturmadan madde taşıyan bir mekanizmadır. Endotel glikozun bir bölümünü kendisi de kullanabilir.'],
      ['İkinci taşıyıcı devrede','Şimdi öteki yüzeydeki başka bir GLUT1 şekeri alıyor. Beyin tarafına doğru dönüyor.','Dokuya dönük yüzeye abluminal zar denir. Buradaki GLUT1, glikoz derişimi uygunsa hücre içinden doku sıvısına net geçişe aracılık eder.'],
      ['Şeker beyin tarafında','Şeker iki zarı da geçti. Şimdi beyin hücrelerinin etrafındaki sıvıda. Oksijeni seçip yolunu karşılaştır.','GLUT1 kolaylaştırılmış difüzyon sağlar. Net akış derişim farkına bağlıdır ve taşıma doğrudan ATP tüketmez. Glikozun nörona alınmasında GLUT3 gibi başka taşıyıcılar görev alabilir.']
    ],[
      ['Oksijen kanda','İki mavi küre bir oksijen molekülünü gösteriyor. Kırmızı kan hücresinden ayrılan oksijenin nereye gittiğini izle.','Kandaki oksijenin çoğu alyuvarların içindeki hemoglobine bağlıdır. Oksijen ayrılınca plazmada çözünmüş olarak yayılabilir.'],
      ['Oksijen ilk zara ulaşıyor','Küçük oksijen molekülü doğrudan hücre zarından geçebiliyor. Yeşil taşıyıcıyı kullanmıyor.','Oksijen küçük ve yüksüz bir moleküldür. Hücre zarının yağlı bölümünde çözünerek pasif difüzyonla geçebilir.'],
      ['Oksijen hücrede yayılıyor','Mavi küreler sağa sola kıpırdıyor. Bu kısa yolculukta şeker taşıyıcısı gerekmiyor.','Tek bir molekül çok farklı yönlere hareket edebilir. Çok sayıda molekül birlikte ele alındığında net akış oksijenin kısmi basınç farkına bağlıdır.'],
      ['İkinci zarı da geçiyor','Oksijen, damar hücresinin beyne bakan yüzüne ulaştı. Bu zardan da geçebiliyor.','Hücrenin her iki yüzündeki zar da gazların difüzyonuna izin verir. Bu geçiş doğrudan ATP tüketmez.'],
      ['Oksijen beyin tarafında','Hücreler oksijeni enerji elde ederken kullanabilir. Şimdi mor proteinin yolunu izle.','Dokuda oksijen tüketimi kısmi basınç farkının sürmesine katkıda bulunur. Oksijen mitokondride elektron taşıma zincirinin son elektron alıcısıdır.']
    ],[
      ['Mor protein kanda','Bu büyük proteinin adı albümin. İki mavi hücrenin arasına yaklaştığında ne olduğuna bak.','Albümin kan plazmasında bulunur. Bazı maddelerin taşınmasına ve sıvının damar içinde tutulmasına yardım eder.'],
      ['Aralık kapalı','Mavi hücreler birbirine sıkıca tutunuyor. Mor protein aradaki yoldan geçemiyor.','Sıkı bağlantılardaki klaudinler gibi proteinler hücreler arasındaki geçişi sınırlar. Bariyerin seçiciliğinde başka mekanizmalar da rol oynar.'],
      ['Protein kanda kaldı','Şeker mavi hücrenin içine girebilmişti. Albümin ise hâlâ kanda.','Albümin, GLUT1’in taşıdığı bir madde değildir. Büyük ve suda çözünen bu protein endotel zarının yağlı kısmından serbestçe geçemez.'],
      ['Öteki zara ulaşamadı','Mor proteini bir kez daha bul. Aşağıya geçmek yerine kanla birlikte yol alıyor.','Sağlıklı beyin kapillerinde büyük moleküllerin keseciklerle hücre boyunca taşınması da sınırlıdır. Bazı başka proteinler için seçici taşıma yolları bulunur.'],
      ['Her madde aynı yolu kullanmaz','Bu örnekte albümin beyin tarafına geçmedi. Şekeri ve oksijeni de deneyebilirsin.','Sağlıklı bariyerden geçen albümin miktarı çok azdır. Burada tek bir örnek izleniyor. Bu çizim kesin bir geçirgenlik ölçümü vermez.']
    ]
  ]
 },
 {
  name:'ATP ve kreatin', icon:'Orbit', title:'Hücre ATP’yi nasıl yeniler?',
  control:'Fosfokreatin yedeği', choices:['Var','Tükendi'],
  lesson:'m-creatine', lessonTitle:'Kreatinin rolünü incele',
  note:'P harfi bir fosfat grubunu gösteriyor. Turuncu fosfatın hangi moleküle geçtiğine bak. Bu deney takviyelerin belleğe etkisini ölçmez.',
  probes:[
    [139,170,'Mitokondri','Hücre içinde besinlerden gelen enerjinin ATP üretiminde kullanıldığı yapılardan biri.'],
    [566,189,'İyon pompası','Bu pompa bir ATP kullanarak üç sodyum iyonunu dışarı, iki potasyum iyonunu içeri taşır.'],
    [111,365,'ATP ve ADP','ATP üç fosfat taşır. Birini aktarınca geriye iki fosfatlı ADP kalır.'],
    [564,365,'Kreatin','Kreatin fosfat alırsa fosfokreatin olur. Gerekince bu fosfatı ADP’ye aktararak ATP yenilenmesine yardım eder.']
  ],
  actions:['Pompayı çalıştır','Yedeği dene','Yedeği incele','ATP’yi yenile'],
  frame(s,m){return [
    ['Üç fosfatlı ATP hazır','Sol alttaki P harflerini say. ATP, hücrenin pompasını çalıştırırken kullandığı moleküldür.','Na⁺/K⁺ pompası hücre zarında bulunur. Sodyum ve potasyum derişim farklarını korumak için ATP hidrolizinden yararlanır.'],
    ['Pompa çalışıyor','Pompa küçük parçacıkları zarın iki yanına taşıyor. ATP’den iki fosfatlı ADP ve serbest bir fosfat kalıyor.','ATP bir fosfatını pompaya aktarır. Pompanın biçim değişiklikleriyle üç sodyum dışarı, iki potasyum içeri taşınır. Bir döngü sonunda fosfat serbest kalır.'],
    m?['Hızlı yedek kalmadı','Kreatine bağlı fosfat yok. Bu yoldan ATP hemen yenilenemiyor.','Fosfokreatin azaldığında bu depodan ATP yenileme kapasitesi azalır. Glikoliz ve mitokondride ATP sentezi gibi başka süreçler devam edebilir.']:
    ['Yedek fosfat geliyor','Kreatinde duran turuncu fosfat ADP’ye geçiyor. Üçüncü fosfatı alan ADP yeniden ATP oluyor.','Kreatin kinaz, fosfokreatin ile ADP arasındaki fosfat aktarımını hızlandırır. Böylece geçici olarak artan ATP ihtiyacının bir kısmı karşılanır.'],
    m?['Serbest fosfat hâlâ burada','Ortada duran turuncu fosfatı bul. Hücre onu ATP yapmak için kullanabilir.','Serbest inorganik fosfatın ADP ile birleştirilmesi enerji gerektirir. Burada hızlı fosfokreatin desteğinin bulunmadığı örneği izliyoruz.']:
    ['Yedek yeniden doluyor','İhtiyaç azalınca ATP bir fosfatını kreatine geri verebilir. Kreatin bu parçayı yeniden taşır.','Kreatin kinaz tepkimesi tersinirdir. Burada fosfat aktarımını görebilmek için tepkimeler tek tek gösterilir. Canlı hücrede çok sayıda ATP molekülü aynı anda kullanılır ve üretilir.'],
    ['Hücre yeniden ATP yapıyor','Hücre besinlerden enerji alıyor. ADP ile serbest fosfatı birleştirip ATP yapıyor.','Mitokondride besinlerden gelen elektronların aktarımı proton farkı oluşturur. ATP sentaz bu farktan yararlanarak ADP ve inorganik fosfattan ATP yapar.']
  ][s]}
 },
 {
  name:'Nöroplastisite', icon:'Network', title:'Aynı haber farklı yanıt alabilir mi?',
  control:'Bağlantı', choices:['Güçlensin','Aynı kalsın','Zayıflasın'],
  lesson:'m-plasticity', lessonTitle:'Plastisiteyi öğren',
  note:'Kesikli çizgi ilk yanıtı, turuncu çizgi yeni yanıtı gösterir. Örnek eğriler ve kapı sayıları bir kişinin öğrenme kapasitesini ölçmez.',
  probes:[
    [197,35,'Aynı girdi','Karşılaştırmak için her denemede eşit sayıda haberci gösteriyoruz.'],
    [128,356,'AMPA','Hücre yüzeyindeki yeşil kapılardır. Haberciler tutununca açılabilirler.'],
    [553,56,'Hücre yanıtı','Yukarı doğru yükselen eğri hücrenin elektriksel yanıtını gösteriyor. İki eğriyi karşılaştır.']
  ],
  actions:['Koşulu uygula','Haberi gönder','Yanıtı ölç'],
  frame(s,m){return [
    ['İlk yanıtı gözle','İki yeşil kapı var. Kesikli çizgi bu hücrenin bir habere verdiği ilk yanıtı gösteriyor.','Sinapsın aynı girişe verdiği yanıt değişebilir. Burada hipokampustaki bazı uyarıcı sinapslarda görülen mekanizmalardan biri incelenir.'],
    [
      ['Yeni kapılar ekleniyor','Hücrenin içinden gelen iki kapı daha yüzeye katılıyor. Yüzeyde kaç kapı oldu?','Bazı bağlantılarda NMDA kanallarından kalsiyum girişi hücre içi sinyalleri başlatır. Bu süreç sinapsta daha fazla AMPA reseptörünün yer almasına katkı sağlayabilir.'],
      ['Kapılar yerinde','İki yeşil kapı da hücrenin yüzeyinde kaldı. Aynı haberi yeniden gönderebilirsin.','Her tekrar bağlantıda kalıcı değişim oluşturmaz. Etkinliğin zamanı, sıklığı ve hücrenin durumu sonucu etkiler.'],
      ['Bir kapı içeri alınıyor','Bir yeşil kapı hücrenin içine doğru gidiyor. Yüzeyde bir tane kaldı.','Bazı etkinlik örüntüleri AMPA reseptörlerinin endositozla hücre içine alınmasına yol açabilir.']
    ][m],
    ['Aynı haber yeniden geliyor','Turuncu haberciler yeşil kapılara ulaşıyor. Bu kez çizginin ne kadar yükseleceğine bak.','Giriş sabit tutulurken hacim, reseptör sayısı ve iyon akımı gibi değişkenler hücre yanıtını etkileyebilir. Örnekte yalnızca yüzeydeki AMPA sayısı değiştiriliyor.'],
    [
      ['Yanıt büyüdü','Turuncu çizgi daha yukarı çıktı. Artış uzun süre korunursa buna uzun süreli güçlenme denir.','Uzun süreli güçlenme LTP olarak kısaltılır. Bu örnek tek bir sinaptik mekanizmayı gösterir. Bir becerinin ne kadar gelişeceğini buradan hesaplayamayız.'],
      ['Yanıt benzer kaldı','Turuncu çizgi kesikli çizginin üzerine geldi. Bu örnekte yanıtın büyüklüğü değişmedi.','İki yanıtın aynı görünmesi bu deney koşulunda belirgin değişim saptanmadığını gösterir. Gerçek deneylerde karşılaştırma için tekrarlı ölçüm yapılır.'],
      ['Yanıt küçüldü','Turuncu çizgi daha aşağıda kaldı. Azalma uzun süre korunursa buna uzun süreli zayıflama denir.','Uzun süreli zayıflama LTD olarak kısaltılır. Bağlantıların zayıflaması da öğrenme ve sinir ağlarının yeniden düzenlenmesinde rol oynayabilir.']
    ][m]
  ][s]}
 }
]

export function mountLab(panel,stage,selectLesson,index=0,onSelect=()=>{}){
 const cleanup=new AbortController()
 const on=(el,event,fn)=>el.addEventListener(event,fn,{signal:cleanup.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let current,exp,mode=0,t=0,stop=0,step=-1,probe=-1,rate=1,frame=0,last=0
 panel.innerHTML=`<div class="lab-panel">
  <h2 class="lab-title">Laboratuvar</h2>
  <div class="lab-list" role="group" aria-label="Deney seç">
   ${experiments.map(exp=>`<button type="button">${ico(exp.icon,21)}<span>${exp.name}</span>${ico('ChevronRight',17)}</button>`).join('')}
  </div>
  <h2>Bir de sen dene</h2><p class="lab-note"></p>
  <button type="button" class="lab-lesson btn">${ico('BookOpen')}<span></span>${ico('ArrowUpRight',17)}</button>
  <p class="lab-tip">Bir etikete dokunarak hareketi durdurabilir ve o parçanın görevini öğrenebilirsin. Boyutlar ve süreler anlatım için değiştirildi.</p>
 </div>`
 stage.innerHTML=`<div class="lab-stage"><div class="lab-content">
  <label class="lab-mobile">Deney seç<select>${experiments.map(exp=>`<option>${exp.name}</option>`).join('')}</select></label>
  <h1></h1>
  <div class="lab-options">
   <div class="lab-choice" role="group"><span></span><div></div></div>
   <button type="button" class="lab-3d btn" hidden aria-pressed="false">${ico('Box',17)}3B</button>
  </div>
  <figure>
   <div class="lab-art">
    <canvas width="1440" height="780" role="img"></canvas>
    <canvas class="lab-volume" tabindex="0" hidden aria-label="Üç boyutlu damar duvarı. Ok tuşlarıyla döndür, artı ve eksiyle yakınlığı değiştir."></canvas>
    <svg viewBox="0 0 720 390" class="lab-leads" aria-hidden="true" hidden></svg>
    <div class="lab-tags" role="group" aria-label="Parçaları incele"></div>
   </div>
   <div class="lab-orbit" hidden>
    <span>${ico('Orbit',17)}Sürükle ve döndür</span>
    <button type="button" aria-label="Uzaklaştır">${ico('Minus',17)}</button>
    <button type="button" aria-label="Yakınlaştır">${ico('Plus',17)}</button>
    <button type="button" aria-label="Bakışı sıfırla">${ico('Focus',17)}</button>
   </div>
   <div class="lab-controls">
    <button type="button" class="lab-play"></button>
    <input type="range" class="lab-time" min="0" step=".01" value="0" aria-label="Deneyde ilerle veya geri sar">
    <button type="button" class="lab-repeat" aria-label="Bu adımı yeniden oynat" title="Bu adımı yeniden oynat">${ico('RotateCcw',18)}</button>
    <button type="button" class="lab-speed"></button>
   </div>
   <figcaption aria-live="polite" aria-atomic="true"><strong></strong><p></p></figcaption>
  </figure>
  <div class="lab-actions">
   <button type="button" class="btn lab-back" aria-label="Önceki adım">${ico('ArrowLeft')}</button>
   <span class="lab-count"></span>
   <button type="button" class="primary lab-next"></button>
  </div>
  <details class="lab-more"><summary>Nasıl çalışıyor?</summary><p></p></details>
 </div></div>`
 const $=key=>stage.querySelector('.lab-stage '+key)
 const tabs=panel.querySelectorAll('.lab-list button')
 const menu=$('select'), next=$('.lab-next'), prev=$('.lab-back'), choices=$('.lab-choice div')
 const canvas=$('canvas'),tags=$('.lab-tags'), play=$('.lab-play'),slider=$('.lab-time'),speed=$('.lab-speed')
 const toggle=$('.lab-3d'), orbit=$('.lab-orbit'), volume=$('.lab-volume'), leaders=$('.lab-leads')
 let model,gl,spatial=false
 function switchView(active){
   spatial=active
   canvas.hidden=active
   volume.hidden=orbit.hidden=!active
   leaders.toggleAttribute('hidden',!active)
   toggle.setAttribute('aria-pressed',active)
   toggle.title=active?'Kesite dön':'Üç boyutlu modeli göster'
   if(active)model.resize()
 }
 function fallback(){
   switchView(false)
   gl=null
   toggle.hidden=true
   drawLab(canvas,current,mode,t)
 }
 function toggleView(){
   try{
     if(!model)model=createBarrier(volume,gl,leaders)
     switchView(!spatial)
     show(true)
   }catch(error){
     console.warn('3B görünüm açılamadı.',error.message)
     fallback()
   }
 }
 on(toggle,'click',toggleView)
 on(volume,'webglcontextlost',fallback)
 const [out,into,reset]=orbit.querySelectorAll('button')
 on(out,'click',()=>model.zoom(1/1.2))
 on(into,'click',()=>model.zoom(1.2))
 on(reset,'click',()=>model.reset())
 const end=()=>exp.actions.length
 function updatePlay(){
   const done=exp&&t>=end()
   const name=frame?'Duraklat':done?'Yeniden oynat':'Oynat'
   play.setAttribute('aria-label',name)
   play.title=name
   play.innerHTML=ico(frame?'Pause':done?'RotateCcw':'Play',18)
 }
 function pause(){
   if(frame)cancelAnimationFrame(frame)
   frame=last=0
   updatePlay()
 }
 function show(force=false){
   if(spatial)model.draw(t,mode)
   else drawLab(canvas,current,mode,t)
   slider.value=t
   slider.style.setProperty('--fill',(t/end()*100)+'%')
   // Move the text only once per stop so screen readers can follow along.
   const k=Math.floor(t+.32)
   if(!force&&k===step)return
   step=k
   const [title,caption,detail]=exp.frame?exp.frame(step,mode):exp.frames[mode][step]
   const item=exp.probes[probe]
   const counter=(step+1)+' / '+(end()+1)
   canvas.setAttribute('aria-label',exp.name+'. '+exp.choices[mode]+'. '+title+'. '+caption)
   $('figcaption strong').textContent=item?item[2]:title
   $('figcaption p').textContent=item?item[3]:caption
   $('.lab-more p').textContent=detail
   $('.lab-count').textContent=counter
   slider.setAttribute('aria-valuetext',counter+' · '+title)
   Array.from(tags.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===probe))
   if(step===0&&document.activeElement===prev)next.focus({preventScroll:true})
   prev.disabled=step===0
   next.innerHTML=step===end()?ico('RotateCcw')+'Başa dön':exp.actions[step]+ico('ArrowRight')
 }
 function tick(timestamp){
   if(!canvas.isConnected||stage.hidden||cleanup.signal.aborted){pause();return}
   const elapsed=last?timestamp-last:0
   if(last&&elapsed<1000/36){frame=requestAnimationFrame(tick);return}
   last=timestamp
   t=Math.min(stop,t+Math.min(130,elapsed)*rate/3400)
   show()
   if(t>=stop)pause()
   else frame=requestAnimationFrame(tick)
 }
 function run(to){
   pause()
   probe=-1
   stop=to
   if(t>=end())t=0
   show(true)
   frame=requestAnimationFrame(tick)
   updatePlay()
 }
 function seek(time){
   pause()
   probe=-1
   t=Math.max(0,Math.min(end(),time))
   show(true)
   updatePlay()
 }
 function select(k){
   pause()
   current=k
   onSelect(k)
   if(k===1&&gl===undefined){
     try{gl=volume.getContext('webgl2',{antialias:true,alpha:true})}
     catch{gl=null}
   }
   toggle.hidden=k!==1||!gl
   switchView(false)
   exp=experiments[k]
   probe=-1
   t=mode=0
   menu.selectedIndex=k
   tabs.forEach((button,i)=>button.setAttribute('aria-pressed',i===k))
   panel.querySelector('.lab-note').textContent=exp.note
   panel.querySelector('.lab-lesson span').textContent=exp.lessonTitle
   $('h1').textContent=exp.title
   $('.lab-choice span').textContent=exp.control
   $('.lab-choice').setAttribute('aria-label',exp.control)
   choices.innerHTML=exp.choices.map((name,i)=>`<button type="button" aria-pressed="${i===0}">${name}</button>`).join('')
   tags.innerHTML=exp.probes.map(([x,y,name])=>`<button type="button" style="left:${x/7.2}%;top:${y/3.9}%">${name}</button>`).join('')
   $('.lab-more').open=false
   slider.max=end()
   stage.scrollTop=0
   seek(0)
   if(k===1&&gl)toggleView()
   if(!reduced.matches&&!document.hidden)run(end())
 }
 function updateSpeed(){
   speed.textContent=rate===1?'1×':'0,5×'
   speed.setAttribute('aria-label',rate===1?'Yarı hızda oynat':'Normal hızda oynat')
   speed.title=speed.getAttribute('aria-label')
 }
 tabs.forEach((btn,i)=>on(btn,'click',()=>select(i)))
 on(menu,'change',()=>select(menu.selectedIndex))
 on(choices,'click',e=>{
   const i=Array.from(choices.children).indexOf(e.target)
   if(i<0||i===mode)return
   mode=i
   probe=-1
   Array.from(choices.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
   show(true)
 })
 on(tags,'click',e=>{
   const i=Array.from(tags.children).indexOf(e.target)
   if(i<0)return
   pause()
   probe=probe===i?-1:i
   show(true)
 })
 on(play,'click',()=>frame?pause():run(end()))
 on($('.lab-repeat'),'click',()=>{
   const goal=Math.max(1,Math.ceil(t))
   seek(goal-1)
   run(goal)
 })
 on(slider,'input',()=>seek(Number(slider.value)))
 on(slider,'keydown',event=>{
   const dir={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[event.key]
   if(!dir)return
   event.preventDefault()
   seek(t+dir*(event.shiftKey?1:.1))
 })
 on(speed,'click',()=>{rate=rate===1 ? .5 : 1;updateSpeed()})
 on(prev,'click',()=>seek(step-1))
 on(next,'click',()=>{
   if(step===end())seek(0)
   else if(reduced.matches)seek(step+1)
   else run(step+1)
 })
 on($('.lab-more'),'toggle',()=>{if($('.lab-more').open)pause()})
 on(panel.querySelector('.lab-lesson'),'click',()=>{pause();selectLesson(exp.lesson)})
 on(document,'visibilitychange',()=>{if(document.hidden)pause()})
 on(reduced,'change',()=>{if(reduced.matches)pause()})
 updateSpeed()
 select(Number.isInteger(index)&&experiments[index]?index:0)
 return ()=>{cleanup.abort();if(frame)cancelAnimationFrame(frame);frame=0;model?.dispose();gl?.getExtension('WEBGL_lose_context')?.loseContext()}
}
