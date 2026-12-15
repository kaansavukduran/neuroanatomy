// Uygulamadaki 112 ders için özgün çalışma sırası. Kurumların programları kendi sayfalarındadır.
export const sequence = [
  {
    title:'Bir topu yakala',
    goal:'Görme, işitme, dokunma ve hareketin tek bir oyunda nasıl buluştuğunu keşfet.',
    lessons:['topu-gor','topun-sesi','topa-dokun','topa-uzan','topu-yakala'],
    task:'Bir topu yakaladığını düşün. Topu gördüğün yerle elinin hareketini ayarlayan yeri atlas üzerinde ayrı ayrı bul.'
  },
  {
    title:'Beyinde yön bul',
    goal:'Sinir tüpünden iki yarımküreye ilerle. Yüzey, iç yapılar, koruyucu zarlar ve sıvı boşlukları arasında yönünü bul.',
    lessons:['yonler','sinir-tupu','beyin-sapi','loblar','iki-yari','gri-beyaz','zarlar','bos-dolasimi'],
    task:'Beyni döndür. Önü ve arkayı göster. İki yarımküreyi birbirine bağlayan yapıyı bulup beyin omurilik sıvısının yolunu anlat.'
  },
  {
    title:'Bir hücreden diğerine',
    goal:'Hücre zarındaki elektrik sinyalinin diğer hücreyi nasıl etkilediğini incele.',
    lessons:['m-neuron','m-glia','m-rest','m-spike','m-sum','m-synapse','m-binding','m-gpcr','m-balance','m-ach','m-dopamine'],
    task:'Sinaps deneyinde kalsiyumun girişini engelle. Habercinin salınmasına ne olacağını önce tahmin et, sonra gözle.'
  },
  {
    title:'Enerji ve öğrenme',
    goal:'Kandan gelen yakıtı, hücrenin enerji kullanımını ve deneyimle değişen bağlantıları ayırt et.',
    lessons:['m-barrier','m-transport','m-metabolism','m-nad','m-atp','m-creatine','m-plasticity','m-recall','m-exercise','m-transfer'],
    task:'Kan-beyin bariyerinde oksijen ve glikozu sırayla izle. Hangisi taşıyıcı kullanıyor? Tek bir beceride ilerlemek neden bütün becerilere aynı ölçüde yansımaz?'
  },
  {
    title:'Duyudan harekete',
    goal:'Duyu yollarının omurilikteki girişini ve kaslara giden hareket yollarını takip et. Hangi yolun nerede taraf değiştirdiğini öğren.',
    lessons:['kokler','titresim','sicaklik','konum','refleks','talamus','hareket-yolu','motor-noron','hareket-sec','beyincik-devresi','yarim-kord'],
    task:'Sağ ayaktan gelen titreşim ve sıcaklık bilgisinin yollarını ayrı ayrı çiz. İki çizginin orta hattı geçtiği düzeyleri karşılaştır.'
  },
  {
    title:'Kafa sinirlerini izle',
    goal:'Koku, göz hareketi, yüz duyusu, denge, tat, yutma ve baş hareketinde görev alan sinirleri ilişkilendir.',
    lessons:['koku','gorme-alani','goz-hareket','yuz','denge','tat','yutma','boyun-dil'],
    task:'Göz kırpma refleksini bir şema üzerinde düşün. Korneadan haber getiren sinir ile göz kapağını kapatan siniri ayrı ayrı göster.'
  },
  {
    title:'Gözden görme korteksine',
    goal:'Işığın göze girişinden görüntünün yorumlanmasına kadar her durakta hangi bilginin taşındığını öğren.',
    lessons:['e-gelisim','e-mercek','e-gece','e-fovea','e-kor-nokta','e-on-off','e-sinir','e-kavsak','e-talamus','e-radyasyon','e-v1','e-v2','e-akim','e-refleks','e-alan'],
    task:'Görme yolunda topu önce sola, sonra sağa koy. Her seferinde hangi yarımküreye ulaşacağını tahmin et. Bir gözle bir görme alanının farkını anlat.'
  },
  {
    title:'Bedenin dengesi ve bellek',
    goal:'İç organlardan gelen bilgileri susama, uyku, stres, beklenti ve yeni anılarla ilişkilendir.',
    lessons:['kalp','ic-duyu','susama','ic-saat','stres','beklenti','anilar'],
    task:'Bir şarkıyı ilk duyduğun günü anlatmakla ritmini çalmayı karşılaştır. İki görev için hangi ağlar öne çıkıyor?'
  },
  {
    title:'Plan ve eylem',
    goal:'Frontal lobun hareket, bakış, kelime seçimi, karar ve planlamaya katılan kıvrımlarını bul.',
    lessons:['dur-dusun','c-precentral','c-paracentral','c-superiorfrontal','c-caudalmiddlefrontal','c-rostralmiddlefrontal','c-frontalpole','c-medialorbitofrontal','c-lateralorbitofrontal','c-parsopercularis','c-parstriangularis','c-parsorbitalis'],
    task:'Frontal lobu ayır. Bir nesneye bakmak, elini uzatmak ve adını söylemek için etkinliğe katılabilecek üç farklı bölge seç.'
  },
  {
    title:'Görüntü, dokunma ve dikkat',
    goal:'Oksipital ve parietal loblarda görme haritası, vücut duyusu ve uzamsal dikkat arasındaki ilişkileri kur.',
    lessons:['nesne-yer','c-pericalcarine','c-cuneus','c-lingual','c-lateraloccipital','c-postcentral','c-superiorparietal','c-inferiorparietal','c-supramarginal','c-precuneus','dikkat'],
    task:'Bir cismin hangi biçimde olduğunu bilmekle nerede olduğunu bilmek arasında nasıl bir fark var? İki görevin katıldığı ağları göster.'
  },
  {
    title:'Sesten söze, yüzden anıya',
    goal:'Temporal lob çevresinde ses, sözcük anlamı, yüz tanıma ve yer belleğini diğer ağlarla birlikte düşün.',
    lessons:['c-transversetemporal','c-superiortemporal','c-bankssts','c-middletemporal','c-temporalpole','dil','c-inferiortemporal','c-fusiform','c-parahippocampal','c-entorhinal'],
    task:'Tanıdığın birini gördüğünü düşün. Yüzünü ayırt etmek, adını hatırlamak ve sesini tanımak aynı işlem mi? Her biri için örnek bir bölge bul.'
  },
  {
    title:'Kesitten klinik ipucuna',
    goal:'Kesitin yönünü, damar dağılımını ve sinir yollarını bir arada değerlendir. Kuralın hangi durumda yetersiz kaldığını fark et.',
    lessons:['kan-dolasimi','damar-haritasi','kesitler','yer-bul'],
    task:'Bir örnekte yüz ve gövdenin karşı taraflarında ağrı duyusu azalmış. İki yolun beyin sapındaki konumunu çiz. Kesin tanı koymadan bir yer öner ve gerekçeni açıkla.'
  }
]

export const institutions = [
  {title:'Duke · Medical Neuroscience',scope:'Temel anatomiden hücresel sinyale, duyu ve harekete, ardından gelişim ve bilişe uzanan altı konu grubu. Ders planında klinik örnekler de var.',url:'https://www.coursera.org/learn/medical-neuroscience'},
  {title:'UBC · MEDD 412',scope:'Yönler, omurilik, iç kapsül, korteks ve kafa sinirleri. Bir yolun nerede taraf değiştirdiğini çizerek çalış.',url:'https://neuroanatomy.ca/syllabusM412.html'},
  {title:'UBC · MEDD 421',scope:'Bazal çekirdeklerin doğrudan ve dolaylı devrelerini karşılaştır. Beyinciğin üç işlevsel bölümünün harekete nasıl katıldığını incele.',url:'https://neuroanatomy.ca/syllabusM421.html'},
  {title:'UBC · MEDD 422',scope:'Dikkat ve bellek ağlarından yaşlanmaya geç. Farklı görüntüleme yöntemlerinin bilişsel bozukluklar hakkında neler söyleyebildiğini tartış.',url:'https://neuroanatomy.ca/syllabusM422.html'},
  {title:'UBC · Üç boyutlu nöroanatomi',scope:'Talamus, ventriküller, derin lifler, görme yolları ve damar bölgeleri için etiketli ve etiketsiz üç boyutlu görünümleri karşılaştır.',url:'https://neuroanatomy.ca/3Dreconstructions.html'},
  {title:'UTHealth Houston · Neuroanatomy Online',scope:'On bir laboratuvar çalışması. Özellikle 10. çalışmada dış yüzeydeki bir işareti kesitteki yapılarla eşleştir.',url:'https://nba.uth.tmc.edu/neuroanatomy/L10/L10_index.html'},
  {title:'UTHealth Houston · Neuroscience Online',scope:'İyon kanallarından duyulara, hareketten belleğe uzanan açık ders kitabı. Kan-beyin bariyeri ve metabolizma için 4. bölümün 11. konusuna bak.',url:'https://nba.uth.tmc.edu/neuroscience/toc.htm'},
  {title:'Utah ve Nebraska · NeuroLogic Examination',scope:'Öykü, muayene ve bulguları incele. Etkilenen bölgeyi ve yapıları gerekçelendirip vaka tartışmasıyla karşılaştır. Tıp öğrencilerine yönelik klinik kayıtlar içerir.',url:'https://neurologicexam.med.utah.edu/adult/html/home_exam.html'}
]

export const textbooks = [
  {title:'Henley · Foundations of Neuroscience',scope:'Açık başlangıç kitabı. Önce nöronun parçalarını tanı, ardından iyon hareketi ve zar gerilimine geç.',url:'https://openbooks.lib.msu.edu/neuroscience/'},
  {title:'OpenStax · Anatomy and Physiology 2e',scope:'Açık kitabın 13.2 bölümünde beyin ve omuriliğin temel bölgelerini yapı ve görevleriyle eşleştir.',url:'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system'},
  {title:'Gray’s Anatomy for Students · 5. baskı',scope:'Genel anatomiden kafa sinirlerine geçiş için baş ve boyun ile nöroanatomi bölümlerini birlikte incele. Yayınevi bilgisi.',url:'https://www.us.elsevierhealth.com/grays-anatomy-for-students-9780323934237.html'},
  {title:'Snell’s Clinical Neuroanatomy · 9. baskı',scope:'Merkezi ve çevresel sinir sistemlerini bir klinik öyküyle ilişkilendirmek için. Yayınevi bilgisi.',url:'https://shop.lww.com/Snell-s-Clinical-Neuroanatomy/p/9781975195946'},
  {title:'Netter’s Concise Neuroanatomy · Updated Edition',scope:'5–7. bölümlerde omurilik soğanı, pons ve orta beyni karşılaştır. Sonraki bölümlerde kafa sinirleri ve otonom sisteme geç. Yayınevinin içindekiler listesi.',url:'https://www.us.elsevierhealth.com/netters-concise-neuroanatomy-updated-edition-9780323480918.html'},
  {title:'Nolte’s The Human Brain in Photographs and Diagrams · 5. baskı',scope:'Beyin sapı kesitlerinden üç boyutlu yapıya, ardından koronal ve aksiyel kesitlere ilerle. Yayınevinin içindekiler listesi.',url:'https://www.us.elsevierhealth.com/noltes-the-human-brain-in-photographs-and-diagrams-9780323598163.html'},
  {title:'Haines ve Willis · Neuroanatomy Atlas in Clinical Context · 11. baskı',scope:'Sinir yollarının şemalarını kesitler ve klinik görüntülemeyle birlikte incelemek için. Yayınevi bilgisi.',url:'https://shop.lww.com/Neuroanatomy-Atlas-in-Clinical-Context/p/9781975197292'},
  {title:'Blumenfeld · Neuroanatomy through Clinical Cases · 3. baskı',scope:'6. bölümün örnek kaynaklarında kortikospinal yol ile hareket muayenesini ilişkilendir. Bazı etkinlikler için oturum açmak gerekebilir.',url:'https://learninglink.oup.com/access/neuroanatomy-through-clinical-cases-3e-sample-resources'},
  {title:'Kandel ve çalışma arkadaşları · Principles of Neural Science · 6. baskı',scope:'7–16. bölümlerde hücre ve sinapsa, 45–49. bölümlerde gelişime, 52–54. bölümlerde öğrenme ve belleğe dön. Yayınevinin içindekiler listesi.',url:'https://www.mheducation.com/highered/mhp/product/principles-neural-science-sixth-edition.html'}
]
