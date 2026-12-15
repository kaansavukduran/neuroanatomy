// "brainstem" beyin sapının genel konumunu gösterir. İlk üç ders, bu düzeyin
// aşağısındaki omurilikle ilgilidir. Olgular anatomi öğretmek için kurgulandı.
const msd = 'https://www.msdmanuals.com/professional/neurologic-disorders/'
const spinal = msd + 'spinal-cord-disorders/'
const gaze = msd + 'neuro-ophthalmologic-and-cranial-nerve-disorders/'
const posterior = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7710193/'

export const medTracts = [
  {
    id: 'tr-on-kord', title: 'Omurilikte hangi duyu korundu?', region: 'brainstem',
    steps: [
      ['Bir sınır bul', 'Bir kişinin iki bacağı birden güçsüzleşiyor. Gövdesinde belli bir çizginin altında sıcaklığı daha az hissediyor. Yüzü ve kolları etkilenmiyor.',
        'İki bacakta güç kaybına gövdede bir duyu seviyesinin eşlik etmesi torakal omuriliği düşündürür. Derideki sınır, etkilenen omurilik segmentiyle bire bir örtüşmeyebilir.'],
      ['Yolları karşılaştır', 'Ayak parmağı hangi yöne oynatılmış, kişi anlayabiliyor. Titreşimi de hissediyor. Demek ki bazı duyu yolları hâlâ çalışıyor.',
        'Arka sütunlar bilinçli eklem konumu ve titreşim duyusunu taşır. Ağrı ve sıcaklık bilgisini ileten anterolateral sistem ile istemli hareketi yöneten kortikospinal yollar daha önde ve yanda seyreder.'],
      ['Damar alanını düşün', 'Omuriliğin önüne ve arkasına kan getiren damarlar farklıdır. Ön taraf etkilenirse arkadan geçen bazı haberler korunabilir.',
        'Ön spinal arter çoğunlukla omuriliğin ön üçte ikisini besler. Hızlı gelişen iki taraflı motor kayıp, ağrı ve sıcaklık duyusunda azalma, arka sütun işlevlerinin görece korunması ön omurilik sendromuyla uyumludur.']
    ],
    question: 'Bu kişide arka sütunların çalıştığını en iyi hangi gözlem destekler?',
    options: ['İki dizini de kendi başına bükmesi', 'Ayak parmağının yönünü görmeden bilmesi', 'Sağ ayağında serinliği ayırt etmesi'],
    answer: 1,
    why: 'Eklem konumunun bilince ulaşmasında arka sütunlar görev alır. Serinlik ve istemli hareket başka yolları sınar.',
    source: spinal + 'spinal-cord-infarction'
  },
  {
    id: 'tr-sirinks', title: 'Omuzlarda seçici duyu kaybı', region: 'brainstem',
    steps: [
      ['Bir pelerin düşün', 'Omuzları ve iki kolu örten bir pelerin düşün. Bir kişi tam bu bölgelerde sıcağı ve ağrıyı daha az hissediyor. Bacaklarında böyle bir kayıp yok.',
        'Boyun omuriliğindeki santral bir lezyon, yalnız belirli segmentlerden gelen ağrı ve sıcaklık duyusunu iki taraflı bozabilir. Lezyonun hem üstünde hem altında duyunun korunabildiği bu dağılıma askıda duyu kaybı denir.'],
      ['Geçiş yerini bul', 'Isı bilgisini taşıyan lifler omuriliğin ortasına yakın bir yerde karşıya geçer. Ortada küçük bir boşluk büyürse iki yönden geçen lifleri etkileyebilir.',
        'Arka boynuzdaki ikinci nöronların aksonları ön beyaz komissürden çaprazlanır. Servikal siringomiyelide sıvı dolu boşluk bu lifleri etkilerken arka sütunlar başlangıçta korunabilir. Buna ayrışmış duyu kaybı denir.'],
      ['Ellere de bak', 'Zamanla el kaslarında incelme ve güçsüzlük de başlıyor. Aynı yerdeki boşluk genişleyip hareket hücrelerine ulaşmış olabilir.',
        'Ön boynuz motor nöronlarının tutulumu ilgili seviyede atrofi ve refleks azalması yapabilir. Daha dıştaki lateral kortikospinal yollar etkilenirse bacaklarda spastik güçsüzlük eklenebilir.']
    ],
    question: 'Kollarda iki taraflı ısı kaybı varken titreşim duyusu korunuyorsa öncelikle hangi geçiş yeri düşünülür?',
    options: ['Omuriliğin ön beyaz komissürü', 'Medulladaki piramidal çapraz', 'İki yarımküre arasındaki korpus kallozum'],
    answer: 0,
    why: 'Ağrı ve sıcaklık lifleri omurilikte ön beyaz komissürden geçer. Piramidal çapraz başlıca hareket liflerine aittir.',
    source: spinal + 'syrinx-of-the-spinal-cord-or-brain-stem'
  },
  {
    id: 'tr-kombine', title: 'Karanlıkta dengenin bozulması', region: 'brainstem',
    steps: [
      ['Görme neyi telafi eder?', 'Bir kişi yürürken sık sık ayaklarına bakıyor. Ortam karardığında dengesini koruması zorlaşıyor. Ayaklarının yerini hissetmekte güçlük çekiyor olabilir.',
        'Ayaklarda vibrasyon ve eklem pozisyonu duyusunun azalması duyusal ataksiye yol açabilir. Görsel bilgi bu kaybı kısmen telafi eder. Bu bulgu tek başına omurilik ile çevresel sinir tutulumunu ayırt ettirmez.'],
      ['İkinci yolu ekle', 'Muayenede bacakların sertleştiği de görülüyor. Hem bacaklardan gelen yer bilgisi hem de bacaklara giden hareket komutları etkilenmiş olabilir.',
        'Arka sütun tutulumuna lateral kortikospinal yol bulguları eklenirse kombine bir omurilik tablosu düşünülür. Spastisite ve ekstansör plantar yanıt, üst motor nöron tutulumunu destekler.'],
      ['Refleksler neden farklı?', 'Diz refleksi canlıyken ayak bileği refleksi zayıf olabilir. Çünkü ayak bileğine giden sinirler de etkilenebilir.',
        'B12 vitamini eksikliğiyle ilişkili subakut kombine dejenerasyona periferik nöropati eşlik edebilir. Aşil refleks arkının bozulması, merkezi tutulumun beklenen refleks artışını örtebilir. Nedeni belirlemek için ek değerlendirme gerekir.']
    ],
    question: 'Titreşim kaybı ile bacaklarda spastisiteyi birlikte hangi iki yol açıklar?',
    options: ['Spinotalamik ve işitme yolları', 'Arka sütun ve optik traktus', 'Arka sütun ve lateral kortikospinal yol'],
    answer: 2,
    why: 'Titreşim duyusu arka sütunla taşınır. Kas tonusundaki spastik artış ise inen motor yolların tutulmasıyla uyumludur.',
    source: spinal + 'subacute-combined-degeneration'
  },
  {
    id: 'tr-medial-medulla', title: 'Dil solda, güç kaybı sağda', region: 'brainstem',
    steps: [
      ['Dil hangi yana sapıyor?', 'Bir kişi dilini dışarı çıkardığında dil sola sapıyor. Sol yarısı güçsüz kalınca sağ yarısı dili sola doğru itiyor.',
        'Sol hipoglossal çekirdeğin veya buradan çıkan XII. sinir liflerinin lezyonu sol genioglossus kasını zayıflatır. Alt motor nöron tipi bu bulgu lezyonun tarafı için ipucudur.'],
      ['Kol ve bacağı ekle', 'Sağ kol ve sağ bacak da güçsüz. Dil ile bedenin farklı yanlarının etkilenmesi bizi beyin sapında yolların yan yana olduğu bir yere götürüyor.',
        'Medulla oblongata, beyin sapının omuriliğe komşu en alt kısmıdır. Sol piramitte aşağı inen kortikospinal lifler henüz karşıya geçmemiştir. Bu nedenle sol medial medulla hasarı sağ hemiparezi yapabilir.'],
      ['Derin duyuyla doğrula', 'Kişi sağ ayağındaki titreşimi de az hissediyor. Bu kez ayaktan yukarı çıkan bir yolun nerede karşıya geçtiğini düşün.',
        'Arka sütun çekirdeklerinden çıkan lifler alt medullada çaprazlanıp medial lemniskusu oluşturur. Sol medial lemniskus sağ bedenin bilgisini taşır. Piramit ve XII. sinir liflerinin eşlik eden tutulumu Dejerine sendromunu düşündürür.']
    ],
    question: 'Aynı örüntünün sağ medial medullada oluşması durumunda hangi bulgu ikilisi beklenir?',
    options: ['Dil sola sapar, sol bacak güçsüzdür.', 'Dil sağa sapar, sağ bacak güçsüzdür.', 'Dil sağa sapar, sol bacak güçsüzdür.'],
    answer: 2,
    why: 'Hipoglossal lifler aynı taraftaki dili çalıştırır. Medullanın bu düzeyindeki piramit ise karşı beden yarısına gidecek lifleri içerir.',
    source: posterior
  },
  {
    id: 'tr-lateral-medulla', title: 'Kısık ses ve küçük göz bebeği', region: 'brainstem',
    steps: [
      ['Sesin izini sür', 'Bir kişinin sesi kısılıyor, yutması güçleşiyor. Sağ damağı daha az hareket ediyor. Damak ve gırtlak kaslarına komut veren hücreleri ara.',
        'Nucleus ambiguus medullanın yan bölümündedir. IX. ve özellikle X. kafa siniriyle giden motor liflerin etkilenmesi yutma güçlüğüne, ses kısıklığına ve aynı tarafta damak güçsüzlüğüne yol açabilir.'],
      ['Göz kapağını ekle', 'Sağ göz kapağı hafif düşük. Aynı gözün bebeği de daha küçük. Bu iki bulgu, göz bebeğini büyüten yolun aynı tarafta kesintiye uğradığını düşündürüyor.',
        'Beyin sapının yanından inen sempatik liflerin hasarı aynı tarafta miyozis ve hafif pitozis yapabilir. Horner sendromunun bu bulguları, göz küresini hareket ettiren kaslar sağlamken de görülür.'],
      ['Denge ve duyuyu birleştir', 'Kişi sağa doğru savruluyor. Sağ yüzünde ve sol gövdesinde sıcaklığı daha zor ayırt ediyor. Bu haberlerin hepsi sağ tarafta birbirine yakın geçiyor.',
        'Sağ alt beyincik sapı, spinal trigeminal çekirdek ve traktus ile spinotalamik yolun birlikte tutulumu lateral medullayı işaret eder. Wallenberg sendromu vertebral arter veya arka alt beyincik arteri alanında görülebilir.']
    ],
    question: 'Bu vakada küçük göz bebeği ile hafif kapak düşüklüğünü hangi yapı açıklar?',
    options: ['Sağ hipoglossal çekirdek', 'Sağdaki inen sempatik lifler', 'Sol medial lemniskus'],
    answer: 1,
    why: 'İnen sempatik yol göz bebeğinin genişlemesine ve üst kapağın açık kalmasına katkı verir. Aynı tarafta iki işlevin birlikte azalması Horner bulgularını oluşturur.',
    source: posterior
  },
  {
    id: 'tr-lateral-pons', title: 'Baş dönmesine yüz güçsüzlüğü eklenirse', region: 'brainstem',
    steps: [
      ['Yüzün tamamına bak', 'Bir kişi sağ kaşını kaldıramıyor. Sağ gözünü sıkıca kapatamıyor. Gülümserken ağzının sağ yanı da daha az hareket ediyor.',
        'Alın, göz çevresi ve ağız kaslarının aynı tarafta güçsüzlüğü VII. sinirin alt motor nöron tipinde tutulumuna uyar. Bu örüntü, fasiyal çekirdeğin veya pons içinde ilerleyen liflerinin hasarında da görülebilir.'],
      ['İşitme ve dengeyi ekle', 'Kişi sağ kulağıyla sesleri daha az duyuyor. Başının döndüğünü de söylüyor. İşitme ve denge yolları yüz sinirinin yakınından geçer.',
        'Beyin sapının orta bölümü olan ponsun alt ve yan kesimleri VIII. sinirin girişine ve vestibüler çekirdeklere komşudur. Bu bölgenin damar alanındaki bir lezyonda iç kulak dolaşımı da etkilenebilir.'],
      ['Karşı taraftaki ipucu', 'Sol kol ve bacakta sıcaklık hissi de azalmış. Yüz ve kulak bulgularını karşı taraftaki duyu kaybıyla birleştir.',
        'Sağ lateral ponsta spinotalamik yol sol gövde ve ekstremitelerden bilgi taşır. Orta beyincik sapı da etkilenirse sağda ataksi görülebilir. Bu birliktelik ön alt beyincik arteri olan AICA’nın dağılımına uyar.']
    ],
    question: 'Yüz güçsüzlüğü ve baş dönmesi olan bu kişide hangi ek bulgu, lezyonun beyin sapında olduğunu en güçlü biçimde destekler?',
    options: ['Sol kol ve bacakta ısı duyusunun azalması', 'Sağ gözün kapanmasında zorluk', 'Sağ ağız köşesinin düşük olması'],
    answer: 0,
    why: 'Karşı bedendeki duyu kaybı uzun bir duyu yoluna işaret eder. Gözün kapanması ve ağız köşesinin hareketi ise tek başına yüz siniriyle de açıklanabilir.',
    source: posterior
  },
  {
    id: 'tr-kilitli', title: 'Hareket yokken iletişim', region: 'brainstem',
    steps: [
      ['Yanıtı gözlerde ara', 'Bir kişi kollarını ve bacaklarını oynatamıyor. Konuşamıyor. Ancak kendisinden istendiğinde önce yukarı, sonra aşağı bakıyor.',
        'Komutla tekrarlanabilen amaçlı göz hareketleri farkındalığın korunduğunu destekler. Dört uzuvda felç ve konuşma seslerini oluşturamama, kişinin söyleneni anlayıp anlamadığını tek başına göstermez.'],
      ['İnen komutları izle', 'Beyinden yüz kaslarına, kollara ve bacaklara giden yollar ponsun önünde yan yana uzanır. İki yan da etkilenirse kişi hareketle yanıt vermekte zorlanır.',
        'İki taraflı ventral pons lezyonu kortikospinal yolları etkileyerek tetrapleji, kortikobulber yolları etkileyerek anartri yapabilir. Anartride sorun konuşma hareketlerini üretmededir. Dilin anlaşılması korunabilir.'],
      ['Korunan işlevi açıkla', 'Ponsun arkasındaki uyanıklık yolları ile daha yukarıdaki göz hareketi devreleri çalışmayı sürdürebilir. Böylece kişi bakışıyla yanıt verebilir.',
        'Klasik kilitli kalma sendromunda pontin tegmentumdaki uyanıklık ağı ile orta beyindeki dikey bakış devreleri görece korunur. Tam ve kısmi biçimleri de vardır. Tek bir göz hareketi gözlemiyle bilinç düzeyi belirlenemez.']
    ],
    question: 'Kişi komutla yukarı bakabiliyor ama konuşamıyor ve dört uzvunu oynatamıyorsa hangi yerleşim klasik örüntüye en uygundur?',
    options: ['Tek taraflı arka sütun', 'İki taraflı ventral pons', 'Tek taraflı görme korteksi'],
    answer: 1,
    why: 'Ponsun önündeki iki taraflı motor yolların tutulması yaygın hareket kaybını açıklar. Arkadaki uyanıklık ağları ve daha yukarıdaki dikey bakış devreleri korunabilir.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC549115/'
  },
  {
    id: 'tr-altinci', title: 'Tek göz mü, iki göz mü?', region: 'brainstem',
    steps: [
      ['Sağa bakışı kur', 'Sağa bakarken sağ göz kulağa, sol göz buruna doğru döner. Bu iki hareketi eşleştiren haber ponsun sağında düzenlenir.',
        'Sağa hızlı bakışta sağ paramedyan pontin retiküler formasyon (PPRF), aynı taraftaki abdusens çekirdeğini uyarır. Bu VI. sinir çekirdeği, dördüncü ventrikül tabanına yakın yerleşir.'],
      ['İki çıkışı ayır', 'Bu çekirdekte iki grup hücre vardır. Biri sağ gözü dışa çevirir. Diğeri, sol gözü içe çevirecek olan hücrelere haber verir.',
        'Motor nöronların aksonları sağ VI. sinirle lateral rektus kasına gider. Ara nöronlar orta hattı geçip sol medial longitudinal fasikülde (MLF) yükselir ve III. sinirin medial rektus alt çekirdeğine ulaşır.'],
      ['Sinir ve çekirdeği karşılaştır', 'Sağa bakarken yalnız sağ göz yerinde kalıyorsa onun kasına giden yolu düşün. İki göz de sağa dönemiyorsa ortak komutun verildiği bölgeyi düşün.',
        'İzole sağ VI. sinir hasarı sağ gözün dışa dönüşünü, yani abdüksiyonu kısıtlar. Tam sağ abdusens çekirdeği lezyonu iki çıkışı da keser ve sağa eşlenik bakış felci yapar. PPRF hasarı da sağa hızlı bakışı bozabilir.']
    ],
    question: 'Sol VI. sinir çekirdeği tümüyle etkilenirse, tek başına sol VI. sinir lezyonuna hangi bulgu eklenir?',
    options: ['Sola bakarken sağ gözün içe dönememesi', 'Sağa bakarken sağ gözün dışa dönememesi', 'İki gözün de yukarı bakamaması'],
    answer: 0,
    why: 'Sol abdusens çekirdeği sol gözü dışa çevirir ve sağ medial rektusa da komut iletir. Sol VI. sinirin kendisi yalnız sol gözün dışa dönüşüne hizmet eder.',
    source: gaze + 'conjugate-gaze-palsies'
  },
  {
    id: 'tr-mlf', title: 'İki göz arasındaki bağlantı', region: 'brainstem',
    steps: [
      ['Yavaş kalan gözü bul', 'Kişi sağa bakarken sağ gözü dışa gidiyor ama sol gözü buruna doğru yeterince dönemiyor. Sola baktığında iki göz de hareket ediyor.',
        'Sol gözün sağa bakışta addüksiyonunun yavaş veya eksik olması, sol medial longitudinal fasikül (MLF) tutulumunu düşündürür. Bu tabloya internükleer oftalmopleji denir.'],
      ['Bağlantıyı geriye izle', 'Sağ göz hareket ettiğine göre sağdaki komut en azından kendi gözüne ulaşmış. Sol göze giden mesaj sağdan sola geçtikten sonra aksıyor olabilir.',
        'Sağ abdusens çekirdeğinden çıkan ara nöron aksonları sol MLF içinde orta beyindeki okülomotor çekirdeğe yükselir. Sol MLF lezyonunda sağa bakış sırasında sağ gözde dışa bakış nistagmusu eşlik edebilir.'],
      ['Yakına bakışla karşılaştır', 'Kişi yakındaki bir kaleme bakarken iki gözünü de içe çevirebiliyor. Sol gözü içe çeken kas başka bir komutla hâlâ çalışıyor.',
        'Yakın hedefe yönelirken iki gözün içe dönmesine konverjans denir. Bu yanıt internükleer oftalmoplejide sıklıkla korunur. Korunması medial rektus kası ve son motor yolun işlev gördüğünü destekler. Tek başına kesin ayrım sağlamaz.']
    ],
    question: 'Sola bakarken sağ gözün içe dönüşü yavaş, sol gözde dışa bakış nistagmusu var. Yakına bakış korunmuş. Öncelikle hangi yapı düşünülür?',
    options: ['Sol MLF', 'Sağ VI. sinir', 'Sağ MLF'],
    answer: 2,
    why: 'MLF lezyonunun tarafını içe dönüşü aksayan göz gösterir. Sol abdusens çekirdeğinden sağ göze giden ara lifler sağ MLF içinde yükselir.',
    source: gaze + 'internuclear-ophthalmoplegia'
  },
  {
    id: 'tr-bir-bucuk', title: 'Yatay bakışta tek hareket kalırsa', region: 'brainstem',
    steps: [
      ['İlk yönü değerlendir', 'Sola bakması istendiğinde iki göz de sola dönemiyor. İki gözü birlikte sola yönelten ortak komut aksıyor.',
        'Sol pontin tegmentumda abdusens çekirdeği veya komşu PPRF lezyonu sola eşlenik bakışı bozabilir. Bir buçuk sendromundaki “bir”, bir yöne eşlenik bakış kaybını anlatır.'],
      ['Öbür yönü ekle', 'Sağa bakarken sağ göz dışa gidebiliyor. Sol göz yine yerinde kalıyor. Yatay bakışta geriye yalnız sağ gözün dışa dönüşü kaldı.',
        'Sağa bakışta sol addüksiyonun kaybı sol MLF tutulumuyla açıklanır. Bu internükleer bileşen sendromun “buçuk” kısmıdır. İki bulgunun kesiştiği yer sol dorsal ponstur.'],
      ['Yüzü de kontrol et', 'Aynı kişinin sol kaşı, göz kapağını kapatan kasları ve ağız köşesi de güçsüz. Yüz sinirinin lifleri bu bölgede bakış hücrelerinin çevresinden geçer.',
        'VII. sinirin motor lifleri VI. sinir çekirdeği çevresinde kıvrılarak fasiyal kolikulusun oluşumuna katılır. Bir buçuk sendromuna aynı tarafta alt motor nöron tipi yüz felci eklenmesine sekiz buçuk sendromu denir.']
    ],
    question: 'Sağda bir buçuk sendromu olan kişinin iki yana bakışında hangi hareket korunur?',
    options: ['Sol gözün dışa dönüşü', 'Sağ gözün dışa dönüşü', 'Sol gözün içe dönüşü'],
    answer: 0,
    why: 'Sağa bakış iki gözde kayıptır. Sola bakışta sağ göz sağ MLF hasarı yüzünden içe dönemez. Sol gözün dışa dönüşü kalır.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5756788/'
  },
  {
    id: 'tr-weber', title: 'Göz kapağı ve karşı tarafta güç kaybı', region: 'brainstem',
    steps: [
      ['Bir gözün duruşunu oku', 'Sağ göz kapağı düşmüş. Kapak kaldırıldığında göz dışa ve biraz aşağı bakıyor. Bu gözü içe ve yukarı çeken kasların komutu zayıflamış olabilir.',
        'Tam sağ okülomotor sinir tutulumunda üst kapağı kaldıran kas ve dış göz kaslarının çoğu zayıflar. VI. sinirin çalıştırdığı lateral rektus ile IV. sinirin çalıştırdığı üst oblik kasın etkisi görece baskın kalır.'],
      ['Karşı bedeni ekle', 'Aynı kişinin sol kolu ve bacağı da güçsüz. Göz kaslarına giden liflerle bedene inen hareket yolunun birbirine yaklaştığı yeri ara.',
        'Beyin sapının en üst bölümü olan orta beyinde III. sinir lifleri öne ilerler. Sağ serebral pedinkülün tabanındaki kortikospinal lifler henüz piramidal çapraza ulaşmamıştır. Hasarları sol hemiparezi yapabilir.'],
      ['Çekirdek mi, çıkan lifler mi?', 'Sol gözün hareketleri ve kapağı normal. Bu, sağ gözün komutlarını taşıyan liflerin hücre grubundan çıktıktan sonra etkilendiğini düşündürür.',
        'Tek taraflı III. sinir fasikülü bulguları ve karşı hemiparezi ventral orta beyindeki Weber sendromuna uyar. Çekirdek düzeyinde iki kapağı kaldıran ortak alt çekirdek ve karşı üst rektusa giden lifler farklı bir dağılım oluşturabilir.']
    ],
    question: 'Sol gözde III. sinir felcine sağ kol ve bacakta güç kaybı eşlik ediyor. Tek lezyonla en olası açıklama hangisidir?',
    options: ['Sağ lateral medulla', 'Sol lateral pons', 'Sol ventral orta beyin'],
    answer: 2,
    why: 'Sol orta beyinde sol gözün III. sinir lifleri ile sağ beden yarısına giden kortikospinal lifler birbirine yakındır.',
    source: posterior
  },
  {
    id: 'tr-parinaud', title: 'İki göz de yukarı bakamıyorsa', region: 'brainstem',
    steps: [
      ['Yatay ve dikey bakışı ayır', 'Kişi sağa ve sola bakabiliyor. Yukarıdaki bir hedefe iki gözünü birlikte çeviremiyor. Yukarı bakışı düzenleyen ortak devreleri düşün.',
        'Dikey bakışta orta beynin rostral interstisyel MLF çekirdeği (riMLF), Cajal’ın interstisyel çekirdeği ve arka komissür rol alır. Özellikle yukarı bakışın bozulması dorsal orta beyin tutulumunu düşündürür.'],
      ['Işıkla yakını karşılaştır', 'Muayenede ışık geldiğinde göz bebekleri çok az küçülüyor. Yakın hedefe bakarken ise daha belirgin küçülüyor. Aynı kas iki komuta farklı yanıt veriyor.',
        'Pretektal bölgeden Edinger-Westphal çekirdeklerine giden ışık refleksi bağlantıları etkilenebilir. Yakın yanıtın görece korunmasına ışık-yakın ayrışması denir. Bu bulgu başka hastalıklarda da görülebilir.'],
      ['Gözlerin hareketini birleştir', 'Yukarı bakma çabası sırasında gözler kısa kısa birbirine yaklaşıp geriye çekiliyor. Bu hareket, yukarı bakış güçlüğünün yerini anlamaya yardım eder.',
        'Konverjans-retraksiyon hareketleri, üst kapakta çekilme (Collier bulgusu), ışık-yakın ayrışması ve yukarı bakış felci Parinaud sendromunun tipik bileşenleridir. Arka komissür yakınındaki bası olası nedenlerden biridir.']
    ],
    question: 'Yukarı bakış felci ve ışık-yakın ayrışması hangi bölgede birlikte açıklanabilir?',
    options: ['Alt ponsun ön kısmı', 'Orta beynin arka kısmı', 'Medulladaki piramidal çapraz'],
    answer: 1,
    why: 'Dikey bakışı düzenleyen bağlantılar ve göz bebeği ışık refleksinin pretektal devresi dorsal orta beyinde birbirine komşudur.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8615667/'
  }
]
