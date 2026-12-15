export function restore(raw) {
  try {
    const a=JSON.parse(raw)
    return Array.isArray(a) ? [...new Set(a.filter(v=>typeof v==='string'))] : []
  } catch { return [] }
}
export const grade=(done,q,answer)=>answer===q.answer?[...new Set([...done,q.id])]:done

// Bağlantılar, iki yönlü sinaps iddiası taşımayan, işlevsel komşuluklardır.
function area(name,latin,color,simple,detail,links,impact,practice) {
  return {name,latin,color,simple,detail,links:links.split(' '),impact,practice}
}
export const regions={
 frontal:area('Frontal lob','Lobus frontalis','#ff9466','Alnının arkasında. Topa uzanmayı planlarken ve kolunu oynatırken çalışır.','Ön kısmı seçenekleri tartan ağlara katılır. Arkadaki hareket şeridinden çıkan lifler beyin sapına ve omuriliğe iner. El hareketlerinin önemli bir kısmı karşı yarımküreden yönetilir.','parietal striatum thalamus brainstem','Hasarın yerine göre karşı tarafta güçsüzlük, sözcük üretme ya da planı değiştirme güçlüğü görülebilir.','İki hareketli bir dizi öğren. Sonra sırayı değiştir. Daha az hata yapmak bu görevde ilerlemeyi gösterir.'),
 parietal:area('Parietal lob','Lobus parietalis','#62b8ef','Elin topa değince, başının üst kısmındaki bu bölge dokunuşun yerini bulmana yardım eder.','Merkez oluğun arkasındaki duyu korteksi, talamustan vücudun karşı tarafıyla ilgili bilgi alır. Daha arkadaki alanlar görme ve konum duyusunu birleştirir.','thalamus frontal occipital','Özellikle sağdaki bir lezyon, kişinin solundaki nesnelere yeterince dikkat etmemesine yol açabilir.','Gözlerin kapalıyken büyük ve güvenli iki nesneyi dokunarak ayırt et. Dokunma ve bellek ağları birlikte çalışır.'),
 temporal:area('Temporal lob','Lobus temporalis','#49cbb3','Kulağının üstünde. Bir sesin ne olduğunu ve söylenenleri anlamana yardım eder.','Üst temporal düzlem işitsel bilgi alır. Alt temporal bölgeler gördüğün nesneyi tanımaya, iç kesimler ise yeni anıları oluşturmaya katılır.','thalamus hippocampus amygdala occipital','Baskın yarımkürede bazı arka temporal hasarlar konuşulan dili anlamayı zorlaştırabilir.','Bir melodi dinle, sonra ritmi masaya hafifçe vur. Farklı bir ritimle değiştir ve hatalarını karşılaştır.'),
 occipital:area('Oksipital lob','Lobus occipitalis','#bd95fa','Başının arkasında. Gözlerinden gelen haberlerle renkleri ve çizgileri görmene yardım eder.','Birincil görme korteksi iç yüzde, kalkarin oluğun çevresindedir. Sol görme alanı sağ kortekste, sağ görme alanı sol kortekste temsil edilir.','thalamus temporal parietal','Tek taraflı hasarda iki gözün de aynı taraftaki görme alanı etkilenebilir.','Benzer iki resim arasındaki farkları ara. Dikkat ve görme birlikte çalışır. Daha hızlı bulmak tüm görmenin güçlendiği anlamına gelmez.'),
 cerebellum:area('Beyincik','Cerebellum','#f4c46c','Beyninin arka ve alt kısmında. Topu tutarken elinin tam zamanında kapanmasına yardım eder.','Omurilik ve beyin sapından duyu bilgisi ve hareket planının bir kopyasını alır. Derin çekirdekleri üzerinden talamusa ve beyin sapına düzeltme sinyali gönderir.','brainstem thalamus frontal','Bir yarımkürenin hasarı aynı taraftaki elin hedefi aşmasına veya hedefe varmadan durmasına neden olabilir.','Otururken bir hedefe parmağınla yavaşça dokun. Denemeler arasındaki sapmayı izle. Hızdan önce doğruluğa bak.'),
 brainstem:area('Beyin sapı','Truncus encephali','#f48aa1','Beyninle sırtındaki omuriliği birbirine bağlar. Uyurken bile nefesini düzenlemeye yardım eder.','Orta beyin, pons ve omurilik soğanından oluşur. Yükselen ve inen yollar, birçok kafa siniri çekirdeği ve uyanıklığı düzenleyen ağlar burada bulunur.','cerebellum thalamus frontal','Küçük bir bölgede çok sayıda yol bulunduğu için hasar aynı anda yüzü, vücudu ve yutmayı etkileyebilir.','Normal nefesini değiştirmeden birkaç soluk say. Bu bir gözlem etkinliğidir. Solunum merkezini büyütme yöntemi yoktur.'),
 insula:area('İnsula','Cortex insularis','#fa82bc','Beynin yanındaki derin kıvrımda saklıdır. Ağzına gelen tadı ve bedeninin içinden gelen haberleri fark etmene yardım eder.','Yan oluğun derininde, frontal, parietal ve temporal örtülerin altında uzanır. Tat, iç organ duyusu ve dikkati yöneltme ağlarıyla ilişkilidir.','thalamus cingulate amygdala','Bazı lezyonlar tat algısını veya iç bedensel duyumları etkileyebilir.','Susuzluk ile ağız kuruluğu arasındaki farkı sözcüklerle tarif et. Bu, duyumları adlandırma alıştırmasıdır.'),
 cingulate:area('Singulat korteks','Gyrus cinguli','#88d99d','Beyninin iki yarısının iç yüzünde uzanır. Bir hata fark edince dikkatini yeniden toplamana yardım eder.','Korpus kallozum üzerinde kavis çizer. Ön kesimler eylem seçimi ve bedensel yanıtla, arka kesimler anı ve yön bulma ağlarıyla ilişkilidir.','frontal insula hippocampus','Geniş ve iki taraflı ön hasar, kendiliğinden harekete başlama isteğini azaltabilir.','Bir yanlış yaptığında önce dur, sonra kuralı yeniden söyle. Bir sonraki denemede aynı hatayı yapıp yapmadığına bak.'),
 thalamus:area('Talamus','Thalamus','#ffd16c','Beyninin ortasında iki küçük durak var. Gözden, kulaktan ve deriden gelen haberleri farklı yerlere yollarlar.','Ayrı çekirdekleri ayrı devrelerdedir. Lateral genikulat çekirdek görmeyi, medial genikulat çekirdek işitmeyi iletir. Koku, ilk korteksine ulaşırken zorunlu bir talamus durağından geçmez.','occipital temporal parietal cerebellum','İlgili çekirdeğe göre duyu kaybı, ağrı veya uyanıklık değişikliği olabilir.','Bir sesin önce geldiği yönü, sonra yüksekliğini dinle. Dikkatin değişmesini gözle.'),
 hippocampus:area('Hipokampus','Hippocampus','#6ee1ca','Daha önce topunu nereye koyduğunu hatırlamana yardım eder. Her iki şakağının derininde birer tane bulunur.','Entorinal korteks üzerinden farklı duyulardan bilgi alır. Dentat girus, CA3 ve CA1 yeni olayları birbirinden ayıran ve ilişkilendiren devrelere katılır.','temporal amygdala cingulate','İki taraflı hasarda yeni olay anılarını kalıcılaştırmak güçleşebilir. Bazı beceriler öğrenilebilir.','Bir odadaki üç nesnenin yerini hatırla. Araya zaman koyup tekrar dene. Hatırlama puanın beyin hacmini ölçmez.'),
 amygdala:area('Amigdala','Corpus amygdaloideum','#ff8a74','Senin için önemli bir ses duyunca dikkatini oraya çevirmene yardım eder.','Hipokampusun önünde bulunan çekirdekler grubudur. Duyusal çağrışımları değerlendirir. Hipotalamus ve beyin sapına uzanan çıktılar bedensel yanıtlara katkı sağlar.','hippocampus temporal brainstem insula','Bazı duygu ipuçlarını tanıma veya bir uyaranın önemini öğrenme değişebilir.','Bir öyküde seni şaşırtan şeyi adlandır. Tek bir duygu tek bir çekirdekte oluşmaz.'),
 striatum:area('Bazal çekirdekler','Nuclei basales','#a997ff','Bir hareketi seçip başlamana ve tekrar ettikçe alışmana yardım eder.','Korteksin bilgisi striatuma gelir. Pallidum ve diğer çıkış çekirdekleri talamus üzerinden korteksle devre kurar. Modelde kaudat, putamen, pallidum ve accumbens birlikte gösterilir.','frontal thalamus brainstem','Farklı devrelerin bozulması hareket yavaşlığına ya da istemsiz hareketlere yol açabilir.','Parmaklarınla kısa bir örüntü oluştur. Birkaç kez dene ve bir gün sonra hatırladığın sırayı karşılaştır.'),
 callosum:area('Korpus kallozum','Corpus callosum','#eee1b5','Beyninin iki yarısı arasında haber taşıyan kalın bir lif köprüsüdür.','Orta hattı geçen miyelinli aksonlardan oluşur. Ön ve arka kısımlar farklı kortikal alanları bağlar. Görsel bilgi alışverişinde arka kalın bölüm önemlidir.','frontal parietal temporal occipital','Kesinti, belirli görevlerde bir yarımkürede edinilen bilginin diğerine aktarılmasını bozabilir.','İki elinle sırayla masaya hafifçe vur. İki elin eşgüdümünde pek çok ağ birlikte çalışır.')
}
export const surface=Object.keys(regions).slice(0,6)
export const inside=Object.keys(regions).slice(6)
export const tour=[
 {title:'Topu nasıl görürüz?',text:'Kırmızı topa bak. Toptan yansıyan ışık gözüne girer. Peki, beynin topu nasıl görür?',icon:'Sun'},
 {title:'Göz ışığı yakalar',text:'Gözünün arkasında ince bir tabaka var. Adı retina. Buradaki hücreler ışığı küçük sinyallere çevirir.',icon:'Eye'},
 {title:'Haber yola çıkar',text:'Göz siniri bu sinyalleri taşır. Yolun bir kısmı karşı tarafa geçer. Talamus haberi beyninin arkasına yollar.',region:'thalamus',icon:'Route'},
 {title:'Beynin arkası',text:'Mor renkle gösterilen oksipital lob, gözünden gelen bilgiyi işler. Başının arkasını elinle bulabilir misin?',region:'occipital',icon:'ScanEye'},
 {title:'Bu bir top!',text:'Kulağının üstündeki temporal lob, gördüğün şeyin bir top olduğunu anlamana yardım eder.',region:'temporal',icon:'Shapes'},
 {title:'Top nerede?',text:'Başının üstündeki parietal lob topun yerini bulmana yardım eder. Şimdi, görme bilgisini alan mor bölgeyi bul.',region:'parietal',icon:'LocateFixed'}
]
function path(title,icon,rows){
 return {title,icon,steps:rows.map(([label,text,region])=>({label,text,region}))}
}
export const routes=[
 path('Görme','Eye',[
  ['Retina','Çubuklar ve koniler ışığı elektriksel değişime dönüştürür. Ara hücreler ganglion hücrelerine bilgi iletir.'],
  ['Görme siniri','Ganglion hücrelerinin lifleri gözü terk eder. Kiazmada her retinanın burun tarafındaki lifler karşı tarafa geçer.'],
  ['Talamus','Optik traktus lateral genikulat çekirdeğe ulaşır. Buradan çıkan lifler optik radyasyonu oluşturur.','thalamus'],
  ['Görme korteksi','Oksipital lobun iç yüzündeki V1, karşı görme alanının haritasını taşır.','occipital'],
  ['Nesneyi tanıma','Alt temporal alanlara giden ağ nesnenin ne olduğunu ayırt etmeye katılır. Paralel bir yol parietal loba yönelir.','temporal']]),
 path('İşitme','Ear',[
  ['Kulak','Kulak zarı ve kemikçikler titreşimi kokleaya iletir. İç tüylü hücreler sinir uçlarına iletici salar.'],
  ['Beyin sapı','VIII. sinir koklear çekirdeklere ulaşır. Lifler iki yanlı yollarla ve üst zeytin kompleksi gibi duraklarla alt kollikulusa gider.','brainstem'],
  ['Talamus','Medial genikulat çekirdek bilgiyi işitme korteksine yollar.','thalamus'],
  ['İşitme korteksi','Temporal lobda farklı frekanslar düzenli temsil edilir. İki kulaktan gelen bilgiler birlikte işlenir.','temporal']]),
 path('İnce dokunma','Hand',[
  ['Parmak ucu','Derideki mekanik reseptörler basınçla uyarılır. Duyu nöronunun gövdesi arka kök ganglionundadır.'],
  ['Omurilik','Elin ince dokunma sinyali arka kordonun kama demetinde aynı taraftan yukarı çıkar.'],
  ['Omurilik soğanı','Kama çekirdeğinde nöron değişir. İkinci nöronun lifi karşıya geçerek medial lemniskusa katılır.','brainstem'],
  ['Talamus','VPL çekirdeği vücuttan gelen sinyali duyu korteksine iletir.','thalamus'],
  ['Duyu korteksi','Parietal lobun ön kısmı, karşı taraftaki dokunuşun yerini ayırır.','parietal']]),
 path('Ağrı ve sıcaklık','Thermometer',[
  ['Deri','Serbest sinir uçları dokuya zarar verebilecek ısı gibi uyaranlarla etkinleşebilir.'],
  ['Omurilik','Arka boynuzda bağlantı kurulur. Yeni lifler genellikle birkaç segment içinde ön beyaz birleşkeden karşıya geçer.'],
  ['Yükselen yol','Anterolateral sistem beyin sapı boyunca yükselir. Bazı dallar uyanıklık ağlarına gider.','brainstem'],
  ['Talamus','Farklı çekirdekler duyunun yer ve önem bilgisini farklı kortikal ağlara dağıtır.','thalamus'],
  ['Ağrı deneyimi','İnsula ve singulat korteks, duyu korteksiyle birlikte deneyime katılır. Ağrıyı tek bir merkez oluşturmaz.','insula']]),
 path('Elini oynat','Move',[
  ['Hedefi belirle','Parietal alanlar el ile hedefin konumunu ilişkilendirir.','parietal'],
  ['Hareket planı','Premotor alanlar ve motor korteks iniş sinyallerinin oluşturulmasına katılır.','frontal'],
  ['Çaprazlaşma','Kortikospinal lifler iç kapsül, orta beyin ve ponstan geçer. Çoğu alt medullada karşıya geçer.','brainstem'],
  ['Omurilik','Boyun düzeyindeki ön boynuz motor nöronlarına doğrudan ya da ara nöronlar üzerinden ulaşılır.'],
  ['El kası','Çevresel sinir uçları asetilkolin salar. Kas lifindeki nikotinik reseptörler etkinleşir ve kasılmaya giden süreç başlar.']]),
 path('Denge','Scale',[
  ['İç kulak','Yarım daire kanalları dönmeyi, otolit organları doğrusal ivmeyi ve yerçekimine göre eğimi algılar.'],
  ['Vestibüler çekirdekler','VIII. sinirin denge dalı beyin sapına ve doğrudan beyinciğe bilgi taşır.','brainstem'],
  ['Beyincik','Görme ve konum duyusuyla karşılaştırır. Vestibüler çekirdekleri etkileyerek uyumu ayarlar.','cerebellum'],
  ['Göz ve gövde','Beyin sapı devreleri göz kaslarına ve omurilik üzerinden duruş kaslarına komut gönderir.','brainstem']]),
 path('Koku','Wind',[
  ['Burun','Koku molekülleri burun tavanındaki duyu nöronlarının reseptörlerini uyarır.'],
  ['Koku soğancığı','İlk sinapslar glomerüllerde kurulur. Mitral ve püsküllü hücrelerin aksonları koku yoluna katılır.'],
  ['Piriform korteks','İlk kortikal hedeflere giderken talamusta zorunlu bir aktarma yoktur. Piriform korteksin bir kısmı temporal taraftadır.','temporal'],
  ['Çağrışım','Koku devrelerinin amigdalayla bağlantısı bir kokunun duygusal önem kazanmasına katkıda bulunur.','amygdala']]),
 path('Tat','Utensils',[
  ['Tat tomurcuğu','Tat hücreleri çözünmüş maddelere yanıt verir. VII, IX ve X. kafa sinirlerinin duyu lifleri haberi taşır.'],
  ['Beyin sapı','Lifler soliter yol çekirdeğinin üst kısmında sinaps kurar.','brainstem'],
  ['Talamus','VPM çekirdeğinin tatla ilişkili küçük hücreli bölümü bilgiyi kortekse iletir.','thalamus'],
  ['Tat korteksi','Ön insula ve frontal operkulum tat algısında rol alır. Koku da lezzeti değiştirir.','insula']])
]
