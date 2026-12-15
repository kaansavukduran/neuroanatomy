// Özgün Türkçe dersler. Kaynaklar ileri okuma içindir. answer sıfır tabanlıdır.
export const lessons = [
  {
    "id": "topu-gor",
    "unit": "Günlük keşif",
    "title": "Topu nasıl görürüm?",
    "region": "occipital",
    "steps": [
      {
        "simple": "Kırmızı topa bak. Toptan yansıyan ışık gözüne gelir.",
        "explain": "Gözün arkasındaki ince tabakaya retina denir. Buradaki ışığa duyarlı hücreler, ışığı sinir hücrelerinin anlayacağı bir işarete çevirir.",
        "clinical": "Retinada koniler renk ayrımına ve yüksek çözünürlüklü gündüz görüşüne, çubuklar loş ışıkta görmeye katkıda bulunur. Işık, bu hücreleri hiperpolarize ederek glutamat salımını azaltır."
      },
      {
        "simple": "Gözün beynine haber yollar. Haber yolda bir durakta el değiştirir.",
        "explain": "Göz siniri mesajı taşır. Beynin derinindeki talamus, gelen mesajları düzenleyip beynin arka tarafına iletir.",
        "clinical": "Retina ganglion hücrelerinin aksonları optik siniri oluşturur. Başlıca görme yolu optik kiazma ve optik traktustan talamusun lateral genikulat çekirdeğine, oradan optik radyasyonla görme korteksine uzanır."
      },
      {
        "simple": "Başının arkasını göster. Beyninin bu kısmı topu görmene yardım eder.",
        "explain": "Beynin arkasındaki oksipital lob, görme bilgisini işler. Topun biçimini ve yerini anlamak için başka bölgeler de bu işe katılır.",
        "clinical": "Primer görme korteksi V1, oksipital lobun iç yüzünde kalkarin oluğun iki yanındadır. Burada görüş alanının düzeni korunur. Nesneyi tanıma ve konumunu izleme, farklı kortikal ağların iş birliğini gerektirir."
      }
    ],
    "question": "Gözden gelen haber, beynin hangi lobunda ilk görme alanına ulaşır?",
    "options": [
      "Öndeki frontal lob",
      "Arkadaki oksipital lob",
      "Yandaki temporal lob"
    ],
    "answer": 1,
    "why": "İlk görme alanı, başının arkasına yakın olan oksipital lobdadır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/vision-the-retina/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing"
    ]
  },
  {
    "id": "topun-sesi",
    "unit": "Günlük keşif",
    "title": "Topun sesini nasıl duyarım?",
    "region": "temporal",
    "steps": [
      {
        "simple": "Top yere vurunca hava titreşir. Titreşim kulağına gelir.",
        "explain": "Havadaki ses dalgası kulak zarını titreştirir. Orta kulaktaki üç küçük kemik bu hareketi iç kulağa taşır.",
        "clinical": "Çekiç, örs ve üzengi ses enerjisinin havadan iç kulak sıvısına aktarımını kolaylaştırır. Üzenginin tabanı oval pencerede hareket eder."
      },
      {
        "simple": "Kulağında salyangoz gibi kıvrılan bir yer var. Orası sesi habere çevirir.",
        "explain": "Salyangoz denen iç kulak bölümünde minik tüylü hücreler bulunur. Bunlar titreşimi sinir yolculuğuna çıkaracak işareti üretir.",
        "clinical": "Kokleanın baziler zarında yüksek frekanslar tabanda, düşük frekanslar tepede en güçlü titreşimi oluşturur. İç tüylü hücreler stereosilyaları bükülünce işitme siniri liflerine aktarılan sinyali değiştirir."
      },
      {
        "simple": "Kulaklarının üstünü göster. Beyninin iki yanı sesi dinlemene yardım eder.",
        "explain": "İşitme sinirinden gelen bilgi, beyin sapından ve talamustan geçerek iki yandaki temporal loblara gider. Böylece sesin özelliklerini ayırt edersin.",
        "clinical": "Koklear çekirdeklerden sonraki işitme yolları iki tarafa da dağılır. İnferior kollikulus ve medial genikulat çekirdek üzerinden Heschl giruslarındaki primer işitme korteksine ulaşılır. Tek taraflı kortikal hasar genellikle tek kulakta tam sağırlık yapmaz."
      }
    ],
    "question": "İlk işitme alanları hangi loblarda bulunur?",
    "options": [
      "Temporal loblar",
      "Oksipital loblar",
      "Frontal loblar"
    ],
    "answer": 0,
    "why": "Temporal lobların üst bölümünde sesin frekansı gibi özellikler işlenir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-the-ear/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing"
    ]
  },
  {
    "id": "topa-dokun",
    "unit": "Günlük keşif",
    "title": "Topun pütürlerini nasıl hissederim?",
    "region": "parietal",
    "steps": [
      {
        "simple": "Parmağını topun üstünde gezdirdiğini düşün. Pürüzleri hissettin mi?",
        "explain": "Derinin farklı katmanlarındaki algılayıcılar bükülmeyi ve titreşimi fark eder. Bunlara reseptör denir.",
        "clinical": "Merkel kompleksleri kenar ve basınç dağılımına, Meissner cisimcikleri harekete ve kaymaya duyarlıdır. Pacini cisimcikleri hızlı titreşimlere özellikle iyi yanıt verir."
      },
      {
        "simple": "Haber parmağından koluna, oradan sırtındaki omuriliğe gider.",
        "explain": "Parmağınla omuriliğin arasında uzanan sinir lifleri vardır. Omurilik, sırt kemiklerinin koruduğu kalın bir sinir yoludur.",
        "clinical": "Elden gelen ince dokunma liflerinin hücre gövdeleri arka kök ganglionundadır. Bu lifler omurilikte aynı taraftaki kuneat demette yükselip omurilik soğanında aktarma yapar."
      },
      {
        "simple": "Beyninde bir beden haritası var. Haritada parmaklarına çok yer ayrılmış!",
        "explain": "Parietal lobdaki duyu alanı dokunulan yeri ayırt etmeye yardım eder. Parmakların ince ayrıntıları seçebildiği için haritadaki payı büyüktür.",
        "clinical": "Primer somatik duyu korteksi, merkezî oluğun arkasındaki postsantral girusta bulunur. Bedenin karşı yarısından gelen bilgiler burada somatotopik düzenle temsil edilir. Kortikal alanın genişliği, uzvun fiziksel boyutunu izlemez."
      }
    ],
    "question": "Neden parmakların duyu haritasında geniş yer tutar?",
    "options": [
      "Kolun en ağır parçası oldukları için",
      "Kalbe uzak oldukları için",
      "Küçük ayrıntıları ayırt edebildikleri için"
    ],
    "answer": 2,
    "why": "Derinin duyarlılığı ve ince ayrıntının işlenmesi önemli. Parmak uçları buna iyi bir örnektir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-the-skin/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing"
    ]
  },
  {
    "id": "topa-uzan",
    "unit": "Günlük keşif",
    "title": "Elimi topa nasıl uzatırım?",
    "region": "frontal",
    "steps": [
      {
        "simple": "Top biraz uzakta. Gözün topu bulurken beynin elinin yerini de öğrenir.",
        "explain": "Uzanmak için topun nerede olduğunu ve kolunun duruşunu bilmen gerekir. Beynin görme ve beden duyularını birleştirir.",
        "clinical": "Arka parietal korteks görsel konum ile proprioseptif bilgiyi bir araya getirir. Premotor alanlarla karşılıklı bağlantıları, görsel hedefin bir uzanma hareketine dönüştürülmesine katkı verir."
      },
      {
        "simple": "Beyninin ön kısmı hareketi hazırlar. Sonra koluna haber yollar.",
        "explain": "Frontal lobdaki hareket alanları kolunun hangi yöne gideceğini planlar. Hareketin uygulanması için omuriliğe sinyaller gönderilir.",
        "clinical": "Primer motor korteks, merkezî oluğun önündeki presantral girustadır. Kortikospinal aksonların çoğu omurilik soğanının alt ucunda taraf değiştirir. Sol motor korteks özellikle sağ elin ince hareketlerinde etkilidir."
      },
      {
        "simple": "Kasların birlikte çalışır. Parmakların açılır ve topa uzanırsın.",
        "explain": "Omurilikten çıkan hareket sinirleri kaslarına ulaşır. Bazı kaslar kısalırken diğerlerinin gerilimi ayarlanır.",
        "clinical": "Ön boynuzdaki alfa motor nöronun aksonu ön kökten çıkıp iskelet kasına gider. Sinir-kas kavşağında asetilkolin nikotinik reseptörleri etkinleştirir ve kas lifinde uyarı başlatır."
      }
    ],
    "question": "Kola giden istemli hareket komutlarının önemli bir kaynağı hangi lobdur?",
    "options": [
      "Oksipital lob",
      "Frontal lob",
      "Temporal lob"
    ],
    "answer": 1,
    "why": "Primer hareket alanı frontal lobun arka kenarındadır. Dokunma alanı hemen arkasında, parietal lobda yer alır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses"
    ]
  },
  {
    "id": "topu-yakala",
    "unit": "Günlük keşif",
    "title": "Elim topu nasıl yakalar?",
    "region": "cerebellum",
    "steps": [
      {
        "simple": "Top sana doğru geliyor. Elini ne zaman kapatacaksın?",
        "explain": "Topun geliş hızı değişebilir. Beyincik hareketinin ne zaman ve ne kadar yapılacağını ayarlamana yardımcı olur.",
        "clinical": "Beyincik arka kafatası çukurunda, pons ve omurilik soğanının arkasındadır. Motor planla ilgili bilgi korteksten pons çekirdekleri üzerinden beyinciğe iletilir."
      },
      {
        "simple": "Elin biraz yanda kaldı. Beynin elinin yolunu düzeltir.",
        "explain": "Beyincik, yapmayı amaçladığın hareket ile kas ve eklemlerinden gelen bilgiyi karşılaştırmaya katılır. Böylece hedefine yaklaşırken yönünü ayarlayabilirsin.",
        "clinical": "Spinoserebellar yollar uzuvların durumuyla ilgili bilgi taşır. Derin beyincik çekirdeklerinin çıktıları talamus ve beyin sapı üzerinden hareket ağlarını etkiler. Beyincik kasa doğrudan komut vermez."
      },
      {
        "simple": "İlk seferde kaçırabilirsin. Tekrar denedikçe zamanlamayı öğrenirsin.",
        "explain": "Her denemede elinin topa göre nerede kaldığını öğrenirsin. Bu geri bildirim bir sonraki yakalamayı daha iyi ayarlamana yardım edebilir.",
        "clinical": "Beyincik hasarında kişi yeterli kas gücü olmasına rağmen hedefi aşabilir veya hedefe varmadan durabilir. Bu bulguya dismetri denir. Bir beyincik yarımküresi hasarında uzuv bulguları çoğunlukla aynı taraftadır."
      }
    ],
    "question": "Elin hedefi geçiyorsa hareketinin ölçüsünü ayarlamaya hangi yapı yardım eder?",
    "options": [
      "Beyincik",
      "Retina",
      "İşitme siniri"
    ],
    "answer": 0,
    "why": "Beyincik, hareketin zamanını ve büyüklüğünü ayarlayan ağlara katılır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/cerebellum/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-5-the-coordination-and-gait-exams"
    ]
  },
  {
    "id": "yonler",
    "unit": "Harita ve gelişim",
    "title": "Beynin önü ve arkası",
    "region": "frontal",
    "steps": [
      {
        "simple": "Bir elini alnına, ötekini ensene koy. Önü ve arkayı buldun.",
        "explain": "Alnına yakın taraf ön, ensene yakın taraf arkadır. Başının tepesine doğru üst, çenene doğru alt denir.",
        "clinical": "Büyük beyinde rostral öne, kaudal arkaya, dorsal yukarıya, ventral aşağıya karşılık gelir. Sinir ekseninin kıvrımı nedeniyle omurilikte dorsal arkayı, ventral önü gösterir."
      },
      {
        "simple": "Burnundan geçen bir çizgi düşün. Başını sağ ve sol diye ayırıyor.",
        "explain": "Orta çizgiye yakın yerlere iç yan, uzak yerlere dış yan denir. Kulakların gözlerine göre daha dıştadır.",
        "clinical": "Medial orta düzleme yakın, lateral orta düzlemden uzak demektir. İpsilateral aynı tarafı, kontralateral karşı tarafı anlatır. Sağ ve sol, incelenen kişinin kendi yönleridir."
      },
      {
        "simple": "Bir karpuzu farklı yönlerden dilimlediğini düşün. İçini her seferinde başka türlü görürsün.",
        "explain": "Doktorlar da beynin içini kesit denen dilim görüntülerinde inceler. Her kesit sana aynı yapının farklı bir görünümünü verir.",
        "clinical": "Sagittal düzlem sağı ve solu, koronal düzlem önü ve arkayı, aksiyel düzlem üstü ve altı ayırır. Tam ortadan geçen midsagittal kesit, iki yarımküre arasındaki bağlantıları gösterir."
      }
    ],
    "question": "Hangi kesit beyni sağ ve sol bölümlere ayırır?",
    "options": [
      "Koronal",
      "Aksiyel",
      "Sagittal"
    ],
    "answer": 2,
    "why": "Burnunla ensenden geçen dik bir düzlem hayal et. Bu, ortadan geçen sagittal düzlemdir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/anatomical-terminology/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/external-brain-anatomy/"
    ]
  },
  {
    "id": "loblar",
    "unit": "Harita ve gelişim",
    "title": "Kıvrımların arasında yol bul",
    "region": "parietal",
    "steps": [
      {
        "simple": "Beyninin dışı kıvrım kıvrım. Tepeler ve aralarındaki yolları bul.",
        "explain": "Dıştaki ince tabakaya beyin kabuğu denir. Kıvrımlar sayesinde kafatasının içine geniş bir kabuk yüzeyi sığar.",
        "clinical": "Kabarık kıvrıma girus, iki kıvrım arasındaki oluğa sulkus denir. Derin yarıklar fissür olarak adlandırılabilir. Olukların ayrıntısı kişiler arasında farklılık gösterir."
      },
      {
        "simple": "Alnından başının tepesine doğru ilerle. İki komşu bölgeyi ayıran oluğu düşün.",
        "explain": "Merkezî oluk, ön taraftaki frontal lob ile arkasındaki parietal lobu ayırır. Oluğun iki yanı hareket ve dokunma için önemli komşulardır.",
        "clinical": "Santral sulkusun hemen önünde presantral, arkasında postsantral girus yer alır. Alt uçları lateral sulkus yakınına uzanır. Üst uçları iç yüzeydeki parasantral lobülle ilişkilidir."
      },
      {
        "simple": "Kulağının üstüne bak. Dışarıdan göremediğin bir kıvrım daha var.",
        "explain": "Yan oluğun alt tarafında temporal lob bulunur. Oluğun derininde insula adlı başka bir kabuk alanı saklıdır.",
        "clinical": "İnsulayı örten frontal, parietal ve temporal korteks bölümlerine operkulum denir. İç yüzde parieto-oksipital sulkus, parietal ve oksipital lobları ayırmada belirgin bir işarettir."
      }
    ],
    "question": "Merkezî oluğun hemen arkasında hangi lob bulunur?",
    "options": [
      "Parietal",
      "Temporal",
      "Oksipital"
    ],
    "answer": 0,
    "why": "Önden arkaya giderken frontal lob, merkezî oluk ve parietal lob sırasını izlersin.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/external-brain-anatomy/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",
      "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function"
    ]
  },
  {
    "id": "iki-yari",
    "unit": "Harita ve gelişim",
    "title": "Beynin iki yanı nasıl konuşur?",
    "region": "callosum",
    "steps": [
      {
        "simple": "Beyninin iki büyük yarısı var. Bir oyuncağı iki elinle tutarken birlikte çalışırlar.",
        "explain": "Sağ ve sol yarımküreleri derin bir yarık ayırır. İç tarafta bir demet sinir lifi iki yarıyı birbirine bağlar.",
        "clinical": "Yarımküreler arasındaki en büyük komissür korpus kallozumdur. Midsagittal kesitte önden arkaya rostrum, genu, gövde ve splenium bölümleri seçilebilir."
      },
      {
        "simple": "Bir taraftaki haber köprüden öbür tarafa geçebilir.",
        "explain": "Bu köprü, bir yanda işlenen bazı bilgileri öteki yana taşır. İki elin uyumlu hareket etmesinde bilgi paylaşımı önemlidir.",
        "clinical": "Kallozal lifler iki taraftaki ilgili kortikal alanlar arasında bağlantı kurar. Arka bölüm oksipital alanlar arasında görsel aktarımda rol oynar. Ön komissür gibi başka yollar da yarımküreleri birbirine bağlar."
      },
      {
        "simple": "Bir şarkıyı söylerken hem sözleri hem ezgiyi düşün. İki taraf da çalışıyor.",
        "explain": "Bazı işlerde bir taraf daha çok görev alabilir. Yine de insanları yaratıcı sağ beyinli ve mantıklı sol beyinli diye ayırmak doğru olmaz.",
        "clinical": "Dil çoğu kişide sol ağırlıklı örgütlenir. Dikkat ve konuşmanın ezgisi gibi işlevlerde sağ yarımküre önemli katkı verir. İşlevsel yanallaşma kişiye ve göreve göre değişir."
      }
    ],
    "question": "Yarımküreler arasındaki en büyük lif köprüsü hangisidir?",
    "options": [
      "Beyincik",
      "Korpus kallozum",
      "Talamus"
    ],
    "answer": 1,
    "why": "Korpus kallozum, beynin iki yarısındaki kabuk alanları arasında bilgi taşır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/internal-brain-anatomy/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",
      "https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord"
    ]
  },
  {
    "id": "gri-beyaz",
    "unit": "Harita ve gelişim",
    "title": "Gri ve beyaz madde",
    "region": "callosum",
    "steps": [
      {
        "simple": "İncecik dalları olan bir hücre düşün. Dalları haber alır, uzun kolu haber yollar.",
        "explain": "Sinir hücresine nöron denir. Dendritler genellikle girişleri alır. Akson denen uzun uzantı çıkış sinyalini taşır.",
        "clinical": "Gri maddede hücre gövdeleri, dendritler ve çok sayıda sinaps bulunur. Merkezi sinir sisteminde nöron gövdeleri kabukta tabakalar, derinde çekirdek denen kümeler oluşturabilir."
      },
      {
        "simple": "Bazı uzun kolların üstünde açık renk bir kılıf var. Haber orada hızlı ilerler.",
        "explain": "Miyelin denen yağdan zengin kılıf sinir liflerinin çoğunu sarar. Miyelinli lif demetleri, beyaz maddeye rengini verir.",
        "clinical": "Merkezî sinir sisteminde oligodendrositler, çevresel sinirlerde Schwann hücreleri miyelin oluşturur. Bir oligodendrosit birden çok akson bölümünü sarabilir. Uyarı, Ranvier düğümlerinde yeniden üretilir."
      },
      {
        "simple": "Beynin dışında gri bir örtü düşün. Sırtındaki omuriliğin içi de gri bir kelebeğe benzer.",
        "explain": "Büyük beynin dış kabuğu gri maddedir. Omurilikte gri madde daha içeride, uzun yolları taşıyan beyaz madde dıştadır.",
        "clinical": "Omuriliğin enine kesitinde arka boynuzlar duyu işlemeye, ön boynuzlar somatik motor çıktıya katılır. Derin beyin çekirdeklerinin de gri madde olması, dıştan içe basit bir renk sıralamasının sınırını gösterir."
      }
    ],
    "question": "Beyaz maddenin açık renginde hangi yapı önemlidir?",
    "options": [
      "Göz merceği",
      "Kan damarı",
      "Miyelin"
    ],
    "answer": 2,
    "why": "Beyaz maddede yağdan zengin miyelin kılıflı aksonlar yoğun bulunur.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/the-neuron/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/glial-cells/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system"
    ]
  },
  {
    "id": "sinir-tupu",
    "unit": "Harita ve gelişim",
    "title": "Beyin nasıl oluşmaya başlar?",
    "region": "spinal",
    "steps": [
      {
        "simple": "Düz bir kâğıdın iki kenarı yukarı kıvrılsın. Ortada bir boru oluştu.",
        "explain": "Bebek anne karnında gelişirken bir hücre tabakası benzer şekilde kıvrılır. Ortaya çıkan sinir tüpünden beyin ve omurilik gelişir.",
        "clinical": "Ektodermden gelişen nöral plağın kenarları birleşerek nöral tüpü oluşturur. Bu sürece nörülasyon denir. Tüpün iç boşluğu ventriküller ve omuriliğin merkezî kanalıyla devam eder."
      },
      {
        "simple": "Borunun bir ucu büyüyüp kıvrılır. Burası ileride beyin olacak.",
        "explain": "Baş tarafında önce üç taslak belirir. Bunlar ön beyin, orta beyin ve arka beyin adıyla bilinir. Tüpün geri kalanı omuriliğe dönüşür.",
        "clinical": "Ön beyinden telensefalon ve diensefalon, arka beyinden metensefalon ve miyelensefalon gelişir. Orta beyin mezensefalon adını korur. Pons ve beyincik metensefalondan, omurilik soğanı miyelensefalondan köken alır."
      },
      {
        "simple": "Bazı hücreler yola çıkıp bedenin başka yerlerine gider.",
        "explain": "Sinir tüpü oluşurken kenarlarından ayrılan hücrelerin bir kısmı, vücuttan omuriliğe haber taşıyan hücreleri oluşturur.",
        "clinical": "Nöral krest hücreleri arka kök ganglionlarındaki duyu nöronlarına, otonom ganglionlara ve Schwann hücrelerine kaynaklık eder. Omuriliğin ön boynuzundaki motor nöronlar ise nöral tüpten gelişir."
      }
    ],
    "question": "Beyin ve omuriliğin ana taslağı hangisidir?",
    "options": [
      "Sinir tüpü",
      "Kas tabakası",
      "Göz merceği"
    ],
    "answer": 0,
    "why": "Sinir tüpünün baş tarafı beyni, daha aşağıdaki bölümü omuriliği oluşturur.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-1-the-embryologic-perspective",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system"
    ]
  },
  {
    "id": "beyin-sapi",
    "unit": "Harita ve gelişim",
    "title": "Beyinle omurilik nerede buluşur?",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Başının altında kalın bir sap düşün. Aşağıda omuriliğe uzanır.",
        "explain": "Beyin sapı, yukarıdaki beyin bölgelerini aşağıdaki omuriliğe bağlar. Yanında ve arkasında beyincik yer alır.",
        "clinical": "Yukarıdan aşağıya orta beyin, pons ve medulla oblongata yani omurilik soğanı sıralanır. Medulla, kafatası tabanındaki büyük delik olan foramen magnum düzeyinde omuriliğe geçer."
      },
      {
        "simple": "Birden bir ses duydun. Başın ve gözlerin sese doğru dönebilir.",
        "explain": "Üst bölümdeki orta beyin, çevrende olup bitene yönelmene yardım eder. Ortadaki pons ise beyincikle geniş bağlantılar kurar.",
        "clinical": "Orta beynin arka bölümündeki üst kollikulus yönelme hareketlerine, alt kollikulus işitme yoluna katılır. Pons çekirdeklerinden çıkan lifler karşı taraftaki orta beyincik sapına girer."
      },
      {
        "simple": "Sen uyurken de beynin nefes alıp vermene yardım eder.",
        "explain": "Omurilik soğanı ve pons içindeki hücre grupları soluk alıp verme düzenine yardım eder. Beyin sapında uyanıklığa katkı veren ağlar da vardır.",
        "clinical": "Medulladaki solunum ağları ritim üretimine, pontin ağlar solunum evrelerinin ayarlanmasına katılır. Beyin sapında retiküler oluşum, uzun duyu ve motor yolları ile çok sayıda kafa siniri çekirdeği komşudur."
      }
    ],
    "question": "Omuriliğin hemen yukarısında ne bulunur?",
    "options": [
      "Orta beyin",
      "Omurilik soğanı",
      "Talamus"
    ],
    "answer": 1,
    "why": "Aşağıdan yukarı ilerlerken önce omurilik soğanı, sonra pons, sonra orta beyin gelir.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/brainstem-and-spinal-cord/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing"
    ]
  },
  {
    "id": "kokler",
    "unit": "Omurilik ve duyu",
    "title": "Omuriliğin giriş ve çıkışları",
    "region": "spinal",
    "steps": [
      {
        "simple": "Parmağını oynat. Bir haber dışarı gider, bir başkası geri gelir.",
        "explain": "Omuriliğe her iki yandan sinir lifleri bağlanır. Duyular arka kökten içeri girer, kasa giden komutlar ön kökten çıkar.",
        "clinical": "Arka kök ganglionu birincil duyu nöronlarının gövdelerini barındırır. Ön ve arka kök birleşince hem duyu hem hareket lifleri taşıyan karma bir omurilik siniri oluşur."
      },
      {
        "simple": "Bir ağda iplerin ayrılıp yeniden buluştuğunu düşün.",
        "explain": "Birkaç omurilik düzeyinden gelen lifler bir araya gelip yeniden dağılabilir. Koluna giden sinirlerin çoğu böyle bir ağdan çıkar.",
        "clinical": "Brakiyal pleksus çoğunlukla C5–T1 düzeylerindeki spinal sinirlerin ön dallarından oluşur. Median, ulnar ve radyal sinirler farklı köklerin liflerini birlikte taşıyabilir."
      },
      {
        "simple": "Kolunun derisinde yan yana çizgiler düşün. Her bölgeden gelen haberin bir giriş kapısı var.",
        "explain": "Tek bir omurilik köküyle ilişkili deri alanına dermatom denir. Yan yana duran alanlar biraz üst üste biner.",
        "clinical": "Uyuşmanın tek bir periferik sinirin alanına mı, bir kökün dermatomuna mı uyduğu lokalizasyonda önemlidir. Dermatom haritalarında kişisel farklılıklar ve komşu köklerin örtüşmesi hesaba katılır."
      }
    ],
    "question": "Parmak derisinden gelen duyu hangi kökten içeri girer?",
    "options": [
      "Ön kök",
      "Arka kök",
      "Her iki motor kök"
    ],
    "answer": 1,
    "why": "Arka kök duyu girişidir. Ön kök, kasa giden motor lifleri taşır.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-4-the-sensory-and-motor-exams"
    ]
  },
  {
    "id": "titresim",
    "unit": "Omurilik ve duyu",
    "title": "Ayağımdaki titreşim hangi yoldan gelir?",
    "region": "thalamus",
    "steps": [
      {
        "simple": "Ayağının yanında bir kedi mırıldanıyor. Titreşimi hissettiğini düşün.",
        "explain": "Titreşimin haberi ayaktan omuriliğe gelir. Arka sütun adı verilen yolda yukarı çıkar ve başlangıçta aynı tarafta kalır.",
        "clinical": "Bacaktan gelen titreşim ve bilinçli eklem konumu bilgisi medialdeki gracilis demetinde yükselir. Üst gövdeden ve koldan gelen lifler daha dıştaki cuneatus demetinde seyreder."
      },
      {
        "simple": "Haber başına doğru ilerler. Yukarıda karşı tarafa geçer.",
        "explain": "Omurilik soğanında ikinci bir sinir hücresi haberi alır. Bu hücrenin uzantısı orta çizgiyi geçer ve talamusa çıkar.",
        "clinical": "Grasil ve kuneat çekirdeklerden çıkan iç kavisli lifler medullada çapraz yapar. Karşı tarafta medial lemniskusu oluşturarak talamustaki ventral posterolateral çekirdeğe, kısaca VPL’ye gider."
      },
      {
        "simple": "Sağ ayağından gelen haber beyninin sol yanındaki ayak alanına ulaşır.",
        "explain": "Talamustan çıkan yeni lifler bilgiyi duyu kabuğuna götürür. Ayak alanı beynin iki yarısı arasındaki yarığa yakındır.",
        "clinical": "VPL’den çıkan lifler iç kapsülün arka bacağından geçerek primer somatik duyu korteksine gider. Sağ arka sütundaki bir omurilik lezyonu, lezyon altında sağ tarafta titreşim ve eklem konumu duyusunu bozabilir."
      }
    ],
    "question": "Ayaktan gelen titreşim bilgisinin ana yolu nerede taraf değiştirir?",
    "options": [
      "Ayak bileğinde",
      "Talamusta",
      "Omurilik soğanında"
    ],
    "answer": 2,
    "why": "Lifler omurilikte aynı tarafta yükselir. İkinci nöronun uzantıları omurilik soğanında çapraz yapar.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-4-the-sensory-and-motor-exams"
    ]
  },
  {
    "id": "sicaklik",
    "unit": "Omurilik ve duyu",
    "title": "Serinliği nasıl ayırt ederim?",
    "region": "parietal",
    "steps": [
      {
        "simple": "Serin bir rüzgâr düşün. Yanağının serinlediğini hissedebilirsin.",
        "explain": "Sıcaklık değişimini algılayan sinir uçları vardır. Dokuya zarar verebilecek kadar yüksek veya düşük sıcaklıklar başka uyarı uçlarını da harekete geçirebilir.",
        "clinical": "Termoreseptörlerde sıcaklığa duyarlı iyon kanalları bulunur. Nosiseptörler potansiyel doku hasarıyla ilişkili uyaranlara yanıt verir. Nosisepsiyon ile öznel ağrı deneyimi her zaman bire bir örtüşmez."
      },
      {
        "simple": "Şimdi rüzgâr koluna değdi. Bu haber omuriliğe girince kısa sürede karşıya geçer.",
        "explain": "Koldan gelen sıcaklık haberi omuriliğin arka kısmında el değiştirir. İkinci hücrenin uzantısı karşı tarafa geçip başa doğru yükselir.",
        "clinical": "Aδ ve C lifleri arka boynuza girmeden önce kısa bir mesafe yukarı ya da aşağı ilerleyebilir. İkinci nöronlar ön beyaz komissürden geçerek karşı anterolateral sistemde yükselir."
      },
      {
        "simple": "Nerenin üşüdüğünü ve bundan hoşlanıp hoşlanmadığını ayrı ayrı fark edebilirsin.",
        "explain": "Talamus ve birden çok beyin alanı gelen bilgiyi birlikte işler. Yüzden gelen haberler ise önce beyin sapına girer.",
        "clinical": "Spinotalamik yol gövdeden bilgi taşır. Yüzün ağrı ve sıcaklık duyusu büyük ölçüde trigeminal sinir ve spinal trigeminal çekirdek üzerinden iletilir. İnsula da sıcaklık ve ağrının işlenmesine katılır."
      }
    ],
    "question": "Koldan gelen sıcaklık bilgisi genellikle nerede çapraz yapar?",
    "options": [
      "Omurilikte, girişe yakın",
      "Beyin kabuğunda",
      "Beyincikte"
    ],
    "answer": 0,
    "why": "Bu yolun ikinci nöronu omuriliğin içinde karşıya geçer. Titreşim bilgisi daha yukarıda çapraz yapar.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/pain/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function"
    ]
  },
  {
    "id": "konum",
    "unit": "Omurilik ve duyu",
    "title": "Bakmadan elimi nasıl bulurum?",
    "region": "cerebellum",
    "steps": [
      {
        "simple": "Otururken gözlerini kapatsan bile kolunun bükük mü düz mü olduğunu bilirsin.",
        "explain": "Bedeninin duruşunu görmeden hissedebilmene konum duyusu denir. Kas, tendon ve eklemlerden gelen işaretler bu bilgiye katkı sağlar.",
        "clinical": "Propriosepsiyonda kas iğciği kas uzunluğu ve değişim hızına duyarlıdır. Golgi tendon organı gerilim hakkında bilgi verir. Eklem çevresindeki ve derideki reseptörler de katkıda bulunur."
      },
      {
        "simple": "Kolun büküldükçe bazı kasların uzar. İçlerindeki minicik algılayıcılar bunu fark eder.",
        "explain": "Kasın içindeki kas iğciği, gerilmeyi omuriliğe bildirir. Böylece beynin, kolunun duruşunu güncelleyebilir.",
        "clinical": "Kas iğciğinin grup Ia ve II lifleri omuriliğe girer. Gama motor nöronlar, kas kısalırken iğciğin gerime duyarlılığını korumaya yardımcı olur."
      },
      {
        "simple": "Elinin yerini bilirsin. Beyinciğin de bu haberi hareketini ayarlamak için kullanır.",
        "explain": "Konum bilgisinin bir bölümü farkındalık için beyin kabuğuna ulaşır. Bir bölümü farkında olmadan hareketi ayarlamak için beyinciğe gider.",
        "clinical": "Bilinçli propriosepsiyonun başlıca yolu arka sütun ve medial lemniskustur. Alt uzuvdan dorsal spinoserebellar yol, üst uzuvdan kuneoserebellar yol beyinciğe bilgi taşır."
      }
    ],
    "question": "Kas uzadığında bunu algılayan özel yapı nedir?",
    "options": [
      "Göz bebeği",
      "Kas iğciği",
      "İç kulak salyangozu"
    ],
    "answer": 1,
    "why": "Kas iğciği uzunluk ve gerilme hızındaki değişiklikleri bildirir. Tendon organı özellikle kasın oluşturduğu gerilime duyarlıdır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/proprioception/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/spinal-control-of-movement/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-5-the-coordination-and-gait-exams"
    ]
  },
  {
    "id": "refleks",
    "unit": "Omurilik ve duyu",
    "title": "Diz neden kendiliğinden sıçrar?",
    "region": "spinal",
    "steps": [
      {
        "simple": "Doktor dizinin altına hafifçe vurunca bacağın öne doğru oynayabilir.",
        "explain": "Diz kapağının altındaki tendona vurulması, uyluğun önündeki kası kısa süreli gerer. Kas iğcikleri bu değişimi algılar.",
        "clinical": "Patellar refleksin duyu kolu, kuadriseps kas iğciklerinden çıkan Ia liflerinden oluşur. Femoral sinir üzerinden L2–L4 omurilik segmentlerine, ağırlıklı olarak L4’e ulaşır."
      },
      {
        "simple": "Haber sırtındaki omuriliğe gelir. Oradan hemen kasa dönebilir.",
        "explain": "Duyu hücresi omurilikte aynı kasa giden hareket hücresini uyarır. Başlaması için önce karar vermen gerekmeyen bu hızlı yanıta refleks denir.",
        "clinical": "Gerilme refleksinin temel uyarıcı kolunda duyu lifi ile alfa motor nöron arasında tek bir sinaps vardır. Motor akson ön kökten çıkar ve kuadriseps kasını kasarak dizi açar."
      },
      {
        "simple": "Bir kas çalışırken öteki biraz gevşer. Böylece bacağın rahatça hareket eder.",
        "explain": "Omurilikte başka bir hücre, ters yönde çalışan kasın komutunu azaltır. Beyinden gelen yollar da refleksin gücünü etkileyebilir.",
        "clinical": "Ia lifinin bir dalı inhibitör ara nöron üzerinden antagonist kasın motor nöronlarını baskılar. Buna karşılıklı inhibisyon denir. Bu kol, doğrudan uyarıcı koldan bir fazla sinaps içerir."
      }
    ],
    "question": "Diz refleksinin en kısa bağlantısı nerede kurulur?",
    "options": [
      "Görme kabuğunda",
      "İç kulakta",
      "Omurilikte"
    ],
    "answer": 2,
    "why": "Omurilikte duyu lifi hareket hücresine doğrudan bağlanabilir. Beyin bu yanıtı ayrıca düzenler.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/spinal-control-of-movement/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-4-the-sensory-and-motor-exams"
    ]
  },
  {
    "id": "yarim-kord",
    "unit": "Omurilik ve duyu",
    "title": "İki duyunun yolları neden ayrılır?",
    "region": "spinal",
    "steps": [
      {
        "simple": "Sağ bacağından iki haber yola çıksın. Biri titreşim, öbürü sıcaklık haberi.",
        "explain": "Titreşim omuriliğin sağında yükselir. Sıcaklık bilgisi ise girişten kısa süre sonra sol yana geçer.",
        "clinical": "Sağ alt ekstremiteden gelen dorsal kolon lifleri sağ fasikulus grasiliste, spinotalamik liflerin çoğu ise sol anterolateral sistemde yükselir. İki yolun farklı seviyelerde çapraz yapması klinik ayırım sağlar."
      },
      {
        "simple": "Bir çizimde omuriliğin sağ yarısını kapat. Hangi haberin yolu kapandı?",
        "explain": "Göğüs düzeyinde sağ yarıyı kapatırsan sağ bacaktan gelen titreşim ile sol bacaktan gelen sıcaklık yolları etkilenir.",
        "clinical": "Sağ hemikord lezyonunda lezyon altında sağda vibrasyon ve pozisyon kaybı, solda ağrı ve sıcaklık kaybı beklenebilir. Karşı taraftaki kayıp çoğu kez lezyondan birkaç segment aşağıda başlar."
      },
      {
        "simple": "Aşağıya giden bir yol daha var. O da sağ bacağın hareketine yardım ediyor.",
        "explain": "Sağ yandaki hareket yolu da kesintiye uğrarsa sağ bacak güçsüzleşebilir. Bilginin önce nerede karşıya geçtiğini bilmek bu bulmacayı çözer.",
        "clinical": "Lateral kortikospinal yol daha yukarıda, medullada çapraz yapmıştır. İpsilateral üst motor nöron güçsüzlüğü ve derin duyu kaybına kontralateral ağrı-sıcaklık kaybının eşlik etmesi klasik Brown-Séquard örüntüsüdür. Tam örüntü klinikte seyrektir."
      }
    ],
    "question": "Göğüs düzeyinde sağ yarı etkilenirse hangi bacakta titreşim azalabilir?",
    "options": [
      "Sağ bacakta",
      "Yalnız sol bacakta",
      "İki bacakta aynı ölçüde"
    ],
    "answer": 0,
    "why": "Sağ bacaktan çıkan titreşim lifleri göğüs düzeyinde hâlâ sağ taraftadır.",
    "sources": [
      "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/overview-of-spinal-cord-disorders",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/"
    ]
  },
  {
    "id": "hareket-yolu",
    "unit": "Hareket",
    "title": "Bir parmağın hareket yolu",
    "region": "frontal",
    "steps": [
      {
        "simple": "Sağ elinin başparmağını kaldırmayı düşün. Önce bir plan yaparsın.",
        "explain": "Hareket alanlarının önündeki bölgeler hangi hareketi ne zaman yapacağını hazırlamaya katılır. Sonra hareket kabuğundan aşağıya sinyaller çıkar.",
        "clinical": "Premotor korteks dış ipuçlarına göre hareketin hazırlanmasında, ek motor alan kişinin başlattığı hareket dizilerinde rol alır. Primer motor kortekste tek parmak hareketleri örtüşen nöron gruplarıyla temsil edilir."
      },
      {
        "simple": "Haber beyninin sol yanından aşağı iner. Dar bir geçitten geçer.",
        "explain": "Beynin içinde birçok hareket lifi iç kapsül adlı beyaz madde bölgesinde toplanır. Buradan beyin sapına inerler.",
        "clinical": "Kortikospinal lifler korona radiatadan iç kapsülün arka bacağına, ardından orta beyin sapçıkları, pons ve medulla piramitlerine ilerler. Liflerin yakınlığı nedeniyle küçük bir iç kapsül lezyonu geniş bir güç kaybı yaratabilir."
      },
      {
        "simple": "Haber karşıya geçer. Boynundan koluna doğru gider ve parmağın kalkar.",
        "explain": "Hareket liflerinin çoğu omuriliğe girmeden karşıya geçer. Boyun düzeyindeki omurilik hücreleri sağ elini oynatan kaslara sinyal gönderir.",
        "clinical": "Piramidal çaprazdan geçen aksonlar lateral kortikospinal yolda iner. Özellikle ince el hareketlerinde bazı lifler motor nöronlarla doğrudan, çok sayıda lif de ara nöronlar üzerinden bağlantı kurar."
      }
    ],
    "question": "Sağ başparmağın ince hareketlerinde hangi motor kabuk daha etkilidir?",
    "options": [
      "Sağ",
      "Sol",
      "Yalnız beyincik kabuğu"
    ],
    "answer": 1,
    "why": "Başlıca kortikospinal liflerin çoğu omurilik soğanının sonunda çapraz yapar.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/"
    ]
  },
  {
    "id": "motor-noron",
    "unit": "Hareket",
    "title": "Güç kaybı hangi yoldan kaynaklanır?",
    "region": "spinal",
    "steps": [
      {
        "simple": "Beyninden omuriliğine giden bir yol düşün. Bu ilk bölüm.",
        "explain": "Beyin kabuğundan omuriliğe inen hücrelere üst motor nöron denir. Bunlar omurilikteki hareket devrelerini düzenler.",
        "clinical": "Üst motor nöron hasarında güç kaybına zamanla spastisite, canlı derin tendon refleksleri ve erişkinde ekstansör plantar yanıt eşlik edebilir. Akut dönemde tonus ve refleksler geçici olarak düşük olabilir."
      },
      {
        "simple": "Omuriliğinden kasına giden ikinci bir yol var. Bu yol son haberi götürür.",
        "explain": "Kası doğrudan uyaran sinir hücresine alt motor nöron denir. Bu hücre çalışmadığında kasın kasılması ve o kasla ilgili refleks zorlaşır.",
        "clinical": "Ön boynuz hücresi veya onun motor aksonunun hasarı gevşek güçsüzlük, refleks azalması ve nörojenik kas erimesine yol açabilir. Bazı durumlarda tek motor birimlerin görünür seyirmeleri olan fasikülasyonlar görülür."
      },
      {
        "simple": "Bir bacağın neden zor hareket ettiğini anlamak için birkaç ipucuna birlikte bakılır.",
        "explain": "Doktorlar hangi kasların güçsüz olduğuna ve reflekslere birlikte bakar. Aynı güç kaybı yolun farklı bölümlerindeki sorunlardan kaynaklanabilir.",
        "clinical": "Örneğin güçsüzlükle birlikte aynı kas grubunda refleks azalması refleks yayının bozulmasını düşündürür. Dağılım, duyu bulguları ve zaman çizgisi kök, sinir veya merkezî yol ayrımını destekler."
      }
    ],
    "question": "İskelet kasını doğrudan hangi hücre uyarır?",
    "options": [
      "Görme hücresi",
      "Üst motor nöron",
      "Alt motor nöron"
    ],
    "answer": 2,
    "why": "Alt motor nöronun ucu kas lifine ulaşır. Üst motor nöron bu hücrenin etkinliğini düzenler.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-4-the-sensory-and-motor-exams"
    ]
  },
  {
    "id": "hareket-sec",
    "unit": "Hareket",
    "title": "Hareketler arasından seçim",
    "region": "striatum",
    "steps": [
      {
        "simple": "Önünde bir kalem ve bir top var. Yalnızca kalemi almaya karar verdin.",
        "explain": "Beynin derinindeki bazal çekirdekler, hareketler arasından seçim yapılan devrelere katılır. Bu devrelerin girişlerinden biri çizgili cisimdir.",
        "clinical": "Dorsal striatumu kaudat çekirdek ve putamen oluşturur. Korteksten uyarıcı giriş alır. Globus pallidusun iç bölümü ve substantia nigranın retiküler bölümü başlıca çıkış çekirdekleridir."
      },
      {
        "simple": "Bir kapıyı kapalı tutan eli düşün. El çekilince kapı açılabilir.",
        "explain": "Bir hareketi tutan sinyali azaltmak, o hareketin başlamasını kolaylaştırabilir. Buna engelin kalkması diyebilirsin.",
        "clinical": "Klasik doğrudan yol modelinde striatum iç pallidumu baskılar. Böylece talamusa giden tonik inhibisyon azalır. Dolaylı yolda dış pallidum ve subtalamik çekirdek üzerinden çıkış inhibisyonu artabilir."
      },
      {
        "simple": "Kaleme uzanırken başka hareketleri bekletirsin. Bu işi birçok hücre birlikte yapar.",
        "explain": "Dopamin adlı haberci bu iki yolun dengesini değiştirir. Yollardan birini sürekli açan basit bir düğme gibi çalışmaz.",
        "clinical": "Nigrostriatal dopamin klasik modelde D1 ve D2 reseptörleri üzerinden farklı etkiler gösterir. Parkinson hastalığında substantia nigra pars compacta nöronlarının kaybı hareket yavaşlığına katkıda bulunur. İki yolun birlikte etkinleşebildiği bu devreyi basit aç-kapa modeli tam açıklamaz."
      }
    ],
    "question": "Kaudat çekirdek ve putamen birlikte neyi oluşturur?",
    "options": [
      "Dorsal striatumu",
      "Görme sinirini",
      "Beyin zarlarını"
    ],
    "answer": 0,
    "why": "Striatum, kabuktan bazal çekirdeklerin hareket devresine gelen bilginin önemli girişidir.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/basal-ganglia/"
    ]
  },
  {
    "id": "beyincik-devresi",
    "unit": "Hareket",
    "title": "Beyinciğin içindeki devre",
    "region": "cerebellum",
    "steps": [
      {
        "simple": "İnce bir çizginin üstünde yürüdüğünü hayal et. Gövden ve ayakların birlikte ayarlanır.",
        "explain": "Beyinciğin orta bölümü gövdeyi dengede tutmaya, yanları kol ve bacak hareketlerini düzenlemeye katılır.",
        "clinical": "Vermis özellikle aksiyel kaslarla, ara bölge uzuvların hareketiyle ilişkilidir. Lateral yarımküreler planlamaya katkı verir. Flokülonodüler lob vestibüler sistemle yakın çalışır."
      },
      {
        "simple": "Beyinciğinde dalları yelpaze gibi açılan hücreler var. Birçok yerden haber alırlar.",
        "explain": "Çok dallı Purkinje hücreleri, beyincik kabuğunun çıkışını oluşturur. Alttaki hücrelerin etkinliğini azaltarak sinyal akışını ayarlar.",
        "clinical": "Yosunsu lifler granül hücreleri ve paralel lifler üzerinden Purkinje hücrelerine ulaşır. Alt olivadan gelen tırmanıcı lifler Purkinje hücreleriyle güçlü bağlantı kurar. Purkinje hücreleri derin veya vestibüler çekirdekleri GABA ile baskılar."
      },
      {
        "simple": "Beyincik haberini geri yollar. Böylece bir sonraki adımın boyu ayarlanabilir.",
        "explain": "Derindeki hücrelerden çıkan mesajlar, talamus üzerinden hareket kabuğuna veya doğrudan beyin sapına döner.",
        "clinical": "Dentat çekirdeğin başlıca çıktısı üst beyincik sapından çıkar ve orta beyinde çapraz yaparak karşı ventrolateral talamusa ilerler. Orta beyincik sapı ise çoğunlukla ponstan gelen girişleri taşır."
      }
    ],
    "question": "Beyincik kabuğunun çıkış hücresi hangisidir?",
    "options": [
      "Retina konisi",
      "Purkinje hücresi",
      "Kas iğciği"
    ],
    "answer": 1,
    "why": "Purkinje hücreleri, beyinciğin derin çekirdeklerine veya vestibüler çekirdeklere baskılayıcı sinyal yollar.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/cerebellum/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-5-the-coordination-and-gait-exams"
    ]
  },
  {
    "id": "talamus",
    "unit": "Hareket",
    "title": "Talamusun ayrı durakları",
    "region": "thalamus",
    "steps": [
      {
        "simple": "Aynı istasyonda farklı trenler durur. Her tren başka bir yere gider.",
        "explain": "Beynin ortasına yakın iki talamus bulunur. Her birinde farklı türde bilgileri farklı kabuk alanlarına gönderen hücre grupları vardır.",
        "clinical": "Talamus, üçüncü ventrikülün iki yanında yer alan diensefalon yapısıdır. Çekirdekleri kabukla karşılıklı bağlantı kurar. Bu geri dönüşler duyusal aktarımın düzenlenmesine katkıda bulunur."
      },
      {
        "simple": "Elinden gelen dokunma haberi ile yanağından gelen haber ayrı duraklara uğrar.",
        "explain": "Beden ve yüz duyuları talamusun komşu bölümlerine gelir. İkisi de parietal lobdaki duyu haritasında kendi yerlerine gider.",
        "clinical": "Gövde ve uzuvların somatik duyuları ventral posterolateral çekirdeğe, yüzünkiler ventral posteromedial çekirdeğe ulaşır. Bu çekirdeklere kısaca VPL ve VPM denir."
      },
      {
        "simple": "Görüntünün, sesin ve hareketin de ayrı durakları var.",
        "explain": "Görme ve işitme bilgileri farklı duraklardan geçer. Bazı talamus bölümleriyse hareketin ayarlanmasına yardım eder.",
        "clinical": "Lateral genikulat çekirdek görme, medial genikulat çekirdek işitme yolundadır. Ventral anterior ve ventral lateral çekirdekler bazal çekirdekler ile beyinciğin hareket devrelerine katılır."
      }
    ],
    "question": "Hangi aktarma noktası işitme bilgisini taşır?",
    "options": [
      "VPL",
      "Lateral genikulat çekirdek",
      "Medial genikulat çekirdek"
    ],
    "answer": 2,
    "why": "Medial genikulat çekirdek işitme bilgisini temporal loba iletir. Lateral genikulat çekirdek görme yolundadır.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/basal-ganglia/"
    ]
  },
  {
    "id": "koku",
    "unit": "Kafa sinirleri",
    "title": "I · Burnum çileği nasıl tanır?",
    "region": "temporal",
    "steps": [
      {
        "simple": "Çileğin kokusu burnuna kadar gelir. Havada küçücük koku parçaları taşınır.",
        "explain": "Koku molekülleri burnun üst kısmındaki ıslak yüzeyde çözünür. Koku hücrelerindeki uygun alıcılara bağlanırlar.",
        "clinical": "Koku epiteli, dendrit uçlarında silyalar taşıyan bipolar duyu nöronları içerir. Koku reseptörlerinin farklı birleşimlerde etkinleşmesi çok sayıda kokunun ayırt edilmesine katkı verir."
      },
      {
        "simple": "Burnunun üstündeki ince yollar haberi küçük bir durağa taşır.",
        "explain": "Koku hücrelerinin uzantıları bir araya gelerek birinci kafa sinirini oluşturur. İlk durak, beynin alt yüzündeki koku soğancığıdır.",
        "clinical": "Olfaktör lifler etmoid kemiğin kalbursu levhasından geçer. Koku soğancığının glomerüllerinde mitral ve püsküllü hücrelerle bağlantı kurarlar."
      },
      {
        "simple": "Çileğin kokusu sana bir yaz gününü hatırlatabilir.",
        "explain": "Haber, beynin iç ve alt tarafındaki koku bölgelerine ulaşır. Bu bölgeler anılarla ve duygularla ilgili ağlarla bağlantılıdır.",
        "clinical": "Olfaktör traktus piriform korteks ve amigdala çevresine uzanır. Birincil koku kabuğuna ulaşmadan önce zorunlu bir talamus durağı yoktur. Daha sonraki koku işlemede talamus da yer alır."
      }
    ],
    "question": "Koku yolunu başka duyuların çoğundan ayıran özellik nedir?",
    "options": [
      "İlk koku kabuğuna talamusa uğramadan ulaşabilmesi",
      "Göz sinirini kullanması",
      "Önce omuriliğe inmesi"
    ],
    "answer": 0,
    "why": "Koku soğancığından çıkan lifler piriform kortekse doğrudan bilgi taşıyabilir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/olfaction/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing"
    ]
  },
  {
    "id": "gorme-alani",
    "unit": "Kafa sinirleri",
    "title": "II · İki gözün ortak haritası",
    "region": "occipital",
    "steps": [
      {
        "simple": "Öne bakarken sağındaki oyuncağı iki gözün de görebilir.",
        "explain": "Her gözün gördüğü alanın büyük kısmı diğeriyle örtüşür. Her gözün arkasında görüntünün sağ ve sol parçaları ayrı hücreleri uyarır.",
        "clinical": "Görüş alanının sağ yarısı sağ retinanın nazal, sol retinanın temporal yarısına yansır. Retina ganglion hücrelerinin aksonları ikinci kafa siniri olan optik siniri oluşturur."
      },
      {
        "simple": "Gözlerinin arkasındaki bir kavşakta bazı haberler yol değiştirir.",
        "explain": "Burun tarafındaki retina lifleri kavşakta karşıya geçer. Şakak tarafındakiler aynı tarafta kalır.",
        "clinical": "Optik kiazmada yalnız nazal retina lifleri çapraz yapar. Bu düzen, sol optik traktusun iki gözün de sağ görme alanından bilgi taşımasını sağlar."
      },
      {
        "simple": "Sağında duran oyuncağın haberi beyninin sol arka bölümüne gider.",
        "explain": "Kavşaktan sonra sağ görme alanına ait bilgi aynı tarafta toplanır. İki gözün bu alandan aldığı haberler birlikte yol alır.",
        "clinical": "Tek optik sinir lezyonu aynı gözün görmesini etkiler. Orta hat kiazma basısı iki gözün dış görme alanlarında kayıp oluşturabilir. Sol optik traktus hasarı sağ homonim hemianopsiye yol açabilir."
      }
    ],
    "question": "Görüş alanının sağ yarısından gelen bilgi hangi kabuğa ulaşır?",
    "options": [
      "Sağ görme kabuğu",
      "Sol işitme kabuğu",
      "Sol görme kabuğu"
    ],
    "answer": 2,
    "why": "Kiazmadaki kısmi çapraz, sağ görme alanındaki bilgiyi sol oksipital loba yönlendirir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam"
    ]
  },
  {
    "id": "goz-hareket",
    "unit": "Kafa sinirleri",
    "title": "III, IV ve VI · Topu gözle izle",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Sağa giden topu izlerken sağ gözün dışa, sol gözün burnuna doğru döner.",
        "explain": "Sağ gözünü sağa çeken kasın siniri altıncı kafa siniridir. Sol gözünü burnuna doğru çeken kası üçüncü kafa siniri çalıştırır.",
        "clinical": "Abdusens siniri VI, lateral rektusu uyarır. Okülomotor sinir III, medial rektusla birlikte üst ve alt rektus, alt oblik ve üst göz kapağını kaldıran kası da uyarır."
      },
      {
        "simple": "Şimdi top merdivenden aşağı yuvarlanıyor. Gözlerin aşağıya da bakabilir.",
        "explain": "Dördüncü sinir, göz içe dönükken onu aşağı çevirmeye yardım eden üst eğik kası çalıştırır. İki gözün uyumu tek görüntü görmene destek olur.",
        "clinical": "Troklear sinir IV, orta beynin arkasından çıkar ve karşı taraftaki çekirdekten lif taşır. Üst oblik kasın güçsüzlüğü aşağı bakışta artan dikey çift görmeye yol açabilir."
      },
      {
        "simple": "Aydınlık bir yere çıkınca gözlerinin ortasındaki siyah noktalar küçülür.",
        "explain": "Göz bebeği, içeri giren ışık miktarını ayarlar. Işık haberi göz siniriyle gelir ve küçülme komutu üçüncü sinirle gider.",
        "clinical": "Optik sinirden pretektal alana gelen bilgi iki Edinger-Westphal çekirdeğine iletilir. Parasempatik lifler III ile siliyer gangliona, oradan göz bebeği sfinkterine gider. Bu bağlantı iki göz bebeğinin birlikte yanıtını açıklar."
      }
    ],
    "question": "Gözü burundan uzağa, dış yana çeviren kasın siniri hangisidir?",
    "options": [
      "IV",
      "VI",
      "II"
    ],
    "answer": 1,
    "why": "Altıncı sinir lateral rektusu çalıştırır. İkinci sinir görme bilgisini taşır.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam",
      "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves"
    ]
  },
  {
    "id": "yuz",
    "unit": "Kafa sinirleri",
    "title": "V ve VII · Yanak, çene ve gülümseme",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Yanağına bir tüy değdiğini düşün. Haber üç dallı bir sinirden geçer.",
        "explain": "Beşinci kafa siniri yüzün duyusunun çoğunu taşır. Dalları alın, yanak ve çene çevresinden bilgi getirir.",
        "clinical": "Trigeminal sinirin dalları oftalmik V1, maksiller V2 ve mandibular V3’tür. Yüzün ince dokunma bilgisi başlıca ponstaki ana duyu çekirdeğine, ağrı ve ısı bilgisi spinal trigeminal çekirdeğe gider."
      },
      {
        "simple": "Elmayı ısırırken alt çenen hareket eder. Beşinci sinirin bir dalı burada da çalışır.",
        "explain": "Çiğneme kaslarını çalıştıran lifler, beşinci sinirin alt çene dalına katılır. Bir sinir hem haber getirip hem komut götürebilir.",
        "clinical": "Trigeminal motor çekirdek ponstadır. V3 içindeki motor lifler masseter, temporal kas ve pterigoid kasları uyarır. Göz ve üst çene dalları bu çiğneme liflerini taşımaz."
      },
      {
        "simple": "Arkadaşını görünce gülümsersin. Şimdi yüz kaslarına başka bir sinir haber götürür.",
        "explain": "Yedinci kafa siniri dudak köşelerini kaldırmak ve göz kapaklarını kapatmak gibi yüz hareketlerine yardım eder.",
        "clinical": "Fasiyal sinir VII mimik kaslarını uyarır. Kornea refleksinde duyu kolu V1, göz kırpmanın hareket kolu VII’dir. Periferik VII lezyonu aynı tarafta alın ve alt yüz hareketlerini birlikte bozabilir."
      }
    ],
    "question": "Gülümserken dudak köşelerine motor komutu hangi sinir taşır?",
    "options": [
      "VII",
      "V1",
      "II"
    ],
    "answer": 0,
    "why": "Yüz kaslarına hareket komutunu VII taşır. V yüz duyusu ve çiğnemede önemlidir.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves"
    ]
  },
  {
    "id": "denge",
    "unit": "Kafa sinirleri",
    "title": "VIII · Başımın döndüğünü nasıl bilirim?",
    "region": "brainstem",
    "steps": [
      {
        "simple": "İç kulağının bir kısmı sesleri duyar. Bir başka kısmı başının nasıl hareket ettiğini anlar.",
        "explain": "Sekizinci kafa sinirinin işitme ve denge için iki ayrı dalı vardır. İç kulaktan taşıdıkları haberler beyin sapında farklı hücrelere gider.",
        "clinical": "Vestibülokoklear sinirin koklear dalı spiral ganglion, vestibüler dalı vestibüler ganglion nöronlarının uzantılarını içerir. İki dal pons ile medulla sınırının yan tarafında beyin sapına girer."
      },
      {
        "simple": "Başınla hayır derken küçük kıvrık borulardaki sıvı hareketini düşün.",
        "explain": "Yarım daire kanalları başın dönüşündeki değişikliklere duyarlıdır. Yanlarındaki iki kese, başının eğimini ve düz yöndeki hız değişimini bildirir.",
        "clinical": "Üç yarım daire kanalının ampullalarındaki tüylü hücreler açısal ivmeye yanıt verir. Utrikül ve sakkül içindeki otolit organları doğrusal ivmeyi ve yerçekimini algılar."
      },
      {
        "simple": "Başın oynarken bile baktığın oyuncak yerinde görünebilir. Gözlerin buna yardım eder.",
        "explain": "Denge sistemi göz kaslarına hızla haber yollar. Başın bir yöne hareket ettiğinde gözlerin ters yöne kayıp görüntüyü sabit tutabilir.",
        "clinical": "Vestibülo-oküler refleks vestibüler çekirdekleri ve göz hareketi çekirdeklerini birbirine bağlar. Medial longitudinal fasikül bu eşgüdümde görev alır. Beyincik refleksin büyüklüğünü ayarlar."
      }
    ],
    "question": "Başın dönmeye başladığında hangi yapı bunu algılar?",
    "options": [
      "Koku soğancığı",
      "Göz merceği",
      "Yarım daire kanalları"
    ],
    "answer": 2,
    "why": "Yarım daire kanalları dönüşün hızındaki değişimi algılar. Otolit organları düz yöndeki ivme ve eğimle ilgilidir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-the-ear/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/vestibular-system/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam"
    ]
  },
  {
    "id": "tat",
    "unit": "Kafa sinirleri",
    "title": "VII, IX ve X · Elmanın tadı",
    "region": "insula",
    "steps": [
      {
        "simple": "Bir elma ısırdığını düşün. Ağzındaki su elmanın tadını taşıyan parçaları çözer.",
        "explain": "Tat tomurcuklarındaki hücreler çözünmüş maddeleri algılar. Tatlı, tuzlu, ekşi, acı ve umami gibi tatlar dilde birbirinden bütünüyle ayrı bölgelere hapsolmaz.",
        "clinical": "Tatlı, acı ve umami çoğunlukla G proteinine bağlı reseptörlerle algılanır. Ekşi tatta protonlara duyarlı iyon kanalları önemlidir. Tat hücreleri sinir uçlarına sinyal iletir."
      },
      {
        "simple": "Dilinin önünden ve arkasından farklı yollarla haber gider.",
        "explain": "Dilin ön bölümündeki tadın çoğunu yedinci sinir, arkadaki tadı dokuzuncu sinir taşır. Boğazın bazı bölgelerinde onuncu sinir de görev alır.",
        "clinical": "Ön üçte ikinin tat lifleri çoğunlukla korda timpani ile VII’ye katılır. Arka üçte bir ile çevresi hendekli papillaların tadı IX, epiglot çevresinin tadı X aracılığıyla taşınır. Genel dokunma duyusunun yolu farklı olabilir."
      },
      {
        "simple": "Beynindeki gizli kıvrım elmanın tadını anlamana yardım eder. Kokusu da buna katılır.",
        "explain": "Tat işaretleri beyin sapında ve talamusta duraklar. Sonra insula denen derin kabuk alanı ve komşu bölgeler tadı işler.",
        "clinical": "Aferentler medulladaki soliter traktus çekirdeğinin rostral bölümüne ulaşır. Bilgi talamusun ventral posteromedial çekirdeğinin küçük hücreli bölümünden ön insula ve frontal operkuluma iletilir."
      }
    ],
    "question": "Dilin arka üçte birinden tat haberini hangi sinir taşır?",
    "options": [
      "II",
      "IX",
      "XII"
    ],
    "answer": 1,
    "why": "Dokuzuncu sinir dilin arka bölümünden tat taşır. On ikinci sinir çoğu dil kasını hareket ettirir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/taste/",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing"
    ]
  },
  {
    "id": "yutma",
    "unit": "Kafa sinirleri",
    "title": "IX ve X · Bir yudum su",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Bir yudum suyu yutarken dilin suyu arkaya doğru iter.",
        "explain": "Dil, lokmayı veya sıvıyı boğaza yöneltir. Boğazdan gelen duyu işaretleri yutma sırasını başlatıp düzenlemeye yardım eder.",
        "clinical": "Orofarenks duyusunda glossofaringeal sinir IX, alt farenks ve gırtlak girişinde vagus X önemli rol alır. Bu bilgiler medullada soliter traktus çekirdeğine ulaşır."
      },
      {
        "simple": "Su geçerken nefesine minicik bir ara verirsin. Hava yolun korunur.",
        "explain": "Yutma sırasında yumuşak damak kalkar ve gırtlak girişi korunur. Birçok kasın doğru sırada çalışması gerekir.",
        "clinical": "Medulladaki yutma ağı, nucleus ambiguus dâhil motor çekirdeklerin çıktısını koordine eder. Vagus farenks ve gırtlak kaslarının çoğunu, IX ise stilofarengeus kasını uyarır."
      },
      {
        "simple": "Konuşurken de boğazındaki kasları kullanırsın. Sesin böyle şekillenir.",
        "explain": "Onuncu sinir, ses tellerini hareket ettiren kaslara da gider. Dalları kalbe ve sindirim organlarına kadar ulaşır.",
        "clinical": "Vagusun rekürren laringeal dalı krikotiroid dışındaki iç gırtlak kaslarını uyarır. Tek taraflı hasarı ses kısıklığına yol açabilir. Krikotiroid kasa üst laringeal sinirin dış dalı gider."
      }
    ],
    "question": "Hem ses telleriyle hem iç organlarla bağlantılı sinir hangisidir?",
    "options": [
      "X, vagus",
      "I, koku siniri",
      "VI, abdusens"
    ],
    "answer": 0,
    "why": "Vagusun ayrı dalları gırtlak kaslarına ve göğüs ile karın içindeki organlara ulaşır.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam",
      "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis"
    ]
  },
  {
    "id": "boyun-dil",
    "unit": "Kafa sinirleri",
    "title": "XI ve XII · Omuz ve dil",
    "region": "brainstem",
    "steps": [
      {
        "simple": "“Bilmiyorum” der gibi omuzlarını hafifçe kaldır. Boynundaki kaslar çalıştı.",
        "explain": "On birinci kafa siniri omuz kaldırmaya ve başını çevirmeye yarayan iki büyük kasa komut götürür.",
        "clinical": "Aksesuar sinirin spinal lifleri üst servikal omurilikten çıkar ve foramen magnumdan kafatasına yükselir. Juguler delikten çıkarak sternokleidomastoid ve trapez kaslarına gider."
      },
      {
        "simple": "Soluna bakarken boynunun sağ tarafındaki bir kas yardım eder.",
        "explain": "Boynun iki yanındaki uzun kasların her biri, yüzünü karşı tarafa döndürmeye katkıda bulunur. Omuz kaldırmada ise aynı taraftaki kas çalışır.",
        "clinical": "Sağ sternokleidomastoid kas yüzü sola döndürür. Sağ XI lezyonunda sola çevirme ve sağ omzu yukarı kaldırma güçsüzleşebilir."
      },
      {
        "simple": "Şimdi “la la la” de. Dilin yer değiştirirken başka bir sinir çalışıyor.",
        "explain": "On ikinci sinir, konuşurken ve yutarken dilini hareket ettiren kasların çoğunu yönetir.",
        "clinical": "Hipoglossal çekirdek medulladadır. XII, palatoglossus dışındaki dil kaslarını uyarır. Tek taraflı alt motor nöron lezyonunda dil dışarı uzatılırken zayıf tarafa sapabilir."
      }
    ],
    "question": "Dil kaslarının çoğuna komut veren sinir hangisidir?",
    "options": [
      "XI",
      "XII",
      "VIII"
    ],
    "answer": 1,
    "why": "XII dil hareketinde, XI başın dönmesi ve omzun kalkmasında, VIII işitme ve dengede rol oynar.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam",
      "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves"
    ]
  },
  {
    "id": "kalp",
    "unit": "İç organlar",
    "title": "Koşunca kalbim neden hızlanır?",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Koşarken kalbin daha hızlı atar. Ona tek tek “şimdi at” demezsin.",
        "explain": "Kalp kendi ritmini üretebilir. Otonom sinir sistemi bu ritmi, o anda bedeninin neye ihtiyaç duyduğuna göre ayarlar.",
        "clinical": "Sinoatriyal düğümdeki hücreler kendiliğinden uyarı oluşturur. Sempatik ve parasempatik sinirler bu ritmi modüle eder. Hipotalamus ile beyin sapında yer alan merkezler kalp ve damar yanıtlarını birlikte düzenler."
      },
      {
        "simple": "Koşmaya başlayınca kalbin kaslarına daha hızlı kan gönderebilir.",
        "explain": "Kalbi yavaşlatan vagus etkisi azalır. Çaba artınca sempatik sinirler kalbin hızını ve kasılma gücünü artırmaya yardım eder.",
        "clinical": "Kalbe ulaşan sempatik yolun ilk nöronları üst göğüs omuriliğinden çıkar. Sempatik gangliondan sonraki lifler noradrenalin salgılar. Bu haberci kalpte beta-1 reseptörlerini etkinleştirir."
      },
      {
        "simple": "Dinlenmeye geçince kalp atışların yavaşlar. Bedeninden beynine de haber gelir.",
        "explain": "Büyük damarlardaki algılayıcılar gerilmeyi beyin sapına bildirir. Kalbe geri giden haberler basıncın dengelenmesine yardım eder.",
        "clinical": "Karotis sinüsünden IX, aort kavsinden X yoluyla soliter traktus çekirdeğine basınç bilgisi gelir. Basınç yükseldiğinde barorefleks, vagal etkinliği artırıp sempatik etkinliği azaltabilir. Vagal uçların asetilkolini kalpte M2 reseptörlerine bağlanır."
      }
    ],
    "question": "Kalbi yavaşlatan parasempatik sinir hangisidir?",
    "options": [
      "Görme siniri",
      "Koku siniri",
      "Vagus"
    ],
    "answer": 2,
    "why": "Vagus, kalbin ritim oluşturan ve uyarıyı ileten düğümlerini etkiler.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-4-homeostatic-regulation-of-the-vascular-system"
    ]
  },
  {
    "id": "ic-duyu",
    "unit": "İç organlar",
    "title": "Karnımdan beynime ne gelir?",
    "region": "insula",
    "steps": [
      {
        "simple": "Yemekten sonra karnının dolduğunu nasıl anlarsın? İçinden de haberler gelir.",
        "explain": "Mide duvarı gerilince sinir uçlarının etkinliği değişir. Bedenimizin içinden gelen işaretleri algılamaya iç duyum denir.",
        "clinical": "İnterosepsiyon organların mekanik ve kimyasal durumu hakkındaki bilgiyi kapsar. Mideden gelen gerilme sinyallerinin bir bölümü vagal duyu lifleriyle medulladaki soliter traktus çekirdeğine ulaşır."
      },
      {
        "simple": "Bağırsaklarının içinde küçük bir sinir ağı var. O da kendi arasında haberleşir.",
        "explain": "Bağırsak duvarındaki hücreler, yiyeceği ilerleten kasları ve salgıları yerinde ayarlayabilir. Beyinle kurdukları bağlantı bu işi düzenler.",
        "clinical": "Enterik sinir sisteminde miyenterik pleksus özellikle hareketi, submukozal pleksus salgı ve yerel çevreyi düzenler. Kısa refleksler bağırsak duvarında tamamlanabilir. Uzun reflekslerde merkezî sinir sistemi de devreye girer."
      },
      {
        "simple": "Karnının dolduğunu fark ettiğinde beyninin derindeki kıvrımı da çalışabilir.",
        "explain": "İnsula, organlardan gelen işaretleri başka duyular ve hislerle bir araya getirmeye yardım eder. Ne kadar yediğini fark etmende birden çok bölge çalışır.",
        "clinical": "İnsular korteks visseral duyuyu otonom düzenleme ve öznel yaşantıyla bütünleştiren ağlara katılır. Doyma davranışında hipotalamus, beyin sapı ve dolaşımdaki hormonal sinyaller de önemlidir."
      }
    ],
    "question": "Bağırsak duvarında kısa refleksler kurabilen sistem hangisidir?",
    "options": [
      "Enterik sinir sistemi",
      "Görme yolu",
      "Optik kiazma"
    ],
    "answer": 0,
    "why": "Enterik sinir ağları yerel bilgiyle çalışabilir. Beyinden gelen otonom bağlantılar da bu ağları etkiler.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis",
      "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-3-central-control"
    ]
  },
  {
    "id": "susama",
    "unit": "İç organlar",
    "title": "Susadığımı nasıl anlarım?",
    "region": "hypothalamus",
    "steps": [
      {
        "simple": "Terleyince su kaybedersin. Bir süre sonra su içmek isteyebilirsin.",
        "explain": "Vücudundaki su azaldığında kanda çözünmüş maddeler daha yoğun hâle gelebilir. Bu değişimi beynin derinindeki algılayıcılar fark eder.",
        "clinical": "Plazma ozmolalitesi yükseldiğinde hipotalamus çevresindeki ozmosa duyarlı hücreler susama yanıtına katılır. Dolaşan kan hacmi azaldığında basınç ve anjiyotensin sinyalleri de devreye girebilir."
      },
      {
        "simple": "Beynin su aramana yardım eder. Aynı anda böbreklerine bir haber gider.",
        "explain": "Hipotalamus, vazopressin denen bir hormon üretir. Bu haberci, beynin altındaki hipofiz bezinin arka bölümünden kana verilir.",
        "clinical": "Vazopressin ya da antidiüretik hormon, çoğunlukla hipotalamusun supraoptik ve paraventriküler çekirdeklerindeki büyük hücrelerde yapılır. Aksonlarla arka hipofize taşınır ve sinir uçlarından kana salınır."
      },
      {
        "simple": "Böbreklerin suyun bir kısmını geri alır. Böylece daha az su kaybedersin.",
        "explain": "Böbreklerin ince borucuklarında suyu geri geçiren yollar açılır. Su dengesi düzeldikçe hormon uyarısı da azalabilir.",
        "clinical": "Vazopressin toplayıcı kanallarda V2 reseptörlerini etkinleştirerek akuaporin-2 su kanallarının hücre zarına yerleşmesini artırır. Su geri emilimi artar ve idrar daha yoğun hâle gelir."
      }
    ],
    "question": "Vazopressin nerede üretilir?",
    "options": [
      "Böbrekte",
      "Hipotalamusta",
      "Arka hipofizde"
    ],
    "answer": 1,
    "why": "Üretim hipotalamustadır. Arka hipofiz bu hormonun kana salındığı yerdir.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-2-water-balance",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system"
    ]
  },
  {
    "id": "ic-saat",
    "unit": "İç organlar",
    "title": "Bedenim geceyi nasıl anlar?",
    "region": "hypothalamus",
    "steps": [
      {
        "simple": "Sabah olunca odan aydınlanır. Gözün yalnızca eşyaları görmek için çalışmaz.",
        "explain": "Gözdeki bazı hücreler çevrenin ne kadar aydınlık olduğunu da bildirir. Bu bilgi günlük ritimlerinin dış dünyayla uyumunu sağlar.",
        "clinical": "Retinadaki ışığa duyarlı ganglion hücreleri retinohipotalamik yol üzerinden suprakiazmatik çekirdeğe bilgi taşır. Bu küçük hücre grubu hipotalamusta optik kiazmanın üzerinde bulunur."
      },
      {
        "simple": "Beyninin içinde bir saat gibi çalışan hücreler var. Gerçek bir saat sesi çıkarmazlar.",
        "explain": "İç saat yaklaşık bir günlük düzenle çalışır. Işık bu düzenin ne zaman başlayacağını ayarlayan en önemli ipuçlarından biridir.",
        "clinical": "Sirkadiyen ritimler yaklaşık 24 saatlik iç döngülerdir. Suprakiazmatik çekirdek çevresel saatleri eşgüdümler. Zamanlama, ışığın günün hangi bölümünde alındığına da duyarlıdır."
      },
      {
        "simple": "Gece olunca bedenin uyku vaktine hazırlanır. Uzun süre uyanık kalınca da uykun gelir.",
        "explain": "Karanlıkta melatonin adlı gece sinyalinin salımı genellikle artar. Uyanık geçirdiğin süre de ne kadar uykulu olduğunu etkiler.",
        "clinical": "Epifiz bezinden melatonin salgısı hipotalamus ve sempatik bağlantılarla düzenlenir. Sirkadiyen zamanlama ile uyanık kaldıkça artan homeostatik uyku basıncı ayrı süreçlerdir."
      }
    ],
    "question": "İç saatine gün ışığını bildiren organ hangisidir?",
    "options": [
      "Kulak",
      "Mide",
      "Göz"
    ],
    "answer": 2,
    "why": "Retina, çevrenin aydınlığına ilişkin işaretleri hipotalamustaki iç saate iletir.",
    "sources": [
      "https://nigms.nih.gov/education/fact-sheets/Pages/circadian-rhythms",
      "https://openstax.org/books/psychology-2e/pages/4-1-what-is-consciousness",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-7-the-pineal-gland"
    ]
  },
  {
    "id": "stres",
    "unit": "İç organlar",
    "title": "Birden korktuğumda ne olur?",
    "region": "amygdala",
    "steps": [
      {
        "simple": "Kapı birden gürültüyle kapandı. İrkilip kalbinin hızlandığını hissedebilirsin.",
        "explain": "Bir olayın önemli olup olmadığını değerlendiren ağlarda amigdala da çalışır. Hipotalamus ve beyin sapı bedenin hızlı yanıtına katılır.",
        "clinical": "Amigdala, hipokampus ve prefrontal korteks tehdidin anlamı ve bağlamı hakkında bilgi sağlar. Sempatik sinir sisteminin hızlı yanıtı ile daha yavaş hormonal stres yanıtı birbirinden ayrılabilir."
      },
      {
        "simple": "Beyninden yola çıkan bir haber başka bir bezi çağırır. Haber kandan da gidebilir.",
        "explain": "Hipotalamus, hipofizin ön bölümüne mesaj yollar. Hipofizden çıkan başka bir mesaj böbreklerin üstündeki bezlere ulaşır.",
        "clinical": "Hipotalamustan salınan CRH portal damarlarla ön hipofize ulaşır. Hipofizden kana ACTH salınır. ACTH, böbreküstü bezinin kabuğundan kortizol salınmasını artırır."
      },
      {
        "simple": "Rüzgârın kapıyı kapattığını öğrendin. Bedenin yavaş yavaş sakinleşebilir.",
        "explain": "Kandaki kortizol de beyne ve hipofize geri haber verir. Bu geri dönüş, daha fazla hormon üretilmesini sınırlamaya yardım eder.",
        "clinical": "Hipotalamus-hipofiz-adrenal ekseninde kortizolün CRH ve ACTH salımını baskılaması negatif geri bildirimdir. Bu düzenek yanıtın zaman içindeki şiddetini ve süresini etkiler."
      }
    ],
    "question": "ACTH hangi bezin kabuğuna mesaj götürür?",
    "options": [
      "Böbreküstü bezi",
      "Epifiz bezi",
      "Tükürük bezi"
    ],
    "answer": 0,
    "why": "ACTH, ön hipofizden gelir ve böbreküstü bezi kabuğundan kortizol salımını uyarır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/hpa-axis/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/neural-control-of-stress/",
      "https://openstax.org/books/psychology-2e/pages/14-1-what-is-stress"
    ]
  },
  {
    "id": "anilar",
    "unit": "Bellek ve dil",
    "title": "Oyuncağımı nereye koydum?",
    "region": "hippocampus",
    "steps": [
      {
        "simple": "Dün ayıcığını pencerenin yanına koydun. Bugün onu nerede ararsın?",
        "explain": "Bir anıda olay, yer ve zaman birlikte hatırlanabilir. Temporal lobun iç kısmındaki hipokampus bu parçaları birbirine bağlamaya yardım eder.",
        "clinical": "Hipokampus ve komşu medial temporal yapılar yeni epizodik anıların oluşumunda önemlidir. Hipokampus mekânsal ilişkilerin öğrenilmesine de katkıda bulunur. İki taraflı hasar yeni olayları uzun süreli belleğe aktarmayı güçleştirebilir."
      },
      {
        "simple": "Ayıcığını, pencereyi ve odayı düşün. Bunları hatırlarken beyninde birçok yer çalışır.",
        "explain": "Beynin bir anının değişik özelliklerini farklı ağlarda işler. Hipokampus bu ağlar arasında bağlantı kurulmasına ve anının geri çağrılmasına katılır.",
        "clinical": "Bellek pekişmesi sırasında hipokampus ile geniş kortikal ağlar birlikte çalışır. Hipokampal hasarın eski anılara etkisi anının yaşına, ayrıntısına ve hasarın kapsamına göre değişebilir."
      },
      {
        "simple": "Bisiklet sürmeyi öğrenmekle dün nerede sürdüğünü hatırlamak ayrı becerilerdir.",
        "explain": "Bir hareketi alışkanlık hâline getirmekle bir olayı anlatmak farklı bellek yollarına dayanır. Bu yüzden biri zorlaşsa bile diğeri sürebilir.",
        "clinical": "Beceri öğreniminde striatum, beyincik ve motor korteksin iş birliği önemlidir. Ağır anterograd amnezi yaşayan bazı kişiler alıştırma yaptığını hatırlamadan bir beceride ilerleyebilir."
      }
    ],
    "question": "Hipokampus hangi görevde özellikle önemlidir?",
    "options": [
      "Göz bebeğini daraltmak",
      "Dünkü gezinin nerede geçtiğini hatırlamak",
      "Diz refleksini başlatmak"
    ],
    "answer": 1,
    "why": "Yaşadığın olayın yerini ve bağlamını anımsamak epizodik belleğe dayanır.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/internal-brain-anatomy/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/neural-control-of-stress/",
      "https://openstax.org/books/psychology-2e/pages/8-2-parts-of-the-brain-involved-with-memory",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-2-the-mental-status-exam"
    ]
  },
  {
    "id": "nesne-yer",
    "unit": "Bellek ve dil",
    "title": "Bu ne ve nerede?",
    "region": "temporal",
    "steps": [
      {
        "simple": "Bir kedi gördün. Bıyıklarını ve kulaklarını seçtin.",
        "explain": "Beynin arkasındaki görme alanları görüntünün küçük parçalarını işler. Sonra bu bilgi farklı yollar boyunca paylaşılır.",
        "clinical": "Primer görme korteksinden çıkan sinyaller birden çok görsel ilişkilendirme alanına gider. Yönelim, sınır ve hareket gibi özellikler paralel işlenir."
      },
      {
        "simple": "Bunun bir kedi olduğunu anladın. Peki onu başka hayvanlardan nasıl ayırdın?",
        "explain": "Temporal loba giden görme yolu, biçimi tanımana yardım eder. Böylece gözlerinin gördüğü özellikleri bildiğin bir nesneyle eşleştirirsin.",
        "clinical": "Ventral görsel akım oksipitotemporal kortekse uzanır. Bu ağların bazı bölümleri hasarlandığında temel görme korunmasına rağmen nesne tanıma bozulabilir. Bu tablo görsel agnozi olarak adlandırılır."
      },
      {
        "simple": "Kedi şimdi koltuğun üstüne çıktı. Gözlerin onun nereye gittiğini izliyor.",
        "explain": "Parietal loba uzanan yol, nesnenin yerini bulmana ve ona göre hareket etmene yardım eder. İki yol sürekli bilgi paylaşır.",
        "clinical": "Dorsal görsel akım oksipitoparietal bağlantılar üzerinden mekânsal işlemler ve görmenin yönlendirdiği hareketlere katılır. Posterior parietal hasarda kişi gördüğü hedefe doğru uzanmakta zorlanabilir."
      }
    ],
    "question": "Gördüğün nesnenin ne olduğunu tanımada hangi yol öne çıkar?",
    "options": [
      "İşitme yolu",
      "Arka sütun",
      "Temporal loba giden ventral yol"
    ],
    "answer": 2,
    "why": "Ventral yol nesne kimliğine, dorsal yol konuma ve görmeyle yönlenen harekete katkı verir.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/",
      "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function"
    ]
  },
  {
    "id": "dil",
    "unit": "Bellek ve dil",
    "title": "Bir sözü nasıl anlayıp söylerim?",
    "region": "frontal",
    "steps": [
      {
        "simple": "Birisi “top” dedi. Sesi duydun ve aklına oyuncağın geldi.",
        "explain": "Bir sözcüğün sesini duymakla anlamını bulmak ayrı işlemlerdir. İşitme alanları ile temporal lobdaki dil ağları birlikte çalışır.",
        "clinical": "Konuşma sesleri iki taraflı işitme ağlarında işlenir. Sözcük anlamına erişim temporal ve çevre kortikal ağların katkısını gerektirir. Çoğu kişide dil ağı sol ağırlıklıdır."
      },
      {
        "simple": "Sen de “top” demek istedin. Sırayla hangi sesleri söyleyeceğini hazırladın.",
        "explain": "Alnına yakın dil alanları, sözcükleri seçip sıraya koymaya ve konuşmayı planlamaya yardım eder. Sinir yolları bunları ses ve anlam alanlarıyla bağlar.",
        "clinical": "Sol alt frontal girustaki Broca bölgesi konuşma ve dil işlevlerine katılır. Frontal ve arka temporal alanlar arkuat fasikül dâhil beyaz madde yollarıyla bağlantı kurar. Dil tek bir merkeze sığmaz."
      },
      {
        "simple": "Anladığın bir sözü söylemek bazen zor olabilir. İletişim için resim de kullanabilirsin.",
        "explain": "Beyin hasarı nedeniyle dili anlama veya kullanma güçlüğüne afazi denir. Kişinin düşüncelerini anlatabilmesi için ona zaman vermek önemlidir.",
        "clinical": "Afazide adlandırma, anlama, tekrar, okuma ve yazma farklı ölçülerde etkilenebilir. Dizartride ise başlıca sorun konuşma kaslarının motor kontrolüdür. İki tablo birlikte de görülebilir."
      }
    ],
    "question": "Dili anlamanın veya kullanmanın sonradan bozulmasına ne denir?",
    "options": [
      "Afazi",
      "Ataksi",
      "Dismetri"
    ],
    "answer": 0,
    "why": "Afazi dil işlevlerini etkiler. Kas hareketlerinin bozulması konuşmayı farklı bir yoldan zorlaştırabilir.",
    "sources": [
      "https://www.nidcd.nih.gov/health/aphasia",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-2-the-mental-status-exam",
      "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function"
    ]
  },
  {
    "id": "dikkat",
    "unit": "Bellek ve dil",
    "title": "Resmin iki yanını da fark etmek",
    "region": "parietal",
    "steps": [
      {
        "simple": "Bir resimde solda güneş, sağda ağaç var. İkisini de bulabilir misin?",
        "explain": "Gözlerinin bir şeyi görmesi, ona dikkatini mutlaka vereceğin anlamına gelmez. Beyinde mekânın farklı yerlerine dikkat yönelten ağlar bulunur.",
        "clinical": "Posterior parietal ve frontal bölgeler uzamsal dikkati birlikte düzenler. Özellikle sağ yarımküredeki dikkat ağlarının hasarı sol uzayı fark etmeyi zorlaştırabilir."
      },
      {
        "simple": "Birisi resmin yalnız sağ yarısını çizebilir. Solda da bir şey olduğu gözünden kaçabilir.",
        "explain": "Beyindeki bazı hasarlardan sonra kişi önündeki alanın bir tarafına yeterince dikkat veremeyebilir. Buna uzamsal ihmal denir.",
        "clinical": "Sağ parietal ve ilişkili ağların lezyonlarında sol taraftaki nesne veya beden bölümleri ihmal edilebilir. İhmalin derecesi göreve ve verilen ipuçlarına göre değişebilir."
      },
      {
        "simple": "Neyi gördüğümüz ve neye dikkat ettiğimiz için farklı ipuçlarına bakarız.",
        "explain": "Bir doktor kişiden bir resmi kopyalamasını isteyebilir. Görme alanını da ayrıca değerlendirir.",
        "clinical": "İhmal ile homonim görme alanı kaybı ayrı mekanizmalara dayanır ve bir arada bulunabilir. Çizgi ortalama, hedef işaretleme ve görme alanı muayenesi farklı yönlerden bilgi sağlar."
      }
    ],
    "question": "Sağ dikkat ağı etkilenirse hangi taraf daha sık gözden kaçar?",
    "options": [
      "Yalnız yukarısı",
      "Sol taraf",
      "Yalnız sağ taraf"
    ],
    "answer": 1,
    "why": "Sağ yarımküre dikkat ağlarındaki hasar sol uzayın ihmal edilmesine yol açabilir.",
    "sources": [
      "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-2-the-mental-status-exam",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing"
    ]
  },
  {
    "id": "dur-dusun",
    "unit": "Bellek ve dil",
    "title": "Kural değişince ne yaparım?",
    "region": "cingulate",
    "steps": [
      {
        "simple": "Oyunda “dur” duyunca duruyorsun. Şimdi kural değişti, “dur” duyunca alkışlayacaksın.",
        "explain": "Alıştığın hareketi bırakıp yenisini seçmek dikkat ister. Beyninin iç yüzünde, iki yarıyı bağlayan köprünün üstünde kuşak gibi uzanan bir kıvrım vardır.",
        "clinical": "Singulat girus, korpus kallozumun üzerinde uzanır. Ön ve orta kısımlarının başka frontal alanlarla bağlantıları, davranışın değişen koşullara uyarlanmasına katılır."
      },
      {
        "simple": "Bir an durmakla alkışlamak arasında kaldın. Yeni kuralı hatırladın.",
        "explain": "Birbiriyle yarışan iki cevap olduğunda beynin dikkatini yeniden ayarlamaya çalışır. Singulat kabuğun bazı bölümleri bu sırada daha etkin olabilir.",
        "clinical": "Ön orta singulat korteks, bilişsel kontrol gerektiren görevlerde etkinleşen bölgelerden biridir. Aynı bölgede ağrı ve olumsuz duyguyla ilişkili etkinlik de görülebilir. Bir görüntüleme sinyalinden tek başına hangi düşüncenin yaşandığı çıkarılamaz."
      },
      {
        "simple": "Bu kez doğru zamanda alkışladın. Tekrar oynarken yeni kuralı kullanabilirsin.",
        "explain": "Ne olduğunu fark etmek, kuralı akılda tutmak ve ellerini hareket ettirmek farklı ağların birlikte çalışmasını gerektirir.",
        "clinical": "Davranışın ayarlanmasında singulat ve prefrontal alanlar motor hazırlık ağlarıyla birlikte çalışır. Tek bir oyun denemesi belirli bir beyin bölgesinin gücünü veya gelişme oranını ölçmez."
      }
    ],
    "question": "Kuralı değiştirmek zor olduğunda hangi açıklama daha uygundur?",
    "options": [
      "Bir tek hücre karar verir",
      "Yalnız göz çalışır",
      "Birkaç beyin ağı birlikte çalışır"
    ],
    "answer": 2,
    "why": "Singulat ve frontal ağlar seçimi, hareket ağları ise eylemin hazırlanıp uygulanmasını destekler.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/internal-brain-anatomy/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC3044650/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/"
    ]
  },
  {
    "id": "beklenti",
    "unit": "Bellek ve dil",
    "title": "Beklenmedik sonuçtan öğrenmek",
    "region": "striatum",
    "steps": [
      {
        "simple": "Bir kutudan sürpriz bir çıkartma çıktı. Bir dahaki sefere ne bekleyeceksin?",
        "explain": "Beynin, yaptığın şey ile ardından gelen sonucu ilişkilendirebilir. Beklenmedik sonuçlar tahminini değiştirmen için ipucu sağlar.",
        "clinical": "Orta beyindeki ventral tegmental alandan ventral striatumun bir parçası olan nucleus accumbens’e dopaminerjik lifler uzanır. Prefrontal kortekse giden ayrı bir yol da bu ağla ilişkilidir."
      },
      {
        "simple": "Her seferinde aynı çıkartma gelince artık pek şaşırmazsın.",
        "explain": "Bazı dopamin hücrelerinin yanıtı öğrenmeyle değişebilir. Zamanla ödülün kendisinden çok, geleceğini haber veren işarete yanıt verebilirler.",
        "clinical": "Ödül tahmin hatası, alınan sonuç ile beklenen değer arasındaki farkı ifade eder. Bazı dopamin nöronları beklenenden iyi sonuçlarda kısa süreli etkinlik artışı, beklenen sonuç gelmediğinde azalma gösterebilir."
      },
      {
        "simple": "Bir şeyi istemekle ondan keyif almak her zaman aynı değildir.",
        "explain": "Dopamin haberini yalnızca ne kadar mutlu olduğumuzla açıklayamayız. Öğrenme, istek ve hareket için farklı devrelerde görev alır.",
        "clinical": "Mezolimbik ve nigrostriatal dopamin yolları farklı hedeflere uzanır. Davranıştan tek başına bölgesel dopamin düzeyi ölçülemez. Deneylerde görülen yanıtlar her nöron ve her görev için aynı değildir."
      }
    ],
    "question": "Tahmin hatası neyi karşılaştırır?",
    "options": [
      "Beklenen ve gerçekleşen sonucu",
      "Sağ ve sol kulağı",
      "İki kasın boyunu"
    ],
    "answer": 0,
    "why": "Beklemediğin bir sonuç, gelecekteki tahminlerini güncellemek için bilgi sağlayabilir.",
    "sources": [
      "https://openbooks.lib.msu.edu/neuroscience/chapter/motivation-and-reward/",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/basal-ganglia/"
    ]
  },
  {
    "id": "zarlar",
    "unit": "Damarlar ve kesitler",
    "title": "Beynin koruyucu örtüleri",
    "region": "parietal",
    "steps": [
      {
        "simple": "Başının üstündeki sert kemik bir kask gibi beynini korur. Altında üç örtü var.",
        "explain": "Kafatasından beyne doğru sert zar, örümceksi zar ve ince zar sıralanır. Bunlar omuriliği de sarar.",
        "clinical": "Dura mater kafatasında periostal ve meningeal tabakalardan oluşur. Meningeal uzantılardan falx cerebri yarımkürelerin arasına, tentorium cerebelli ise büyük beyinle beyincik arasına girer."
      },
      {
        "simple": "Ortadaki örtünün altında bir sıvı var. Beynin bu sıvıyla çevrilidir.",
        "explain": "Örümceksi zar ile ince zar arasındaki sıvı, beyin ve omuriliğin korunmasına yardım eder. Bu sıvıya beyin-omurilik sıvısı veya kısaca BOS denir.",
        "clinical": "Subaraknoid aralıkta BOS, damarlar ve araknoid trabeküller bulunur. Subdural aralık ise normalde böyle açık bir BOS haznesi oluşturmaz. Subaraknoid kanama, kanın BOS içeren aralığa geçmesidir."
      },
      {
        "simple": "En içteki ince örtü beynin tepelerini ve çukurlarını izler.",
        "explain": "İnce zar beyin yüzeyine yapışıktır. Üstündeki örümceksi zar, derin olukların üzerinden köprü gibi geçer.",
        "clinical": "Pia mater sulkusların içine uzanır. Araknoidin yüzeyden uzaklaştığı geniş subaraknoid bölgelere sisterna denir. Bu boşluklar birbirleriyle bağlantılıdır."
      }
    ],
    "question": "BOS hangi iki zar arasındaki boşlukta dolaşır?",
    "options": [
      "Kemik ile sert zar",
      "Örümceksi zar ile ince zar",
      "Sert zar ile örümceksi zar"
    ],
    "answer": 1,
    "why": "BOS’un beyin yüzeyinde dolaştığı boşluk, araknoid ve pia arasındaki subaraknoid aralıktır.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-3-circulation-and-the-central-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system"
    ]
  },
  {
    "id": "bos-dolasimi",
    "unit": "Damarlar ve kesitler",
    "title": "Beyin sıvısının yolculuğu",
    "region": "thalamus",
    "steps": [
      {
        "simple": "Beyninin içinde sıvı dolu küçük odalar var. Sağda ve solda birer oda bul.",
        "explain": "Beynin içindeki boşluklara karıncık denir. İçlerindeki damardan zengin özel dokular, beyin-omurilik sıvısının çoğunu üretir.",
        "clinical": "Ventriküllerdeki koroid pleksus epiteli BOS salgılar. Her lateral ventrikül kendi Monro deliğinden, iki talamusun arasındaki üçüncü ventriküle açılır."
      },
      {
        "simple": "Ortadaki odadan dar bir tünel geçiyor. Tünelin sonunda bir oda daha var.",
        "explain": "Üçüncü karıncıktan çıkan sıvı orta beyin içindeki kanaldan geçip dördüncü karıncığa gider. Bu boşluk beyincik ile beyin sapı arasındadır.",
        "clinical": "Serebral akuadukt, üçüncü ve dördüncü ventrikülü bağlar. Bu kanal tıkanırsa üstündeki lateral ve üçüncü ventriküller genişleyebilir. Akımın engellenmesi obstrüktif hidrosefaliye yol açabilir."
      },
      {
        "simple": "Sıvı son odadan çıkıp beynin ve omuriliğin çevresine yayılır.",
        "explain": "Sıvı dolaşıma çeşitli yollarla geri katılır. Üretim ve geri dönüş birlikte sürdüğünden sıvı yenilenir.",
        "clinical": "Dördüncü ventrikülün orta Magendie ve yan Luschka açıklıkları subaraknoid aralığa açılır. Araknoid granülasyonlardan dural venöz sinüslere geçiş, BOS geri dönüşünün klasik yollarından biridir."
      }
    ],
    "question": "Üçüncü karıncık ile dördüncüyü hangi yapı bağlar?",
    "options": [
      "Serebral akuadukt",
      "Optik kiazma",
      "Korpus kallozum"
    ],
    "answer": 0,
    "why": "Akuadukt orta beynin içinden geçer. Monro delikleri ise yan karıncıkları üçüncü karıncığa bağlar.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-3-circulation-and-the-central-nervous-system",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-1-the-embryologic-perspective",
      "https://www.nhs.uk/conditions/hydrocephalus/causes/"
    ]
  },
  {
    "id": "kan-dolasimi",
    "unit": "Damarlar ve kesitler",
    "title": "Beyne kan nereden gelir?",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Kalbin kanı boynundaki damarlardan yukarı yollar. Kan beynine oksijen taşır.",
        "explain": "Beyne kan taşıyan iki ana yol vardır. Öndeki dolaşımı iç şah damarları, arkadakini boyun omurlarının yanından geçen damarlar besler.",
        "clinical": "İnternal karotis arterleri ön dolaşımın ana kaynağıdır. İki vertebral arter foramen magnumdan girer, ponsun önünde ilerleyen baziler arteri oluşturur. Baziler arter uçta iki posterior serebral artere ayrılır."
      },
      {
        "simple": "Beyninin altına bir halka çizdiğini düşün. Bazı damarlar burada birbirine bağlanır.",
        "explain": "Willis halkası ön, arka, sağ ve sol dolaşım arasında bağlantılar kurar. Bu bağlantıların genişliği kişiden kişiye değişebilir.",
        "clinical": "Anterior komünikan arter iki anterior serebral arteri bağlar. Posterior komünikan arterler internal karotislerle posterior serebral arterler arasında köprü kurar. Halkanın bulunması, tıkanma durumunda yeterli kan akışını garanti etmez."
      },
      {
        "simple": "Kan işini bitirince başka damarlarla boynuna ve kalbine geri döner.",
        "explain": "Toplardamarlar kanı sert zar içindeki geniş kanallara boşaltır. Bu kanallar çıkışta boyundaki toplardamarlara bağlanır.",
        "clinical": "Yüzeyel kortikal venlerin bir bölümü üst sagittal sinüse dökülür. Sinüs birleşiminden transvers ve sigmoid sinüslere uzanan kan, internal juguler ven yoluyla kafatasını terk eder."
      }
    ],
    "question": "Beyin sapının önündeki baziler arter nasıl oluşur?",
    "options": [
      "İki toplardamar birleşir",
      "İki göz siniri birleşir",
      "İki vertebral arter birleşir"
    ],
    "answer": 2,
    "why": "Boyundan gelen iki vertebral arter birleşerek baziler arteri oluşturur.",
    "sources": [
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-3-circulation-and-the-central-nervous-system",
      "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/overview-of-stroke"
    ]
  },
  {
    "id": "damar-haritasi",
    "unit": "Damarlar ve kesitler",
    "title": "Hangi damar hangi bölgeyi besler?",
    "region": "parietal",
    "steps": [
      {
        "simple": "Beyninin iç yüzünde bacağının haritasını bul. Oraya bir damar dalı geliyor.",
        "explain": "Ön beyin atardamarı, frontal ve parietal lobların iç yüzünün önemli bir bölümünü besler. Bacak alanı da buradadır.",
        "clinical": "Anterior serebral arter, kısaca ACA, parasantral lobülü besler. Bir taraftaki ACA infarktında karşı bacakta kola kıyasla daha belirgin güç ve duyu kaybı görülebilir."
      },
      {
        "simple": "Şimdi dış yana geç. Elin ve yüzün için ayrılan yerleri düşün.",
        "explain": "Orta beyin atardamarı, yarımkürenin dış yan yüzünün büyük bölümünü besler. Bu alanda el, yüz ve dil işlevleriyle ilişkili bölgeler vardır.",
        "clinical": "Orta serebral arterin, kısaca MCA’nın, geniş kortikal infarktı karşı yüz ve kolda baskın güçsüzlük yapabilir. Dilin baskın olduğu tarafta afazi, diğer tarafta uzamsal ihmal eşlik edebilir. Derin dallar iç kapsüle de ulaşır."
      },
      {
        "simple": "Beynin arkasına gel. Gözden gelen haberin ulaştığı yeri hatırla.",
        "explain": "Arka beyin atardamarı görme kabuğunun kanını sağlar. Aniden görme, konuşma veya hareket sorunu yaşayan biri için hemen bir yetişkinden acil yardım iste.",
        "clinical": "Posterior serebral arter, kısaca PCA, oksipital korteksi ve temporal lobun iç kısmını besler. Tek taraflı oksipital infarkt karşı görme alanında homonim kayıp yapabilir. Ani nörolojik belirti acildir ve Türkiye’de 112 aranmalıdır."
      }
    ],
    "question": "Oksipital görme kabuğunun ana kan kaynağı hangisidir?",
    "options": [
      "ACA",
      "PCA",
      "MCA"
    ],
    "answer": 1,
    "why": "Görme kabuğu arka dolaşımda, posterior serebral arterin beslediği alandadır.",
    "sources": [
      "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/overview-of-stroke",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses"
    ]
  },
  {
    "id": "kesitler",
    "unit": "Damarlar ve kesitler",
    "title": "BT ve MR görüntülerini ayırt et",
    "region": "thalamus",
    "steps": [
      {
        "simple": "Bir ekmeği dilim dilim görüyormuş gibi düşün. Doktorlar başının içini de resimlerle inceler.",
        "explain": "Bilgisayarlı tomografi, kısaca BT, farklı açılardan X ışınları kullanır. Bilgisayar bu bilgileri kesit görüntülerine çevirir.",
        "clinical": "Kontrastsız baş BT’si kemik ve akut kafa içi kanamanın değerlendirilmesinde hızlıdır. Yeni başlayan bir iskemik inmeye ait değişiklikler erken dönemde fark edilmeyebilir. Normal görünen ilk BT tek başına iskemiyi dışlamaz."
      },
      {
        "simple": "Başka bir makine güçlü bir mıknatıs kullanır. Resimdeki açık ve koyu yerler değişebilir.",
        "explain": "Manyetik rezonans görüntüleme, kısaca MR, manyetik alanla ve radyo dalgalarıyla çalışır. Aynı yer farklı ayarlarda farklı görünebilir.",
        "clinical": "MR’da doku sinyali kullanılan sekansa bağlıdır. Difüzyon ağırlıklı görüntüler su hareketine duyarlıdır ve erken iskemik hasarın saptanmasına yardım edebilir. Farklı görüntüler klinik bilgilerle birlikte yorumlanır."
      },
      {
        "simple": "Önce resmin yönünü bul. Sonra beynin ortasındaki sıvı odalarına bak.",
        "explain": "Sağ ve sol işaretleri görüntünün kime göre düzenlendiğini gösterir. Ortadaki yapıları bulduktan sonra iki yanı karşılaştırabilirsin.",
        "clinical": "Aksiyel görüntüler sıklıkla ayak ucundan başa bakılıyormuş gibi sunulur. Görüntüleyicinin yön etiketleri kontrol edilir. Üçüncü ventrikülün iki yanındaki talamuslar derin yapıların yerini bulmak için kullanılabilir."
      }
    ],
    "question": "X ışınlarıyla kesit oluşturan yöntem hangisidir?",
    "options": [
      "BT",
      "MR",
      "İşitme testi"
    ],
    "answer": 0,
    "why": "BT X ışınlarını kullanır. MR güçlü bir manyetik alan ve radyo dalgalarıyla görüntü üretir.",
    "sources": [
      "https://www.radiologyinfo.org/en/info/headct",
      "https://www.radiologyinfo.org/en/info/mri-brain",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/anatomical-terminology/",
      "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/overview-of-stroke"
    ]
  },
  {
    "id": "yer-bul",
    "unit": "Damarlar ve kesitler",
    "title": "İpuçlarını birleştirerek yer bul",
    "region": "brainstem",
    "steps": [
      {
        "simple": "Bir çizimde yüzün bir yanını ve bedenin öteki yanını boya. Yollar nerede buluşuyor?",
        "explain": "Yüzden gelen haberler önce beyin sapına, gövdeden gelenler önce omuriliğe girer. Bu iki yolun karşıya geçme yerleri farklıdır.",
        "clinical": "Yüzün ağrı ve sıcaklık bilgisi aynı taraftaki spinal trigeminal çekirdeğe ulaşır. Gövdeden gelen anterolateral yol ise omurilikte çaprazını çoktan tamamlamıştır. Bu iki sistem medullanın lateralinde yakın seyreder."
      },
      {
        "simple": "Sol yanağın ve sağ kolun sıcaklık yollarını izle. İkisi de bir süre solda ilerler.",
        "explain": "Örnek bir olayda sol yüzde ve sağ gövdede sıcaklığı ayırt etme azalmış olsun. Bu iki yolu birlikte etkileyebilecek bir yer, beyin sapının sol yanıdır.",
        "clinical": "Sol lateral medullada spinal trigeminal traktus ile spinotalamik yolun birlikte etkilenmesi çapraz ağrı ve ısı kaybını açıklayabilir. Bu örüntü tek başına kesin tanı koydurmaz."
      },
      {
        "simple": "Aynı yerde yutmaya ve dengeye yardım eden yollar da var. Bir işaret daha buldun.",
        "explain": "Yutma ve denge de etkileniyorsa birbirine komşu yolları incelemek mantıklıdır. Bu bir ders örneğidir. Ani belirtilerde hemen acil yardım gerekir.",
        "clinical": "Nucleus ambiguus tutulumu yutma güçlüğü ve ses kısıklığı, alt beyincik sapı tutulumu aynı tarafta koordinasyon bozukluğu yapabilir. Bu birliktelik lateral medüller sendromu düşündürür. Olası nedenin belirlenmesi muayene ve görüntüleme gerektirir."
      }
    ],
    "question": "Sol yüz ile sağ gövdede sıcaklık kaybını birlikte açıklayabilecek yer neresidir?",
    "options": [
      "Sağ retina",
      "Sol işitme kabuğu",
      "Medullanın sol yanı"
    ],
    "answer": 2,
    "why": "Gövdeden gelen yol daha önce çapraz yaptı. Sol yüzün ilgili yolu ise medullada henüz kendi tarafında ilerler.",
    "sources": [
      "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/overview-of-stroke",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing",
      "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves",
      "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/"
    ]
  }
];
