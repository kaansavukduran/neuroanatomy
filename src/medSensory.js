// Bölge anahtarları devredeki bir durağı gösterir. Göz, kök ve çevresel sinir
// vakalarında atlas işareti lezyonun konumunu temsil etmez.
export const medSensory = [
  {
    id: 'se-kornea', title: 'Göz kırpma refleksinin iki kolu', region: 'brainstem',
    steps: [
      ['İki kapağı karşılaştır', 'Doktorun muayene kaydında sağ korneadan gelen uyarıyla iki göz de kapanıyor. Sol korneadan gelen uyarıyla ikisi de açık kalıyor. Bu muayeneyi kendin deneme.',
        'Kornea refleksinin duyuyu getiren kolunda trigeminal sinirin oftalmik dalı (V1) görev alır. Kornea lifleri nazosiliyer sinir üzerinden beyin sapındaki trigeminal duyu sistemine ulaşır.'],
      ['Hareket yolunu izle', 'Sağdan haber geldiğinde iki kapak da kapanabildiğine göre her iki kapağa giden hareket komutu da iletilebiliyor.',
        'Spinal trigeminal çekirdekten çıkan ara bağlantılar iki taraftaki fasiyal motor çekirdeklere ulaşır. Her VII. sinir kendi tarafındaki orbicularis oculi kasını uyararak göz kapağını kapatır.'],
      ['Uyarı tarafını değiştir', 'İki kapak da yalnız soldan gelen uyarıda hareketsiz. İlk araştırılacak yer sol gözden gelen duyu yolu.',
        'Sol V1 afferent kolundaki bir kusur bu yanıt düzenini açıklayabilir. Sol VII. sinirin motor kolunda tam kayıp olsaydı hangi kornea uyarılırsa uyarılsın yalnız sol kapak kapanamazdı.']
    ],
    question: 'İki kornea ayrı ayrı değerlendirildiğinde her seferinde sol göz kapanıyor, sağ göz açık kalıyor. Hangi yol öncelikle incelenir?',
    options: ['Sol V1 duyu yolu', 'Sağ VII. sinirin motor yolu', 'Sağ V1 duyu yolu'],
    answer: 1,
    why: 'Sol kapağın her iki uyarıda kapanması, duyunun iki taraftan da ulaştığını gösterir. Yanıt eksikliği hep sağ kapakta kaldığı için sağdaki motor kol öne çıkar.',
    source: 'https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves'
  },
  {
    id: 'se-pupilla', title: 'Işık yer değiştirince iki göz bebeği', region: 'brainstem',
    steps: [
      ['İlk yanıtı oku', 'Muayenede ışık sağ göze geldiğinde iki göz bebeği de belirgin biçimde küçülüyor. İki gözdeki kasların da yanıt verebildiğini biliyoruz.',
        'Retinadan optik sinirle gelen bilgi orta beyindeki pretektal alana ulaşır. İki taraflı bağlantılar sayesinde her iki III. sinirin parasempatik lifleri, siliyer ganglionlar üzerinden iris sfinkterlerini etkinleştirir.'],
      ['Göreli farkı bul', 'Doktor aynı ışığı sol göze geçirince iki göz bebeği de biraz genişliyor. Sol gözden gelen ışık haberi daha zayıf olabilir.',
        'Işık sağlam taraftan daha az afferent sinyal üreten tarafa geçtiğinde iki gözde daralma komutu azalır. Bu göreli genişleme solda rölatif afferent pupilla defektini (RAPD) düşündürür.'],
      ['Sınırı anla', 'İki gözden de aynı ölçüde az haber geliyorsa bu karşılaştırma fark göstermeyebilir.',
        'RAPD özellikle asimetrik optik sinir hastalığında veya belirgin asimetrik retina hasarında görülebilir. Simetrik iki taraflı hastalığı dışlamaz. Göz bebeklerinin dinlenme çapları da eşit olabilir.']
    ],
    question: 'Sol RAPD şüphesinde ışık soldan sağa geçince motor kollar sağlamsa ne beklenir?',
    options: ['Yalnız sağ göz bebeği daralır.', 'İki göz bebeği daha da genişler.', 'İki göz bebeği de daha çok daralır.'],
    answer: 2,
    why: 'Sağ gözden gelen daha güçlü sinyal iki tarafta da daralma yanıtını artırır. Burada karşılaştırılan özellik, iki gözün taşıdığı ışık bilgisidir.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5365042/'
  },
  {
    id: 'se-vor', title: 'Baş dönerken bakış nasıl sabit kalır?', region: 'brainstem',
    steps: [
      ['İki yönü ayır', 'Bir kişi karşıdaki saati izliyor. Başı sola dönerken gözleri başına göre sağa kayıyor. Böylece saatin görüntüsü fazla oynamıyor.',
        'Yatay vestibülo-oküler refleks (VOR), görüntünün retina üzerinde kaymasını azaltır. Sola baş dönüşü başladığında sol yatay yarım daire kanalının etkinliği artar. Sinyal VIII. sinirin vestibüler dalıyla sol vestibüler çekirdeklere ulaşır.'],
      ['Sol kulaktan iki göze', 'Sol iç kulaktan gelen haber sağ gözün dışa, sol gözün içe dönmesine yardım eder. İki göz aynı hedefte kalır.',
        'Sol vestibüler çekirdeklerden sağ abdusens çekirdeğine uyarıcı bağlantılar gider. Sağ lateral rektus kasılır. Ara nöronlar sol medial longitudinal fasikül üzerinden III. sinirin sol medial rektus alt çekirdeğini etkinleştirir.'],
      ['Hedefe geri dönüşü yorumla', 'Denge laboratuvarındaki kayıtta baş sola dönerken gözler hedefi kaçırıyor. Kısa ve hızlı bir göz hareketiyle yeniden saate dönüyorlar.',
        'Sola dönüşte yetersiz telafi ve düzeltici sakkad, o yöndeki VOR kazancının düşmüş olabileceğini gösterir. Kazanç, göz ile baş hızlarının büyüklükleri karşılaştırılarak değerlendirilir. Tek bulgu hasarın yerini kesinleştirmez.']
    ],
    question: 'Baş sağa dönerken sabit hedefi izleyen gözlerde hangi kas çiftinin etkinliği artar?',
    options: ['Sol lateral rektus ve sağ medial rektus', 'Sağ lateral rektus ve sol medial rektus', 'Her iki medial rektus'],
    answer: 0,
    why: 'Sağa baş dönüşünü dengelemek için gözler sola yönelir. Sol göz dışa, sağ göz içe döner.',
    source: 'https://openbooks.lib.msu.edu/neuroscience/chapter/vestibular-system/'
  },
  {
    id: 'se-dil', title: 'Dilin aynı yerinden iki ayrı haber', region: 'insula',
    steps: [
      ['Dokunma ile tadı ayır', 'Bir kişi dilinin sol ön yanında yiyeceğin temasını hissediyor. Aynı yerde tatlı ile tuzluyu ayırmakta zorlanıyor.',
        'Dilin ön üçte ikisinde genel duyu büyük ölçüde trigeminal sinirin mandibular dalından (V3) gelen lingual sinirle taşınır. Tat lifleri bu sinirle bir süre birlikte ilerler, sonra VII. sinirin korda timpani dalına katılır.'],
      ['Hangi yol ayrılıyor?', 'Dilin arkasında tat algısı korunmuş. Ön taraftan tat getiren dalın, dokunma yolundan ayrıldığı kısmı düşün.',
        'Korda timpani orta kulaktan geçer. Bu dalın tek başına etkilenmesi aynı tarafta ön dilde tadı azaltabilir. Dilin arka üçte birinden gelen tat duyusunu ağırlıklı olarak IX. sinir taşır.'],
      ['Beyindeki durakları izle', 'Ağızdan gelen tat haberleri önce beyin sapına, sonra talamusa ulaşır. Tadı ayırt etmeye yardım eden bölgelerden biri insuladır.',
        'VII, IX ve X. sinirlerin tat lifleri soliter traktus çekirdeğinin rostral kısmında sonlanır. Tat bilgisi talamusun ventral posteromedial çekirdeğinin küçük hücreli bölümünden ön insula ve frontal operkuluma iletilir.']
    ],
    question: 'Sol ön dilde tat azalırken aynı yerde dokunma duyusunun korunması en çok hangi dalın tek başına etkilenmesiyle uyumludur?',
    options: ['Sol glossofaringeal sinir', 'Sol korda timpani', 'Sağ hipoglossal sinir'],
    answer: 1,
    why: 'Korda timpani ön dilin tat liflerini taşır. Bu dal tek başına etkilendiğinde V3 üzerinden taşınan temas duyusu korunabilir.',
    source: 'https://openbooks.lib.msu.edu/neuroscience/chapter/taste/'
  },
  {
    id: 'se-koku', title: 'Tatlıyı seçiyor ama çileği tanımıyor', region: 'frontal',
    steps: [
      ['Tat ve aromayı ayır', 'Bir kişi reçelin tatlı olduğunu biliyor. Çilek reçeliyle kayısı reçelinin kokusunu ise ayırt edemiyor.',
        'Çiğneme sırasında uçucu maddelerin genizden burun boşluğuna ulaşmasına retronazal koku alma denir. Temel tatlar korunurken yiyeceklerin karakteristik aromasının kaybı olfaktör işlevi araştırmayı gerektirir.'],
      ['İnce liflerin yolunu bul', 'Kafa çarpmasından sonra başlamış bir koku kaybı düşün. Burnun üstündeki ince kemik deliklerinden geçen koku lifleri etkilenmiş olabilir.',
        'Koku reseptör nöronlarının aksonları etmoid kemiğin kalbursu plağını geçip frontal lobun altında bulunan olfaktör bulbusun glomerüllerine ulaşır. Travma bu lifleri, bulbusu veya daha merkezi koku alanlarını etkileyebilir.'],
      ['Sonucu doğru yorumla', 'Kokuyu hiç fark etmemekle fark edip adını söyleyememek farklı güçlüklerdir. Doktor bu becerileri ayrı değerlendirir.',
        'Koku eşiği, kokuları birbirinden ayırma ve tanıma farklı ölçümlerdir. Tanıma bellek ve dile de dayanır. Piriform korteks ile orbitofrontal ağlar koku işlemeye katılır. Tek test olası hasarı belirli bir beyin bölgesine yerleştiremez.']
    ],
    question: 'Tatlı ve tuzlu ayırt ediliyor ama hem burundan alınan kokular hem yiyecek aromaları zayıf. Önce hangi duyusal işlev incelenmelidir?',
    options: ['Koku alma', 'Dilin hareketi', 'İşitme'],
    answer: 0,
    why: 'Koku bilgisi hem çevredeki kokuları hem de çiğneme sırasında gelen aromaları ayırt etmeye katkıda bulunur. Temel tatlar farklı yollarla taşınır.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3341581/'
  },
  {
    id: 'se-kiazma', title: 'İki gözün dış kenarları kaybolursa', region: 'occipital',
    steps: [
      ['İki haritayı yan yana koy', 'Görme alanı ölçümünde sağ gözün sağ yanı, sol gözün sol yanı eksik. Kişi karşısındaki nesneyi görebiliyor ama iki yandaki nesneleri kaçırıyor.',
        'Her gözde görme alanının şakak tarafındaki yarısının kaybına bitemporal hemianopsi denir. İki gözde kaybın farklı taraflarda olması, tek yarımkürede görülen homonim kayıptan ayrılmasına yardım eder.'],
      ['Görüntüyü retinaya taşı', 'Gözün dış yanda gördüğü bir cismin ışığı retinanın buruna yakın yarısına düşer. İki gözde hangi liflerin ortak bir yerden geçtiğini düşün.',
        'Nazal yarı retinalardaki ganglion hücrelerinin aksonları optik kiazmada karşıya geçer. Temporal retina lifleri aynı tarafta ilerler. Kiazmanın orta bölümündeki bası, iki gözün çaprazlanan liflerini birlikte etkileyebilir.'],
      ['Komşu yapıları ekle', 'İki gözün haberleri beynin arkasına gitmeden önce bu kavşaktan geçer. Kavşağın hemen altındaki hipofiz bölgesinde büyüyen bir oluşum ona baskı yapabilir.',
        'Kiazma sella turcicanın üzerindedir. Yukarı uzanan bir hipofiz adenomu olası nedenlerden biridir. Alan kusuru asimetrik veya eksik olabilir. Tek başına bu dağılım belirli bir kitleyi kanıtlamaz.']
    ],
    question: 'Sağ gözde sağ, sol gözde sol görme yarısını taşıyan lifler hangi noktada birbirine yaklaşır?',
    options: ['Sol optik traktusta', 'Sağ oksipital kortekste', 'Optik kiazmanın orta kesiminde'],
    answer: 2,
    why: 'Her iki dış görme yarısı da nazal retinaya yansır. Bu iki lif grubu kiazmanın ortasında çaprazlanır.',
    source: 'https://www.msdmanuals.com/professional/eye-disorders/optic-nerve-disorders/the-optic-pathway'
  },
  {
    id: 'se-kadran', title: 'İki gözde aynı üst köşe eksik', region: 'temporal',
    steps: [
      ['Ortak kaybı adlandır', 'Bir kişi tam karşıya bakarken her gözle ayrı ayrı yapılan ölçümde sağ üst köşeyi kaçırıyor. Eksik köşe iki gözde de aynı.',
        'Bu örüntü sağ üst homonim kadran kaybıdır. Görme alanının sağ yarısına ait lifler kiazmadan sonra solda ilerler. Aranacak bölge sol optik traktustan sol görme korteksine uzanan yol üzerindedir.'],
      ['Üstten geleni aşağıda ara', 'Yukarıdan gelen görüntü retinanın alt yarısına düşer. Talamustan sonra onun haberini taşıyan bazı lifler şakak tarafına doğru bir kıvrım yapar.',
        'Lateral genikulat çekirdekten çıkan alt optik radyasyon lifleri temporal lobda öne kıvrılarak Meyer halkasını oluşturur. Karşı üst görme kadranı kalkarin oluğun alt kıyısında temsil edilir.'],
      ['Birden fazla olasılık bırak', 'Şakak bölgesine yakın bir işlemden sonra bu kayıp fark edilmişse kıvrım önem kazanır. Aynı köşenin haberi yolun sonunda da kesilebilir.',
        'Sol Meyer halkası tutulumu sağ üst kadran kaybı yapabilir. Sol oksipital lobun alt kalkarin korteksindeki sınırlı bir lezyon da benzer alan kusuru oluşturabilir. Kesin yer için diğer bulgularla görüntüleme birlikte yorumlanır.']
    ],
    question: 'Sağ temporal lobdaki Meyer halkasının sınırlı tutulumu en çok hangi alan kaybıyla uyumludur?',
    options: ['İki gözde sağ alt kadran', 'İki gözde sol üst kadran', 'Yalnız sağ gözde üst yarı'],
    answer: 1,
    why: 'Sağdaki optik radyasyon sol görme alanını taşır. Temporal lobda kıvrılan alt lifler bu alanın üst bölümünü temsil eder.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7089649/'
  },
  {
    id: 'se-yansiyan', title: 'Ağrı neden omuzda hissedilir?', region: 'insula',
    steps: [
      ['Kaynağı ve hissedilen yeri ayır', 'Bir vakada sol omuz ağrısı var. İncelemede sol tarafta akciğerlerin altındaki solunum kasının yüzeyinde tahriş görülüyor. İkisi nasıl bağlantılı olabilir?',
        'Diyaframın merkezi bölümünü örten zarların irritasyonu aynı taraftaki omuzda yansıyan ağrı oluşturabilir. Örneğin dalak çevresinden yayılan kan sol diyaframı tahriş ettiğinde sol omuz ağrısı görülebilir. Buna Kehr bulgusu denir.'],
      ['Ortak düzeyi bul', 'Diyaframdan gelen bazı duyu lifleri boyundaki omuriliğe ulaşır. Omuz derisinden gelen lifler de buraya yakın bir yere gelir.',
        'Frenik sinirin duyu lifleri C3, C4 ve C5 düzeylerine ulaşır. Omuzun üst bölümünden bilgi taşıyan supraklaviküler sinirler ağırlıklı olarak C3 ve C4 kökenlidir. Bu segmentler örtüşür.'],
      ['Beyin yeri nasıl kestiriyor?', 'İçeriden ve deriden gelen haberler ortak hücrelere ulaşabilir. Bu yüzden kişi ağrıyı omuzda hissedebilir.',
        'Yakınsama açıklamasına göre farklı kaynakların ortak ikinci nöronları uyarması, kaynağın karıştırılmasına katkıda bulunur. İnsula ağrı deneyimine katılan alanlardan biridir. Tek başına omuz ağrısı belirli bir iç organ sorununu göstermez.']
    ],
    question: 'Diyafram tahrişi ile omuzda hissedilen ağrı arasındaki bağlantıyı en iyi hangi bilgi açıklar?',
    options: ['İki kaynaktan gelen duyuların boyundaki omurilik düzeylerinde örtüşmesi', 'Frenik sinirin omuz kaslarını da çalıştırması', 'Omuz derisi ile diyaframın aynı çevresel sinirle uyarılması'],
    answer: 0,
    why: 'Frenik sinirle gelen duyular ve omuz derisinden gelen duyular ortak omurilik düzeylerine ulaşabilir. Bu örtüşme, yansıyan ağrı için olası bir mekanizmadır.',
    source: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis'
  },
  {
    id: 'se-agri', title: 'Beyinden omuriliğe inen ağrı yolları', region: 'brainstem',
    steps: [
      ['Aynı uyarı, farklı deneyim', 'Bir kişi aynı yerdeki ağrısını gün içinde bazen daha hafif, bazen daha yoğun hissediyor. Ağrının şiddetini hangi sinir devreleri değiştirebilir?',
        'Olası doku hasarıyla ilgili sinirsel kodlamaya nosisepsiyon denir. Omuriliğin arka boynuzunda iletim değişebilir. Ağrı deneyimi duyusal bilgiyle birlikte dikkat, beklenti ve duygusal bağlamdan da etkilenebilir.'],
      ['Yukarıdan gelen etkiyi izle', 'Beyin bedenden haber alır. Aynı zamanda aşağıya bilgi göndererek omuriliğin hangi haberleri ne kadar güçlü ileteceğini etkiler.',
        'Orta beyinde su kanalını çevreleyen periakuaduktal gri madde (PAG), singulat korteks ve amigdala gibi yapılardan bilgi alır. Rostral ventromedial medulla (RVM) üzerinden omurilik arka boynuzundaki devreleri etkileyebilir.'],
      ['İki olası sonuç', 'Bu yollar bazı durumlarda iletimi azaltır, bazı durumlarda artırır. Kişinin hissettiği ağrı her iki durumda da gerçektir.',
        'RVM’deki farklı hücre toplulukları nosiseptif iletimi kolaylaştırabilir veya baskılayabilir. Hayvan çalışmalarındaki ON ve OFF hücreleri bu ayrımın örnekleridir. Tek kişinin ağrı puanından hangi devrenin baskın olduğu belirlenemez.']
    ],
    question: 'PAG ile RVM arasındaki bağlantının omurilikteki temel etkisi hangisidir?',
    options: ['Ağrı liflerinin karşıya geçeceği omurilik düzeyini belirlemek', 'Arka sütundaki titreşim liflerini talamusa aktarmak', 'Arka boynuzdaki nosiseptif iletimi değiştirmek'],
    answer: 2,
    why: 'İnen devreler arka boynuzdaki haber aktarımını düzenler. Etkinleşen hücrelere ve bağlama göre etki artış ya da azalma yönünde olabilir.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2964993/'
  },
  {
    id: 'se-kok', title: 'Ayağı kaldıran sinir mi, kök mü?', region: 'frontal',
    steps: [
      ['Ortak bulguyu tanı', 'Yürürken sağ ayağının önü yere takılan bir kişi düşün. Muayenede ayağını yukarı kaldırmakta zorlanıyor. Sorun hareket yolunun hangi kısmında olabilir?',
        'Frontal motor korteksten çıkan komutlar omurilikte alt motor nöronlara ulaşır. Düşük ayak merkezi veya çevresel nedenlerle oluşabilir. İki olası çevresel yerleşim L5 sinir kökü ve ortak fibular sinirdir.'],
      ['Duyu haritasının sınırı', 'Kişi ayağının üstünde uyuşma da hissediyor. Bu bölge iki olasılıkta da etkilenebilir. Ayrım için başka bir hareket seçmek gerekir.',
        'L5 dermatomu ile fibular sinirin duyu alanı bacağın dış yanında ve ayak sırtında örtüşür. Ayak bileğini yukarı kaldıran kasların zayıflığı da iki durumda görülebilir.'],
      ['Aynı kök, başka sinir', 'Kişi ayağının tabanını içe çevirmekte ve bacağını yana açmakta da zorlanıyor. Bu hareketlerin komutları ayağı kaldırandan farklı sinirlerle gider.',
        'İçe çevirmede tibial sinirin uyardığı tibialis posterior, kalça abdüksiyonunda üst gluteal sinirin uyardığı gluteus medius rol alır. İkisi de L5 lifleri taşır. Birlikte güçsüzlükleri izole fibular nöropatinin ötesinde bir yerleşim düşündürür.']
    ],
    question: 'Düşük ayakta hangi ek bulgu, izole fibular sinir hasarına kıyasla L5 kök tutulumunu daha çok destekler?',
    options: ['Ayak sırtında uyuşma', 'Kalçadan bacağı yana açmada güçsüzlük', 'Ayak parmaklarını yukarı kaldırmada güçsüzlük'],
    answer: 1,
    why: 'Kalçayı yana açan kaslara L5 lifleri farklı bir çevresel sinirle ulaşır. Birden fazla sinirin alanını etkileyen bulgular daha yukarıdaki ortak bir sorunu düşündürür. Kesin ayrım için ek inceleme gerekebilir.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4942461/'
  }
]
