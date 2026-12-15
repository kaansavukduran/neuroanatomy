// Üç adım, örnekte birlikte çalışan ağların görevlerini gösterir.
// Bunlar doğrudan sinapslar ya da bütün sinyallerin zorunlu sırası değildir.
export const depths = {
  "frontal": {
    "cue": "Masada iki kalem var. Mavi kalemi alacaktın ama şimdi kırmızı lazım.",
    "flow": [
      [
        "Hedef değişir",
        "Gözlerin iki kalemin yerini bildirir. Alnının arkasındaki ön bölgeler yeni hedefi aklında tutmana yardım eder."
      ],
      [
        "Plan hazırlanır",
        "Hareketi hazırlayan alanlar, kırmızı kalemin yerine göre kolunu hangi yöne uzatacağını belirlemeye katılır."
      ],
      [
        "El uzanır",
        "Hareket kabuğundan çıkan haberler omurilik üzerinden kol ve el kaslarına ulaşır."
      ]
    ],
    "ask": "Kalemler yerinde dururken hangisini yeniden hazırlaman gerekir?",
    "options": [
      "Kalemlerin masadaki yerini",
      "Elimi uzatma planını"
    ],
    "answer": 1,
    "why": "Hedef değişince elinin izleyeceği yol da değişir. Frontal lobda planlama ve hareketi başlatma işini farklı alanlar paylaşır.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/"
  },
  "parietal": {
    "cue": "Cebinde aynı büyüklükte bir düğme ile yuvarlak bir taş var. Bakmadan düğmeyi ara.",
    "flow": [
      [
        "Parmak ucu",
        "Düğmenin kenarı ve düz yüzeyi parmağına farklı yerlerden baskı yapar."
      ],
      [
        "Dokunma haritası",
        "Parietal lobdaki duyu alanı, hangi parmağının neresine basınç geldiğini ayırt etmeye katılır."
      ],
      [
        "Parçalar birleşir",
        "Parmağını gezdirince kenarları ve iki küçük deliği birlikte fark edersin. Bunlar düğmeyi tanımana yardım eder."
      ]
    ],
    "ask": "İkisi de yuvarlaksa hangisi daha iyi ipucu verir?",
    "options": [
      "Ortadaki iki delik",
      "Yuvarlak dış kenar"
    ],
    "answer": 0,
    "why": "Tek bir dokunuş küçük bir alanı bildirir. Duyu ağları art arda gelen dokunuşları birleştirince biçimi daha iyi anlarsın.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/"
  },
  "temporal": {
    "cue": "Bir arkadaşın aynı melodiyi önce yavaş, sonra hızlı çalıyor.",
    "flow": [
      [
        "Kulak",
        "İç kulağındaki hücreler farklı notaların titreşimlerine yanıt verir."
      ],
      [
        "Ses örüntüsü",
        "Şakak lobunun üstündeki işitme alanlarında farklı seslerin inceliği ve kalınlığı belirli bir düzende temsil edilir."
      ],
      [
        "Bildiğin ezgi",
        "İşitme ve bellek ağların, seslerin sırasını daha önce duyduğun ezgiyle karşılaştırır."
      ]
    ],
    "ask": "Daha hızlı çalınca ezgiyi tanımana ne yardım eder?",
    "options": [
      "Notaların aynı sırada gelmesi",
      "İki notanın arasındaki sürenin aynı kalması"
    ],
    "answer": 0,
    "why": "Hız değişse de ince ve kalın seslerin sırası korunabilir. Ezgiyi tanırken işitme alanları başka bölgelerle birlikte çalışır.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/"
  },
  "occipital": {
    "cue": "Bir çubuğun gölgesi duvarda dik duruyor. Çubuğu yana yatırdığını düşün.",
    "flow": [
      [
        "Göz",
        "Işık ve gölge arasındaki sınır gözünün arkasındaki retinadaki hücreleri farklı biçimlerde uyarır."
      ],
      [
        "Yön seçimi",
        "Talamus üzerinden gelen haber oksipital loba ulaşır. Bazı görme hücreleri dik, bazıları yatay kenarlara daha güçlü yanıt verir."
      ],
      [
        "Yeni şekil",
        "Gölge dönünce en güçlü yanıtı veren hücrelerin dağılımı değişir. Böylece çizginin yeni yönünü fark edersin."
      ]
    ],
    "ask": "Gölgenin boyu aynı kalsa bile hangi özellik değişti?",
    "options": [
      "Çubuğun uzunluğu",
      "Kenarın yönü"
    ],
    "answer": 1,
    "why": "İlk görme alanındaki hücrelerin bir bölümü belirli bir yöndeki kenarlara duyarlıdır. Bu, bir şekli çözmenin ilk adımlarındandır.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/"
  },
  "cerebellum": {
    "cue": "Bir kâğıt topu kutuya attın. Top kutunun hemen önüne düştü.",
    "flow": [
      [
        "Beklenti",
        "Kolunu hareket ettiren planla ilgili bilgi beyinciğe de ulaşır. Beyincik hareketin sonucunu kestirmeye katılır."
      ],
      [
        "Geri bildirim",
        "Gözlerin topun nereye düştüğünü, kaslarındaki duyucular kolunun nasıl hareket ettiğini bildirir."
      ],
      [
        "Sonraki atış",
        "Beklediğinle olan arasındaki fark, yeni atışta kolunun hızını ve bırakma anını ayarlamana yardım eder."
      ]
    ],
    "ask": "Top elinden çıktıktan sonra bu denemeden nasıl yararlanırsın?",
    "options": [
      "Havadaki topu kol kasınla hızlandırarak",
      "Sonraki atışı ayarlayarak"
    ],
    "answer": 1,
    "why": "Beyincik hareket sırasında düzeltmelere de katılır. Top artık elinde olmadığından bu örnekte farkı bir sonraki atışta kullanabilirsin.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/cerebellum/"
  },
  "brainstem": {
    "cue": "Bir kedinin resmine bakarken başını hafifçe sağa çevirdiğini düşün. Resim hâlâ karşında.",
    "flow": [
      [
        "İç kulak",
        "İç kulaktaki sıvı dolu kanallar başının dönmeye başladığını algılar."
      ],
      [
        "Beyin sapı",
        "Denge siniri bu bilgiyi beyin sapındaki denge çekirdeklerine taşır. Buradaki ağlar göz hareketlerini yöneten çekirdeklerle çalışır."
      ],
      [
        "Bakış sabitlenir",
        "Gözlerin başına göre sola döner. Böylece resim retinanın üzerinde daha az kayar."
      ]
    ],
    "ask": "Baş sağa dönerken bakışını resimde tutmak için gözlerin hangi yöne dönmeli?",
    "options": [
      "Sola",
      "Sağa"
    ],
    "answer": 0,
    "why": "Bu hızlı ayara vestibülo-oküler refleks denir. Başının hareketine ters yönde bir göz hareketi üretir.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/vestibular-system/"
  },
  "insula": {
    "cue": "Gözlerini kapadığında bile bir limonun ekşi tadını fark edebilirsin. Bu bilgi nasıl geliyor?",
    "flow": [
      [
        "Dil",
        "Ekşi sıvı, dilindeki tat tomurcuklarında bulunan duyarlı hücrelerin etkinliğini değiştirir."
      ],
      [
        "İki durak",
        "Tat sinirleri haberi önce beyin sapına iletir. Haberin bir bölümü buradan talamusa ulaşır."
      ],
      [
        "Tat alanı",
        "İnsula ve çevresindeki tat alanları bu örüntüyü işler. Koku da katılınca limonu tanıman kolaylaşır."
      ]
    ],
    "ask": "Bu yol limonun hangi özelliğini doğrudan bildirir?",
    "options": [
      "Sarı rengini",
      "Ekşiliğini"
    ],
    "answer": 1,
    "why": "Ekşiliği tat hücreleri algılar. Sarı renk için gözden başlayan görme yoluna ihtiyaç duyarsın.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/taste/"
  },
  "cingulate": {
    "cue": "Oyunda bir el çırpma sesi duyunca elini kaldırıyorsun. Yeni kuralda ise elini dizinde tutacaksın.",
    "flow": [
      [
        "Eski yanıt",
        "Tanıdık sesi duyunca elini kaldırmaya hazırlanırsın."
      ],
      [
        "İki seçenek",
        "Yeni kural öteki hareketi gerektirir. Singulat korteksin ön ve orta kesimlerini içeren ağlar, iki yanıt yarıştığında devreye girebilir."
      ],
      [
        "Dikkat ayarı",
        "Ön beyin ağların yeni kuralı etkin tutmana yardım eder. Bir sonraki seste yanıtını değiştirebilirsin."
      ]
    ],
    "ask": "Sesi doğru duyduğun hâlde neden elini kaldırmaya yeltenebilirsin?",
    "options": [
      "Yeni kural sesi daha tiz yapar",
      "Eski yanıt hâlâ hazır olabilir"
    ],
    "answer": 1,
    "why": "Aynı sese iki farklı yanıt hazırladın. Singulat korteks dikkatin ve davranışın ayarlanmasına katılan ağın parçalarından biridir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3044650/"
  },
  "thalamus": {
    "cue": "Bir bisikletin hem ışığını görüyorsun hem zilini duyuyorsun. Zilin sesini izleyelim.",
    "flow": [
      [
        "Kulaktan yukarı",
        "Kulaktan gelen haber beyin sapındaki duraklardan geçerek orta beyindeki alt tepeciğe ulaşır."
      ],
      [
        "Talamusta seçim",
        "Alt tepecikten gelen ses bilgisi, talamusta medial genikulat çekirdek denen küçük bir hücre grubuna ulaşır."
      ],
      [
        "İşitme alanı",
        "Bu çekirdek bilgiyi şakak lobunun üstündeki birincil işitme alanına iletir."
      ]
    ],
    "ask": "Zil sesi talamusta hangi duraktan geçer?",
    "options": [
      "Görme durağı olan lateral genikulat çekirdekten",
      "Medial genikulat çekirdekten"
    ],
    "answer": 1,
    "why": "İsimleri benzese de iki durağın görevleri ayrıdır. Medial çekirdek ses, lateral çekirdek görme bilgisini iletir.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/"
  },
  "hippocampus": {
    "cue": "Dün parkta Ece ile, bugün evde Ada ile aynı yapbozu yaptın.",
    "flow": [
      [
        "Ayrıntılar",
        "Gördüğün yüzler ve bulunduğun yer hakkında farklı beyin alanlarında bilgi oluşur."
      ],
      [
        "Bir olay",
        "Hipokampus bu bilgileri ilişkilendirmeye katılır. Böylece kiminle, nerede, ne yaptığını tek bir olay olarak öğrenebilirsin."
      ],
      [
        "Hatırlama",
        "Biri sana parkı sorunca o yere bağlı diğer ayrıntılar da aklına gelebilir."
      ]
    ],
    "ask": "İki olayı birbirinden ayırmana hangi anı yardım eder?",
    "options": [
      "Yapboz parçalardan oluşur",
      "Parkta Ece ile oynamıştım"
    ],
    "answer": 1,
    "why": "Kişi ve yer birlikte belirli bir anıya işaret ediyor. Yapbozla ilgili genel bilgi ise iki gün için de geçerli.",
    "source": "https://openstax.org/books/psychology-2e/pages/8-2-parts-of-the-brain-involved-with-memory"
  },
  "amygdala": {
    "cue": "Yan odadan ani bir pat sesi geliyor. Sonra bir balonun patladığını görüyorsun.",
    "flow": [
      [
        "Ses fark edilir",
        "İşitme yolları sesin özelliklerini taşır. Amigdala bu olayın senin için önemini değerlendiren ağlara katılır."
      ],
      [
        "Beden hazırlanır",
        "Hipotalamus ve beyin sapı üzerinden çalışan ağlar kalbinin daha hızlı atmasına katkıda bulunabilir."
      ],
      [
        "Yeni bilgi",
        "Balonu ve güvende olduğunu fark edince çevreyle ilgili bilgi değerlendirmeni değiştirebilir."
      ]
    ],
    "ask": "Sesin kaynağını görünce hangi bilgi eklendi?",
    "options": [
      "Az önceki sesin şiddeti",
      "Sesin ne anlama geldiği"
    ],
    "answer": 1,
    "why": "Patlama çoktan oldu. Değişen, olayın anlamı. Amigdala, bellek ve ön beyin ağları bu değerlendirmede birlikte çalışır.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/neural-control-of-stress/"
  },
  "striatum": {
    "cue": "İki oyuncak arasında kaldın. Arabayı bırakıp treni hareket ettirmeyi seçtin.",
    "flow": [
      [
        "Seçenekler",
        "Hareket planlarıyla ilgili bilgi beyin kabuğundan bazal çekirdeklerin giriş bölgelerinden biri olan striatuma gelir."
      ],
      [
        "Devre ayarı",
        "Bazal çekirdeklerin çıkışları talamustaki bazı hücrelerin etkinliğini baskılar. Bu baskı seçilen hareket için azalabilir."
      ],
      [
        "Hareket başlar",
        "Talamus ve hareket kabuğu arasındaki iletişim değişir. Hareket kabuğundan inen yollar el kaslarının çalışmasına katılır."
      ]
    ],
    "ask": "Bu örnekte seçilen hareket nasıl kolaylaşabilir?",
    "options": [
      "Striatumun el kasını doğrudan kasmasıyla",
      "Talamus üzerindeki baskının azalmasıyla"
    ],
    "answer": 1,
    "why": "Bazal çekirdekler hareket seçimini etkileyen devreler kurar. Eldeki kaslara son komutu omurilikteki hareket hücreleri iletir.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/basal-ganglia/"
  },
  "callosum": {
    "cue": "Bir elin kâğıdı tutarken öteki elin resim çiziyor.",
    "flow": [
      [
        "İki el",
        "Sağ elin ince hareketlerinde sol, sol elinkilerde sağ beyin yarısının önemli payı vardır."
      ],
      [
        "Orta hat",
        "Korpus kallozum, iki yarımkürenin kabuk alanları arasında uzanan çok sayıda sinir lifini bir araya getirir."
      ],
      [
        "Ortak iş",
        "İki taraf arasında bilgi alışverişi, bir elin kâğıdı kaydırırken öteki elin kalemi ayarlamasına yardım eder."
      ]
    ],
    "ask": "Korpus kallozumdaki lifler hangi iki yeri birbirine bağlar?",
    "options": [
      "Bir elin iki parmağını",
      "İki beyin yarımküresini"
    ],
    "answer": 1,
    "why": "İki farklı el hareketinin birlikte yürütülmesinde çok sayıda ağ görev alır. Korpus kallozum iki taraf arasında bilgi taşır.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/internal-brain-anatomy/"
  },
  "caudalmiddlefrontal": {
    "cue": "Resimde birbirine benzeyen birçok balık var. Sarı balığı bulup gözüne bakmak istiyorsun.",
    "flow": [
      [
        "Aday yerler",
        "Görme alanları balıkların renk ve konumlarıyla ilgili bilgi sağlar. Tepe lobundaki dikkat ağları önemli yerleri öne çıkarır."
      ],
      [
        "Hedef seçimi",
        "Orta alın kıvrımının arka çevresindeki göz hareketi alanları, sıradaki bakış hedefinin seçilmesine katılır."
      ],
      [
        "Bakış değişir",
        "Beyin sapındaki ağlar göz kaslarını birlikte çalıştırır. Sarı balık artık bakışının ortasındadır."
      ]
    ],
    "ask": "Şimdi mavi balığı ararsan önce neyi değiştirmen gerekir?",
    "options": [
      "Gözlerinin ışığı algılama biçimini",
      "Bir sonraki bakış hedefini"
    ],
    "answer": 1,
    "why": "Aynı resimde farklı bir yeri öne çıkardın. Bakışın bir hedeften diğerine yaptığı hızlı harekete sakkad denir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3977704/"
  },
  "lateralorbitofrontal": {
    "cue": "Mavi düğmeye basınca oyuncak tren hep ötüyordu. Bu kez basınca hiç ses gelmedi.",
    "flow": [
      [
        "Beklenen sonuç",
        "Daha önceki oyunlardan düğmeyle ses arasında bir ilişki öğrendin. Parmağını uzatırken sesi bekliyorsun."
      ],
      [
        "Eksik sonuç",
        "Beklediğin eğlenceli sonuç gelmedi. Göz çukurunun üstündeki dış bölge, böyle bir değişikliği fark eden ağlara katılabilir."
      ],
      [
        "Yeni tahmin",
        "Bir süre daha ses gelmezse düğmenin ne işe yaradığına dair beklentini değiştirirsin."
      ]
    ],
    "ask": "Aynı sessizlik neden başka zaman dikkatini çekmeyebilir?",
    "options": [
      "Sessizlik her seferinde aynı beklentiyi yaratır",
      "O sırada ses beklemiyor olabilirsin"
    ],
    "answer": 1,
    "why": "Önemli ipucu, beklediğin sonuç ile aldığın sonuç arasındaki farktır. Bu fark gelecekteki seçimini etkileyebilir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7749795/"
  },
  "medialorbitofrontal": {
    "cue": "Bir dilim kavun yediğini düşün. İlk lokma çok güzel geldi. Doyduğunda bir tane daha ister misin?",
    "flow": [
      [
        "Tat bilgisi",
        "Dilinden başlayan haberler insula ve çevresinde işlenir. Kavunun tatlı olduğunu anlarsın."
      ],
      [
        "O anki değer",
        "Göz çukurunun iç tarafına yakın alın bölgeleri, bu tadın sana şimdi ne kadar çekici geldiğini değerlendiren ağa katılır."
      ],
      [
        "Karar",
        "Karnın doyunca kavun hâlâ tatlı olsa da bir dilim daha istemeyebilirsin."
      ]
    ],
    "ask": "Kavunun içindeki şeker aynı kaldıysa ne azalmış olabilir?",
    "options": [
      "Bir dilim daha yeme isteğin",
      "Kavunun şeker miktarı"
    ],
    "answer": 0,
    "why": "Bir tadı tanımakla o tadı o anda istemek farklı süreçlerdir. Açlık ve tokluk, yiyeceğin değerini değiştirebilir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7749795/"
  },
  "paracentral": {
    "cue": "Bir çorabı giydiğini düşün. Büyük ayak parmağını kaldırdın ve üstündeki kumaş gerildi.",
    "flow": [
      [
        "Hareket",
        "İki yarımkürenin birbirine bakan iç yüzünde bacak ve ayakla ilgili alanlar bulunur. Parasantral lobülün ön bölümü harekete katılır."
      ],
      [
        "Kumaşın basıncı",
        "Ayağındaki duyu hücreleri değişen basıncı bildirir. Bu haber omurilik ve talamus üzerinden duyu kabuğuna ulaşır."
      ],
      [
        "Dokunma",
        "İç yüzdeki bu bölümün arka tarafında ayağın duyu haritasının bir kısmı yer alır. Çorabın nereye değdiğini fark edersin."
      ]
    ],
    "ask": "Kumaşın parmağına dokunduğunu anlamak hangi tarafın işiyle daha yakından ilgili?",
    "options": [
      "Öndeki hareket alanının",
      "Arkadaki duyu alanının"
    ],
    "answer": 1,
    "why": "Hareket emriyle dokunma bilgisi farklı yollardan geçer. Ayak için bu iki işin kabuktaki alanları birbirine yakındır.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/"
  },
  "parsopercularis": {
    "cue": "Yavaşça “kal” de. Sonra aynı sesleri bu kez “lak” diye söyle.",
    "flow": [
      [
        "Sesler seçilir",
        "İşitme ve dil ağların hangi sesleri kullanacağını belirlemeye yardım eder. İki sözde de aynı üç ses var."
      ],
      [
        "Sıra hazırlanır",
        "Özellikle sol alt alın kıvrımının arka bölümü, konuşma seslerini sıraya koyan ağlara katılır."
      ],
      [
        "Ağız hareketi",
        "Hareket alanları ile beyin sapındaki sinir hücreleri dilinin ve çenenin uygun zamanda hareket etmesine yardım eder."
      ]
    ],
    "ask": "İkinci sözü söylemek için planda ne değişti?",
    "options": [
      "Seslerin toplam sayısı",
      "Seslerin sırası"
    ],
    "answer": 1,
    "why": "“K” ile “l” yer değiştirdi. Sesleri doğru sıraya koymak ve onları üreten kasları hareket ettirmek birlikte yürür.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8041045/"
  },
  "parsorbitalis": {
    "cue": "“Dağın eteğinde bir ev var.” Bir dağın giysisi olabilir mi?",
    "flow": [
      [
        "İlk anlam",
        "Etek denince aklına önce bir giysi gelebilir. Şakak lobu sözcüklerle ilgili bilgiyi kullanmana yardım eder."
      ],
      [
        "İpucu",
        "“Dağın” sözü başka bir anlam aramanı sağlar. Sol alt alın kıvrımının ön ve alt kesimleri, daha az akla gelen anlamı bulmaya katılabilir."
      ],
      [
        "Anlam kurulur",
        "Dağın alt tarafına yakın bir evi gözünde canlandırabilirsin. Cümledeki diğer sözler yorumunu yönlendirdi."
      ]
    ],
    "ask": "Aynı sözcük “tepenin eteği” sözünde neyi anlatır?",
    "options": [
      "Tepenin alt bölümünü",
      "Tepenin giydiği giysiyi"
    ],
    "answer": 0,
    "why": "Yer bildiren sözcükler, ilk aklına gelen anlamı değiştirmeni sağladı. Alın ve şakak bölgeleri bu aramada birlikte çalışır.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4927261/"
  },
  "parstriangularis": {
    "cue": "Bir süngeri anlatıyorsun. “Ne renk?” yerine “Ne işe yarar?” diye soruluyor.",
    "flow": [
      [
        "Bilgiler açılır",
        "Süngerin sarı olduğunu, yumuşaklığını ve suyu çektiğini biliyorsun. Bu özelliklerin birkaçı aynı anda aklına gelebilir."
      ],
      [
        "Seçenekler yarışır",
        "Özellikle sol alt alın kıvrımındaki üçgen bölüm, soruya uygun bilgiyi seçmeye yardım eden dil ağlarına katılır."
      ],
      [
        "Yanıt seçilir",
        "Bu kez süngerin kullanımını anlatan bir ifade seçip söylersin."
      ]
    ],
    "ask": "“Ne işe yarar?” sorusunu hangi yanıt karşılar?",
    "options": [
      "Dökülen suyu çeker",
      "Rengi sarıdır"
    ],
    "answer": 0,
    "why": "İki bilgi de doğru olabilir. Üçgen bölüm ve bağlantılı ağlar, o anki soruyla ilgili bilgiyi öne çıkarmaya yardım eder.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3077429/"
  },
  "precentral": {
    "cue": "Sağ elinin işaret parmağıyla bir piyano tuşuna bastığını düşün.",
    "flow": [
      [
        "Hareket kabuğu",
        "Sol yarımkürede, merkez oluğun önündeki kıvrımın el bölgesinde pek çok hareket hücresi birlikte çalışır."
      ],
      [
        "Yol çaprazlaşır",
        "İnen sinir liflerinin büyük bölümü beyin sapının alt ucunda karşı tarafa geçer. Elinle ilgili sinyaller omuriliğe ulaşır."
      ],
      [
        "Tuş iner",
        "Omurilikteki hareket hücrelerinin uzantıları kaslara gider. Parmağın bükülür ve tuş aşağı iner."
      ]
    ],
    "ask": "Sol elinle aynı tuşa bassaydın hangi yarımkürenin hareket alanı daha çok öne çıkardı?",
    "options": [
      "Sağ yarımkürenin",
      "Sol yarımkürenin"
    ],
    "answer": 0,
    "why": "İnce el hareketlerinde karşı tarafın hareket kabuğu önemli rol oynar. İki yarımküre de harekete katılabilir.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/"
  },
  "rostralmiddlefrontal": {
    "cue": "İki şekil düşün. Önce yıldız, sonra kalp. Araya başka resimler girse de ilk iki şekli aklında tut.",
    "flow": [
      [
        "Seçim",
        "Görme alanların şekilleri işler. Hangi ikisini tutmak istediğin, dikkatini nereye vereceğini belirler."
      ],
      [
        "Kısa süreli tutma",
        "Orta alın kıvrımını da içeren ön beyin ağları, işine yarayan görsel bilginin etkin kalmasına yardım eder."
      ],
      [
        "Araya giren resim",
        "Bir çiçek görünce onu fark edebilirsin. Yine de ilk iki resmi hatırlayıp sırayla söylemen mümkün."
      ]
    ],
    "ask": "Hangi ikiliyi aklında tutman istenmişti?",
    "options": [
      "Yıldız ve kalp",
      "Kalp ve çiçek"
    ],
    "answer": 0,
    "why": "Çiçek sonradan geldi. Dikkat ve çalışma belleği, görev için gerekli bilgiyi kısa süre korumana yardım etti.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3083493/"
  },
  "superiorfrontal": {
    "cue": "Bir işaret beklemeden masaya iki kez hafifçe vurup sonra avucunu açmayı düşün.",
    "flow": [
      [
        "İçinden karar verirsin",
        "Başlama zamanını dışarıdan bir ses bildirmiyor. Ne zaman başlayacağını sen belirliyorsun."
      ],
      [
        "Dizi hazırlanır",
        "Üst alın kıvrımının iç yüzündeki ek hareket alanı, kendi başlattığın hareketleri hazırlayan ağlarda yer alır."
      ],
      [
        "Sıra uygulanır",
        "Hareket kabuğu ve omurilikteki devreler el kaslarını uygun sırayla çalıştırmaya katılır."
      ]
    ],
    "ask": "Bir zil çalınca aynı hareketi yapsaydın ne değişirdi?",
    "options": [
      "Başlama işaretinin kaynağı",
      "Masaya vurma sayısı"
    ],
    "answer": 0,
    "why": "Dizi aynı kalabilir. Hareketi kendi kararınla ya da bir sesle başlatırken hazırlık ağlarının katkısı değişebilir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4246659/"
  },
  "frontalpole": {
    "cue": "Resmini boyuyorsun. Son kalemi kutuya koyunca resmini kardeşine göstermeyi unutma.",
    "flow": [
      [
        "Niyet oluşur",
        "Bir iş sürerken daha sonra yapman gereken başka bir işi aklında tutarsın."
      ],
      [
        "Dikkat geçişi",
        "Alın lobunun en uç kısmı, sürmekte olan işle sonraki niyetin arasında dikkatini ayarlayan ağlara katılır."
      ],
      [
        "İpucu gelir",
        "Son kalemi kutuya koymak sana bekleyen işi hatırlatır. Şimdi resmini kardeşine gösterebilirsin."
      ]
    ],
    "ask": "Bekleyen işin zamanı geldiğini hangi olay bildirir?",
    "options": [
      "Son kalemi kutuya koyman",
      "Boyaya başlarken ilk kalemi alman"
    ],
    "answer": 0,
    "why": "Gelecekteki bir işi doğru anda hatırlamaya ileriye dönük bellek denir. Buradaki ipucu bir olayın bitmesiydi.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3388891/"
  },
  "inferiorparietal": {
    "cue": "Bir masalda “Mina şemsiyesini kapattı. Bulutların arasından güneş çıktı.” cümlelerini duydun.",
    "flow": [
      [
        "Ayrı ipuçları",
        "Dil ağların “şemsiye” ve “güneş” sözcüklerini tanımana yardım eder. İki cümlede de yağmur sözü geçmiyor."
      ],
      [
        "Bilgiler buluşur",
        "Tepe lobunun alt arka kısmındaki açısal kıvrım, sözcüklerin anlamlarını önceki bilgilerinle buluşturan ağlara katılır."
      ],
      [
        "Yorum oluşur",
        "Şemsiyenin ne zaman kullanıldığını düşünerek havanın değişmiş olabileceğini tahmin edersin."
      ]
    ],
    "ask": "Hangisi masalda açıkça söylenmediği hâlde çıkarabileceğin bir sonuç?",
    "options": [
      "Yağmur durmuş olabilir",
      "Mina şemsiyesini kapattı"
    ],
    "answer": 0,
    "why": "Şemsiyeyi kapattığını duydun. Yağmurun durmuş olabileceğini ise iki ipucunu birleştirerek düşündün. Başka açıklamalar da mümkün.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9813249/"
  },
  "postcentral": {
    "cue": "Bir kalemin yuvarlak ucunun önce sağ işaret parmağına, sonra dudağının sağ kenarına hafifçe değdiğini düşün.",
    "flow": [
      [
        "İki başlangıç",
        "Elindeki dokunma bilgisi omuriliğe girer. Yüzünden gelen bilgi ise üçüz sinir denen bir kafa siniriyle beyin sapına ulaşır."
      ],
      [
        "Ayrı duraklar",
        "Bu iki yolun lifleri beyin sapında karşıya geçer. Dokunma bilgisi talamusun farklı hücre gruplarına ulaşır."
      ],
      [
        "Duyu haritası",
        "Sol yarımküredeki duyu kıvrımında parmağın ve dudağın farklı alanlarda temsil edilir. Dokunulan yeri bu sayede ayırt edersin."
      ]
    ],
    "ask": "Aynı kalem ucunu iki ayrı yerde hissetmeni hangi özellik açıklar?",
    "options": [
      "İki alanın hep aynı yanıtı vermesi",
      "Haritada ayrı alanların çalışması"
    ],
    "answer": 1,
    "why": "Dokunma şiddeti benzer olsa bile hangi duyu yolunun ve hangi kabuk alanının etkinleştiği konum hakkında bilgi verir.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/"
  },
  "precuneus": {
    "cue": "Dün sofraya oturduğun anı hatırla. Tabağının sağında ne vardı? Karşında kim oturuyordu?",
    "flow": [
      [
        "Bir ipucu",
        "Tabak gibi küçük bir ayrıntı, daha büyük bir olayı hatırlamaya başlaman için yeterli olabilir."
      ],
      [
        "Sahne kurulur",
        "Hipokampus çevresindeki ağlar ve tepe lobunun iç yüzündeki prekuneus, geçmiş bir olayı ayrıntılarıyla canlandırırken birlikte çalışabilir."
      ],
      [
        "Bakış açısı",
        "Tabağın sağına bakarken masayı dün oturduğun yerden düşünürsün. Aklına başka ayrıntılar da gelebilir."
      ]
    ],
    "ask": "Bu görevde dünkü anıyı ayırt etmene hangisi yardım eder?",
    "options": [
      "O gün karşında oturan kişi",
      "Tabağın yemek için kullanılması"
    ],
    "answer": 0,
    "why": "Kişi ve yer, o sofraya özgü ayrıntılar olabilir. Hatırlarken bir sahneyi yeniden kurarsın. Bazı ayrıntılar eksik kalabilir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6397002/"
  },
  "superiorparietal": {
    "cue": "Bir bardağa uzanacaksın. Tam o sırada arkadaşın bardağı sana biraz daha yaklaştırıyor.",
    "flow": [
      [
        "İki konum",
        "Gözlerin bardağın yerini bildirir. Kas ve eklemlerinden gelen haberler de elinin nerede olduğunu anlamana yardım eder."
      ],
      [
        "Uzaklık hesabı",
        "Tepe lobunun üst ve arka kesimlerini içeren ağlar, hedefin yeriyle kolunun konumunu birlikte değerlendirir."
      ],
      [
        "Yol değişir",
        "Hareketi hazırlayan alın bölgeleriyle birlikte uzanma yolun ayarlanır. Elinin daha kısa bir yol gitmesi yeterli olur."
      ]
    ],
    "ask": "Bardak aynı büyüklükte kaldı. Önce neyi yeniden ayarlaman gerekir?",
    "options": [
      "Bardağın çevresine sığacak el açıklığını",
      "Kolumu ne kadar uzatacağımı"
    ],
    "answer": 1,
    "why": "Bardağın konumu değişti. Uzanma uzaklığı konumla, kavramak için parmaklarını ne kadar açacağın ise bardağın genişliğiyle yakından ilgilidir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3942635/"
  },
  "supramarginal": {
    "cue": "“Kedi, yedi, kapı” sözlerini yavaşça söyle. Hangi ikisinin sonu aynı duyuluyor?",
    "flow": [
      [
        "Sesleri duyarsın",
        "Şakak lobundaki işitme ağları her kelimenin seslerini ayırt etmeye yardım eder."
      ],
      [
        "Sesleri karşılaştırırsın",
        "Sol supramarjinal kıvrımı içeren dil ağları, sözcüklerin ses yapısı üzerinde çalışırken devreye girebilir."
      ],
      [
        "Benzerliği bulursun",
        "“Kedi” ve “yedi” farklı şeyler anlatır. Yine de ikisinin sonunda aynı ses dizisini duyarsın."
      ]
    ],
    "ask": "“Bal” ile aynı son sesleri taşıyan sözcük hangisi?",
    "options": [
      "Dal",
      "Arı"
    ],
    "answer": 0,
    "why": "Bal ve dal aynı “al” sesleriyle biter. Arı ile bal anlamca ilişkilidir. Bu oyunda ses benzerliğini aradın.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3361019/"
  },
  "bankssts": {
    "cue": "Bir arkadaşın sana bakıyor. Başını çevirmeden bir anlığına solundaki pencereye bakıyor.",
    "flow": [
      [
        "Yüz aynı",
        "Yüzün biçimi fazla değişmiyor. Gözlerinin renkli bölümleri ise göz kapaklarına göre yer değiştiriyor."
      ],
      [
        "Bakışın yönü",
        "Üst şakak oluğunun arka çevresindeki bazı alanlar, bakış yönü gibi değişebilen yüz ipuçlarına duyarlıdır."
      ],
      [
        "Dikkatin kayar",
        "Sen de pencereye doğru bakabilirsin. Orada ne olduğunu ya da arkadaşının ne düşündüğünü henüz bilmiyorsun."
      ]
    ],
    "ask": "Bu kısa bakıştan en doğrudan hangi bilgiyi alırsın?",
    "options": [
      "Pencerenin dışında ne gördüğünü",
      "Gözlerini hangi yöne çevirdiğini"
    ],
    "answer": 1,
    "why": "Göz hareketi yönü gösterir. Karşındaki kişinin düşüncesini veya ne gördüğünü anlamak için başka ipuçları gerekir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3920770/"
  },
  "entorhinal": {
    "cue": "Çerçeveli bir resimdeki küçük kuşu arıyorsun. Önce köşelere, sonra ortaya bakıyorsun.",
    "flow": [
      [
        "Bakış yerleri",
        "Gözlerin aynı resim üzerinde bir noktadan ötekine gider. Her baktığın yerin kenarlara göre bir konumu vardır."
      ],
      [
        "Çerçeve ipucu",
        "Bir görsel arama araştırmasında entorinal korteksteki etkinlik örüntüsü, bakış hareketinin yönüyle ve görüntünün sınırlarıyla ilişkiliydi."
      ],
      [
        "Yeri anlatırsın",
        "Kuşu buldun. Bir arkadaşına yerini gösterirken “üst kenara yakın, sol köşede” diyebilirsin."
      ]
    ],
    "ask": "Kuşun resimdeki yerini hatırlatmak için hangi ipucu daha yararlı?",
    "options": [
      "Tüylerinin kaç renk olduğu",
      "Çerçevenin hangi köşesine yakın olduğu"
    ],
    "answer": 1,
    "why": "Çerçeve ortak bir konum ölçüsü sağlar. Araştırmada görülen örüntü, tek bir bölgenin kuşun yerini tek başına hesapladığını göstermez.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5801057/"
  },
  "fusiform": {
    "cue": "Aynı kişiyi biri gülümserken, diğeri ciddi görünürken çekilmiş iki fotoğrafta tanıyorsun.",
    "flow": [
      [
        "Çizgiler ve parçalar",
        "Görme ağların kenarları, gözleri, burnu ve ağzı ayırt eder. Gülümseyince ağzın biçimi değişir."
      ],
      [
        "Yüze duyarlı alanlar",
        "Şakak lobunun altındaki fuziform kıvrımın bazı kesimleri, yüzlere birçok başka görüntüden daha güçlü yanıt verir."
      ],
      [
        "Tanıdık kişi",
        "Bu ve başka görme alanlarının bellekle birlikte çalışması, iki fotoğraftaki kişiyi tanımana yardım eder."
      ]
    ],
    "ask": "İki fotoğrafı aynı kişiye ait diye eşlerken hangi ipucu daha güvenilirdir?",
    "options": [
      "Yüzdeki parçaların genel yerleşimi",
      "O anda gülümsüyor olması"
    ],
    "answer": 0,
    "why": "Gülümseme değişebilir. Yüzün daha kalıcı özellikleri kimliği tanımana yardım eder. Bunun için birkaç alan birlikte çalışır.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3267901/"
  },
  "inferiortemporal": {
    "cue": "Oyuncak arabanı önce karşıdan, sonra yandan görüyorsun. Artık iki tekerlek daha belirgin.",
    "flow": [
      [
        "Farklı görüntüler",
        "Bakış açın değişince gördüğün çizgiler ve yüzeyler değişir. Bazı parçalar gözden kaybolur."
      ],
      [
        "Parçaların biçimi",
        "Alt şakak bölgesini içeren görme ağları, kenar ve yüzeylerden daha karmaşık nesne biçimlerinin ayırt edilmesine katılır."
      ],
      [
        "Nesne tanınır",
        "Tekerleklerin gövdeye göre yerleşimi gibi bilgiler, iki görünüşü daha önce gördüğün arabayla eşleştirmene yardım eder."
      ]
    ],
    "ask": "Yan yana duran kırmızı bir kutu ile kırmızı bir arabayı ayırmak için hangisine bakarsın?",
    "options": [
      "Tekerleklerin ve gövdenin oluşturduğu biçime",
      "İkisinin de kırmızı olmasına"
    ],
    "answer": 0,
    "why": "Ortak renk ikisini ayıramaz. Parçaların bir araya geliş biçimi, hangi nesneye baktığın konusunda daha çok bilgi verir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4833303/"
  },
  "middletemporal": {
    "cue": "Piknikte bir kâğıt uçmak üzere. Bir taşın nasıl işe yarayabileceğini düşün.",
    "flow": [
      [
        "İlk çağrışım",
        "Taş deyince aklına önce bahçedeki çakıllar gelebilir. Kâğıt deyince belki resim yapmayı düşünürsün."
      ],
      [
        "Yeni bağlantı",
        "Sol orta şakak kıvrımının arka kesimi ile alın bölgeleri, o anki amaca yarayan anlam ilişkilerini bulmaya katılır."
      ],
      [
        "Özellik seçilir",
        "Bu öyküde taşın ağırlığı önemli. Kâğıdın üstüne koyarsan rüzgârın onu uçurmasını önleyebilirsin."
      ]
    ],
    "ask": "Bir taş yerine bir kitap kullansaydın hangi ortak özellik işe yarardı?",
    "options": [
      "Kâğıdı tutacak kadar ağır olmaları",
      "İkisinin aynı renkte olması"
    ],
    "answer": 0,
    "why": "Aynı nesnenin pek çok özelliği vardır. O anda ne yapmak istediğin, hangi bilginin öne çıkacağını etkiler.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4927261/"
  },
  "parahippocampal": {
    "cue": "İki odada da aynı masa ve sandalye var. Birinde pencere kapının karşısında, diğerinde yanında.",
    "flow": [
      [
        "Eşyalar tanınır",
        "Görme alanların masayı, sandalyeyi ve kapıyı ayırt eder. Tek bir eşya hangi odada olduğunu göstermeye yetmez."
      ],
      [
        "Mekân görünümü",
        "Hipokampusun yanındaki kıvrımın arka çevresinde, odalar ve manzaralar gibi sahnelere duyarlı alanlar bulunur."
      ],
      [
        "Düzen hatırlanır",
        "Eşyaların ve açıklıkların birbirine göre duruşunu, tanıdığın odalarla ilgili anılarınla karşılaştırırsın."
      ]
    ],
    "ask": "Bu örnekte hangi ipucu iki odayı ayırır?",
    "options": [
      "Kapıyla pencerenin birbirine göre yeri",
      "İki odada da sandalye bulunması"
    ],
    "answer": 0,
    "why": "Tek bir nesneyi tanımakla bir yerin düzenini tanımak farklı bilgiler gerektirir. Düzeni hatırlamak yerleri ayırmana yardım eder.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8975992/"
  },
  "superiortemporal": {
    "cue": "“Taş” ve “kaş” sözcüklerini birinden dinlediğini düşün. İlk anda hangi sesi duyduğun anlamı değiştiriyor.",
    "flow": [
      [
        "Kulak",
        "İlk ses çıkarken havadaki titreşimlerin biçimi değişir. İç kulağın bu değişimi sinir sinyallerine dönüştürür."
      ],
      [
        "Ses ayrımı",
        "Üst şakak kıvrımındaki bazı hücre grupları, konuşma seslerinin hızla değişen özelliklerine duyarlıdır."
      ],
      [
        "Sözcük tanınır",
        "Başta hangi sesi duyduğunu ayırınca diğer dil alanlarıyla birlikte sözcüğü tanıyabilirsin."
      ]
    ],
    "ask": "“Taş” ile “kaş” arasındaki ayrımı yapmak için hangi bölümü duyman gerekir?",
    "options": [
      "Baştaki kısa sesi",
      "Sondaki “aş” seslerini"
    ],
    "answer": 0,
    "why": "İki sözcüğün sonu aynıdır. Başlangıçtaki kısa ses farkı, işitme ağlarının ayırt edebildiği bir ipucudur.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2967728/"
  },
  "temporalpole": {
    "cue": "Bir filin sesini duydun. Resmini görmeden uzun hortumunu ve büyük kulaklarını düşünebiliyorsun.",
    "flow": [
      [
        "Farklı bilgiler",
        "Bir filin görünüşünü gözlerinle, sesini kulaklarınla öğrendin. “Fil” adını da sonradan duymuş olabilirsin."
      ],
      [
        "Ortak kavram",
        "Şakak lobunun ön ucunu da içeren ağlar, farklı yollardan öğrendiğin özellikleri aynı kavramla ilişkilendirmeye katılır."
      ],
      [
        "Başka ipucu",
        "Bu kez yalnız bir hortum resmi görsen de filin adını söyleyebilir ve sesini hayal edebilirsin."
      ]
    ],
    "ask": "Hangisi bir fil hakkında genel bilgidir?",
    "options": [
      "Fillerin hortumu vardır",
      "Dün parkta bir fil resmi gördüm"
    ],
    "answer": 0,
    "why": "Hortum bilgisi birçok fil için geçerlidir. Dünkü karşılaşma ise belli bir yere ve zamana bağlı bir anıdır.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4585516/"
  },
  "transversetemporal": {
    "cue": "Biri kalın, diğeri ince iki flüt sesi düşün. İkisi de aynı gürlükte çalıyor.",
    "flow": [
      [
        "İç kulak",
        "İç kulaktaki salyangozun farklı kesimleri farklı titreşim hızlarına duyarlıdır. Bu hızlara frekans denir."
      ],
      [
        "Yukarı çıkan yol",
        "Ses bilgisi beyin sapında işlenir. Talamusun işitme çekirdeği üzerinden şakak lobundaki işitme kabuğuna ulaşır."
      ],
      [
        "Frekans haritası",
        "Enine şakak kıvrımlarındaki işitme alanlarında, benzer frekanslara en iyi yanıt veren hücreler birbirine yakın bulunabilir."
      ]
    ],
    "ask": "İki ses aynı gürlükteyken biri nasıl daha ince duyulabilir?",
    "options": [
      "Yalnızca daha uzun süre çalar",
      "Titreşimleri daha sık tekrarlanır"
    ],
    "answer": 1,
    "why": "Basit bir sesin frekansı yükseldikçe ses incelir. Süre, gürlük ve sesin inceliği ayrı özelliklerdir.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/"
  },
  "cuneus": {
    "cue": "Bir ağacın gövdesindeki kırmızı işarete bakıyorsun. Başını oynatmadan aşağıdaki kediyi de fark ettin.",
    "flow": [
      [
        "Aşağıdaki görüntü",
        "Kediden gelen ışık göz merceğinden geçer. Bakışının altında kalan kedinin görüntüsü retinanın üst yarısına düşer."
      ],
      [
        "Üstten gelen yol",
        "Görme bilgisi talamusa uğrar. Aşağıdaki görüntüye ait sinyaller, tepe lobu tarafında ilerleyen liflerle arkaya taşınır."
      ],
      [
        "Kama bölgesi",
        "Oksipital lobun iç yüzündeki görme oluğunun üst kıyısı, kuneusa komşudur. Buradaki haritada bakışının altındaki yerler bulunur."
      ]
    ],
    "ask": "Kedi bakışının altında kalırsa hangi kıyıdaki görme haritasında yer alır?",
    "options": [
      "Üst kıyıda",
      "Alt kıyıda"
    ],
    "answer": 0,
    "why": "Görüntünün alt kısmı üst retinaya düşer. Bu kısmın beyindeki karşılığı görme oluğunun üst kıyısındadır.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7089649/"
  },
  "lateraloccipital": {
    "cue": "Bir bisiklet tekerleğinin ortası çitin arkasında kalmış. Aralıklardan yalnızca kısa eğri çizgiler görüyorsun.",
    "flow": [
      [
        "Küçük parçalar",
        "İlk görme alanları, her aralıktaki kısa kenarın yönüyle ilgili bilgi sağlar."
      ],
      [
        "Bütün biçim",
        "Oksipital lobun dış yüzündeki bazı alanlar, ayrı kenarların tek bir şekle ait olabileceğini değerlendirmeye katılır."
      ],
      [
        "Geriye bilgi gider",
        "İlk görme alanlarıyla daha ileri alanlar bilgi alışverişi yapar. Tekerleğin görünmeyen kısmını da bir çemberin parçası gibi algılayabilirsin."
      ]
    ],
    "ask": "Eğrilerin tek tekerleğe ait olduğunu düşündüren ipucu hangisi?",
    "options": [
      "Aynı çember boyunca dizilmeleri",
      "Çitin kaç tahtası olduğu"
    ],
    "answer": 0,
    "why": "Kenarların konum ve yönleri birbiriyle uyuşunca beynin eksik biçimi tamamlayabilir. Bu bir yorumdur, bazen yanılabilir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8559483/"
  },
  "lingual": {
    "cue": "Bir evin kapısına bakıyorsun. Tam yukarıdaki bacadan bir kuş havalanıyor.",
    "flow": [
      [
        "Yukarıdaki görüntü",
        "Bakış noktanın üstünden gelen ışık gözünde retinanın alt yarısına düşer."
      ],
      [
        "Kıvrılan yol",
        "Bu görüntüyle ilgili liflerin bir bölümü talamustan çıktıktan sonra şakak lobuna doğru kıvrılır. Bu dönüşe Meyer halkası denir."
      ],
      [
        "Alt kıyı",
        "Bilgi, oksipital lobun iç yüzündeki görme oluğunun alt kıyısına ulaşır. Dilsi kıvrım bu kıyının yanında yer alır."
      ]
    ],
    "ask": "Kapıya bakarken bacanın görüntüsü retinanın hangi yarısına düştü?",
    "options": [
      "Üst yarısına",
      "Alt yarısına"
    ],
    "answer": 1,
    "why": "Bakışının üstündeki ayrıntı retinanın altına düşer. Bu görme alanının haberi, beynin arkasındaki oluğun alt kıyısında işlenir.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7089649/"
  },
  "pericalcarine": {
    "cue": "Bir kitabın ortasındaki resme bak. Köşedeki küçük resmi seçmek için neden çoğu zaman bakışını oraya çevirirsin?",
    "flow": [
      [
        "Bakış merkezi",
        "Tam baktığın noktanın görüntüsü retinanın en keskin gören küçük bölgesine düşer. Burası foveadır."
      ],
      [
        "Harita büyür",
        "Görme oluğu çevresindeki ilk görme alanında bakışının ortasına, aynı genişlikteki bir kenar bölgesinden daha çok yer ayrılır."
      ],
      [
        "Yeni merkez",
        "Gözlerini köşeye çevirince az önce kenarda duran resim artık tam baktığın yerde olur. Küçük ayrıntıları seçmen kolaylaşır."
      ]
    ],
    "ask": "Köşedeki resmi daha iyi görmek için gözünü oraya çevirdiğinde ne değişti?",
    "options": [
      "Resmin sayfa üzerindeki boyutu",
      "Resmin bakış merkezine göre konumu"
    ],
    "answer": 1,
    "why": "Resim büyümedi. Yeni bakış konumu, resmin ayrıntılara daha çok yer ayıran görme alanlarında işlenmesini sağladı.",
    "source": "https://www.cns.nyu.edu/~david/courses/perception/lecturenotes/V1/lgn-V1.html"
  }
}
