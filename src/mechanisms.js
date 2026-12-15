// Bölge, mekanizmayı izlemek için seçilen örnektir. Aynı olay başka bölgelerde de olabilir.
const chapter = slug => 'https://openbooks.lib.msu.edu/neuroscience/chapter/' + slug + '/'
const pubmed = id => 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/'
const article = id => 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + id + '/'
const step = (simple, explain, clinical) => ({ simple, explain, clinical })

const neuron = chapter('the-neuron')
const glia = chapter('glial-cells')
const rest = chapter('the-membrane-at-rest')
const potential = chapter('action-potentials')
const fast = chapter('neurotransmitter-action-ionotropic-receptors')
const slow = chapter('neurotransmitter-action-g-protein-coupled-receptors')
const clearance = chapter('neurotransmitter-clearance')
const blood = article(4292164)
const glucose = article(3900881)
const budget = article(3390818)

export const mechanisms = [
  {
    id: 'm-neuron', unit: 'Hücre ve sinyal', title: 'Bir nöronun parçaları', region: 'frontal',
    steps: [
      step('Elini salla. Beynindeki minicik hücreler haberleşti.',
        'Hareketi planlayan ve başlatan ağlarda nöron denen sinir hücreleri çalışır. Ön lobdaki bir hareket hücresini yakından düşün.',
        'Birincil motor korteksin V. tabakasındaki bazı piramidal nöronlar omuriliğe uzanır. Bunlar pek çok ara devreyle birlikte hareketin denetimine katılır.'),
      step('Hücrenin küçük dalları haber alır.',
        'Dendrit adı verilen kısa, dallı uzantılar başka hücrelerden mesaj alır. Ortadaki gövdede hücrenin çekirdeği bulunur.',
        'Bir piramidal hücrenin apikal ve bazal dendritleri farklı kaynaklardan girdi alabilir. Uyarıcı sinapsların çoğu dendritik diken denen küçük çıkıntılarda bulunur.'),
      step('Uzun kolu haberi öteki hücrelere götürür.',
        'Akson, elektrik sinyalini hücre gövdesinin yakınından uçlara taşır. Uçlar başka hücrelere mesaj iletebilir.',
        'Birçok nöronda aksiyon potansiyeli aksonun başlangıç segmentinde doğar. Dallanan akson aynı nöronun çok sayıda hedefi etkilemesini sağlar.')
    ],
    question: 'Bu hücrede haberi uzağa götüren uzun uzantı hangisi?',
    options: ['Çekirdek', 'Akson', 'Dendrit'], answer: 1,
    why: 'Akson sinyali uçlara taşır. Bu örnekte dallı dendritler haber alır.',
    sources: [neuron, chapter('execution-of-movement')]
  },
  {
    id: 'm-glia', unit: 'Hücre ve sinyal', title: 'Nöronların komşuları', region: 'callosum',
    steps: [
      step('Bazı hücreler etrafta kalan habercileri toplar.',
        'Glia, sinir hücreleriyle birlikte çalışan hücrelere verilen addır. Yıldız biçimli astrositler, hücreler arasındaki fazla potasyumu ve glutamatı toplar.',
        'Astrositlerin glutamat taşıyıcıları sinaps dışına taşan glutamatı sınırlar. Alınan glutamat glutamine çevrilerek nöronlara geri verilebilir.'),
      step('Bazıları da uzun kolların çevresini sarar.',
        'Beynin iki yarısını bağlayan nasırlı cisimde çok sayıda akson vardır. Oligodendrositler aksonların çevresine miyelin denen yalıtkan kılıfı sarar.',
        'Merkezî sinir sisteminde bir oligodendrosit birden fazla aksonun farklı bölümlerini sarabilir. Çevresel sinirlerde miyelin yapan bir Schwann hücresi tek aksonun tek bölümünü sarar.'),
      step('Bazıları çevreyi yoklar, kırıntıları temizler.',
        'Mikroglia hücreleri çevrelerini izler. Zarar görmüş hücrelerden kalan parçaları temizleyebilir.',
        'Mikroglia merkezî sinir sisteminin yerleşik bağışıklık hücreleridir. Doku hasarına yanıt verir, hücre artıklarını yutar ve gelişim sırasında bazı sinapsların elenmesine katılır.')
    ],
    question: 'Beyindeki aksonların çevresine miyelini hangi hücre sarar?',
    options: ['Mikroglia', 'Astrosit', 'Oligodendrosit'], answer: 2,
    why: 'Oligodendrosit miyelin yapar. Astrosit çevreyi düzenler, mikroglia ise bağışıklıkta görev alır.',
    sources: [glia, clearance, chapter('internal-brain-anatomy')]
  },
  {
    id: 'm-rest', unit: 'Hücre ve sinyal', title: 'Hücre nasıl hazır bekler?', region: 'parietal',
    steps: [
      step('Hücrenin içiyle dışı arasında incecik bir zar var.',
        'Zarın iki yanında elektrik yükü taşıyan parçacıklar, yani iyonlar var. Genellikle içeride potasyum, dışarıda sodyum daha çoktur.',
        'Zar yağ tabakası nedeniyle iyonları serbestçe geçirmez. İyon akışını hem iki taraf arasındaki yoğunluk farkı hem de elektriksel kuvvet belirler.'),
      step('Zardaki küçük kapılar bazı parçacıkları geçirir.',
        'Dinlenirken çok sayıda potasyum kanalı açıktır. Biraz potasyum dışarı çıkınca hücrenin içi dışına göre daha negatif olur.',
        'Dinlenim potansiyeli potasyumun denge potansiyeline yakındır. Diğer iyonların geçirgenliği de katkı yapar. Örnek bir nöronda −70 mV ölçülebilir, değer hücreye göre değişir.'),
      step('Bir pompa üç tanesini çıkarır, iki tanesini alır.',
        'Hücre enerji harcayarak üç sodyumu dışarı, iki potasyumu içeri taşır. Böylece bir sonraki habere hazır kalır.',
        'Na⁺/K⁺-ATPaz olağan döngüsünde bir ATP harcayarak üç Na⁺ dışarı ve iki K⁺ içeri taşır. Pompa iyon farklarını uzun vadede korur. Sinyal sonundaki hızlı gerilim düşüşünü ise çoğunlukla iyon kanalları sağlar.')
    ],
    question: 'Pompa bir turda kaç sodyumu dışarı gönderir?',
    options: ['Üç', 'İki', 'Bir'], answer: 0,
    why: 'Üç sodyum dışarı çıkar, iki potasyum içeri girer. Bir ATP harcanır.',
    sources: [chapter('ion-movement'), rest, potential]
  },
  {
    id: 'm-spike', unit: 'Hücre ve sinyal', title: 'Elektrik sinyali nasıl ilerler?', region: 'spinal',
    steps: [
      step('Yeterince haber gelince uzun kolda bir dalga başlar.',
        'Gerilim eşik denen düzeye gelince sodyum kanalları hızla açılır. İçeri giren sodyum hücre içini daha pozitif yapar. Bu kısa elektrik olayına aksiyon potansiyeli denir.',
        'Gerilime duyarlı Na⁺ kanallarından içeri akım depolarizasyonu artırır ve yeni kanallar açar. Bu pozitif geri besleme eşik aşıldığında hızlı bir yükseliş oluşturur.'),
      step('Dalga geçince o yer kısacık bekler.',
        'Sodyum kanalları kısa süreliğine kullanılamaz olur. Potasyum dışarı çıkar ve gerilim yeniden düşer.',
        'Na⁺ kanallarının inaktivasyonu ve gecikmeli K⁺ iletkenliği repolarizasyona yol açar. Mutlak refrakter dönemde yeni bir aksiyon potansiyeli doğamaz. Bu durum ateşleme sıklığını sınırlar.'),
      step('Sargılar arasındaki boşluklarda dalga yeniden başlar.',
        'Miyelinli bir aksonda elektrik akımı sargının altından ilerler. Sinyal, Ranvier düğümü denen kısa açık bölümlerde yenilenir.',
        'Miyelin zar direncini artırır ve kapasitansı düşürür. Düğümlerdeki yoğun Na⁺ kanalları sıçrayıcı iletimi sağlar. Miyelin kaybı iletimi yavaşlatabilir veya durdurabilir.')
    ],
    question: 'Miyelinli aksonda dalga nerede yenilenir?',
    options: ['Hücre çekirdeğinde', 'Damarda', 'Sargılar arasındaki düğümlerde'], answer: 2,
    why: 'İki sargı arasındaki Ranvier düğümlerinde sinyali yenileyen kanallar bulunur.',
    sources: [potential, glia]
  },
  {
    id: 'm-sum', unit: 'Hücre ve sinyal', title: 'Hangi haber öne geçer?', region: 'thalamus',
    steps: [
      step('Bazı haberler yeni bir dalga başlatmayı kolaylaştırır.',
        'Bir nörona çok sayıda mesaj gelebilir. Uyarıcı bir mesaj, hücrenin elektrik sinyali gönderme olasılığını artırır.',
        'Uyarıcı postsinaptik potansiyel (EPSP) çoğunlukla küçük, yerel bir depolarizasyondur. Genliği değişir ve dendrit boyunca pasif yayılırken azalabilir.'),
      step('Bazı haberler ise dalgayı başlatmayı zorlaştırır.',
        'Baskılayıcı bir mesaj hücreyi eşikten uzaklaştırabilir. Bazen de aynı anda gelen uyarının etkisini küçültür.',
        'İnhibitör girdiler zarı hiperpolarize edebilir veya iletkenliği artırarak uyarıcı akımın gerilim üzerindeki etkisini azaltabilir. İkinci mekanizmaya şant inhibisyonu denir.'),
      step('Peş peşe gelen iki küçük haber güçlerini birleştirebilir.',
        'Aynı yerden hızla gelen ya da ayrı yerlerden birlikte ulaşan etkiler toplanır. Toplam etki eşiğe ulaşırsa hücre sinyal gönderir.',
        'Zamansal toplamda yanıtlar sönmeden yeni girdiler gelir. Uzamsal toplamda farklı sinapsların etkileri birleşir. Akson başlangıç segmentindeki sonuç, zamanlamaya ve sinapsların konumuna bağlıdır.')
    ],
    question: 'Aynı yerden iki küçük haber art arda gelirse ne olabilir?',
    options: ['Etkileri birleşebilir', 'İlk haber mutlaka silinir', 'İkisi de hep etkisiz kalır'], answer: 0,
    why: 'İlk etkinin tamamı sönmeden yenisi gelirse iki etki toplanabilir.',
    sources: [chapter('postsynaptic-potentials'), fast, potential]
  },
  {
    id: 'm-synapse', unit: 'Sinaps ve reseptörler', title: 'İki hücre arasındaki boşluk', region: 'temporal',
    steps: [
      step('Bir ses duydun. Haber, hücrenin ucuna geldi.',
        'İşitme yolundaki bir hücreden diğerine geçelim. Hücrelerin haberleştiği yere sinaps denir. Kimyasal sinapsta iki hücre arasında ince bir aralık kalır.',
        'Gönderici uç presinaptik, alıcı taraf postsinaptiktir. Elektriksel sinapslarda ise komşu hücreleri bağlayan kanallar iyon akımına doğrudan yol açar.'),
      step('İçeri kalsiyum girince küçük keseler açılır.',
        'Elektrik sinyali uçtaki kalsiyum kanallarını açar. Giren kalsiyum, haberci taşıyan minik keselerin zarla birleşmesini tetikler.',
        'Aktif bölgede gerilime duyarlı Ca²⁺ kanalları açılır. Hızlı salımda sinaptotagmin kalsiyumu algılar. SNARE proteinlerinin yardımıyla vezikül zarı hücre zarıyla kaynaşır.'),
      step('Minik haberciler arayı geçip öteki hücreye ulaşır.',
        'Kesenin içindeki kimyasal habercilere nörotransmiter denir. Aralığa yayılır, uygun alıcılara bağlanır ve alıcı hücreyi etkileyebilirler.',
        'Salınan moleküller sinaptik aralığı difüzyonla geçer. Reseptör tipi ve hücrenin o sıradaki elektriksel durumu yanıtın yönünü belirler.')
    ],
    question: 'Keselerin açılmasını hangi parçacığın içeri girmesi tetikler?',
    options: ['Glutamat', 'Kalsiyum', 'Glikoz'], answer: 1,
    why: 'Gönderici uca giren kalsiyum keselerin hücre zarıyla birleşmesini tetikler.',
    sources: [chapter('synapse-structure'), chapter('neurotransmitter-release'), fast]
  },
  {
    id: 'm-binding', unit: 'Sinaps ve reseptörler', title: 'Haberci nereye tutunur?', region: 'hippocampus',
    steps: [
      step('Habercinin tutunabildiği küçücük bir yer var.',
        'Reseptör, belirli molekülleri tanıyan bir proteindir. Ona bağlanan moleküle ligand denir. Şekil ve elektrik yüklerinin uyumu tutunmayı etkiler.',
        'Ligand ile bağlanma cebindeki amino asitler arasında geçici etkileşimler oluşabilir. Çoğu sinaptik haberci reseptörüne geri dönüşümlü bağlanır.'),
      step('Bazı haberciler tutununca minicik bir kapı açılır.',
        'İyonotropik reseptörün kendisi bir kanaldır. Örneğin glutamat, AMPA reseptörüne bağlandığında kanalın açılma olasılığı artar.',
        'Bağlanma proteinin biçimini değiştirir. Açık AMPA kanalı Na⁺ ve K⁺ geçirir. Dinlenime yakın bir nöronda net pozitif yük girişi genellikle zarı depolarize eder.'),
      step('Bazen yer doludur ama kapı kapalı kalır.',
        'Bazı moleküller reseptöre bağlanıp onu çalıştırır. Bazıları aynı yere oturur ve asıl habercinin bağlanmasını engeller.',
        'Agonist reseptörü etkinleştirir. Yarışmalı nötr antagonist aynı bağlanma bölgesini işgal edip agonistin etkisini azaltabilir. Bu ayrım, bağlanma eğilimi ile etkinleştirme gücünü ayırır.')
    ],
    question: 'Bir molekülün reseptöre tutunması kapıyı her zaman açar mı?',
    options: ['Evet, her defasında', 'Hayır, bazen sadece yeri kaplar', 'Yalnızca uyurken açar'], answer: 1,
    why: 'Bazı moleküller çalıştırmadan bağlanır. Hatta haberciye yer bırakmayabilirler.',
    sources: [fast, chapter('drug-and-toxin-effects'), pubmed(25849909)]
  },
  {
    id: 'm-gpcr', unit: 'Sinaps ve reseptörler', title: 'Hücrenin içindeki haber zinciri', region: 'brainstem',
    steps: [
      step('Haber dışarıdan gelir. İçeride bir yardımcı çalışır.',
        'Bazı reseptörler haberi hücre içindeki G proteinine iletir. Bunlara G proteinine bağlı reseptör veya kısaca GPCR denir.',
        'Etkin reseptör, G proteininin alfa alt biriminde GDP yerine GTP bağlanmasını kolaylaştırır. Hem alfa hem beta-gama alt birimleri başka proteinleri etkileyebilir.'),
      step('Bu yardımcı pek çok yere haber gönderebilir.',
        'Sinyal hücre içinde çoğalabilir. Bu yol çoğunlukla doğrudan açılan kanallardan daha yavaş başlar ve etkisi daha uzun sürebilir.',
        'Örneğin Gs proteini adenilat siklazı etkinleştirir. Bu enzim ATP’den döngüsel AMP (cAMP) üretir. İkinci haberci cAMP, protein kinaz A üzerinden başka proteinlerin çalışmasını değiştirebilir.'),
      step('Haber bittiğinde yardımcı yeniden bekler.',
        'G proteininin içinde bir çeşit zamanlayıcı vardır. Haberci ayrılınca ve içerideki sinyaller temizlenince etki söner.',
        'Gα, bağlı GTP’yi GDP’ye parçalayarak inaktif duruma döner. Fosfodiesterazlar cAMP düzeyini düşürür. Bazı G proteinleri ikinci haberciye gerek duymadan iyon kanallarını da düzenleyebilir.')
    ],
    question: 'GPCR ilk olarak hangi yardımcıya haber verir?',
    options: ['G proteinine', 'Miyeline', 'Alyuvara'], answer: 0,
    why: 'G proteini, reseptörden aldığı sinyali hücrenin içine iletir.',
    sources: [slow, fast]
  },
  {
    id: 'm-balance', unit: 'Sinaps ve reseptörler', title: 'Glutamat ve GABA', region: 'occipital',
    steps: [
      step('Işığı görünce bazı hücreler komşularını harekete geçirir.',
        'Görme kabuğunda glutamat sık kullanılan uyarıcı bir habercidir. AMPA kanalları açılınca komşu hücre eşik değerine yaklaşabilir.',
        'Glutamatın AMPA ve NMDA gibi iyonotropik, ayrıca metabotropik reseptörleri vardır. Bu nedenle glutamatın tüm etkileri aynı hızda ve yönde gerçekleşmez.'),
      step('Başka hücreler de fazla hareketi azaltır.',
        'GABA, olgun beyinde pek çok hücrenin yeni bir elektrik sinyali göndermesini zorlaştırır. Böylece hangi haberin ne zaman öne çıkacağını etkiler.',
        'GABA-A reseptörü başlıca klorür geçiren bir kanaldır. Yanıt hücre içi Cl⁻ düzeyine bağlıdır. Gelişim sırasında taşıyıcıların değişmesiyle aynı reseptörün gerilim üzerindeki etkisi değişebilir.'),
      step('Haber geçince küçük yardımcılar artanı toplar.',
        'Zardaki taşıyıcılar glutamatı ve GABA’yı hücrelere geri alır. Bu, son haberin gereğinden uzun sürmesini sınırlamaya yardım eder.',
        'Glutamatın uzaklaştırılmasında özellikle astrositlerdeki EAAT taşıyıcıları önemlidir. GABA, nöron ve glia zarındaki GAT taşıyıcılarıyla geri alınabilir.')
    ],
    question: 'Olgun beyinde hangi haberci çoğu kez yeni bir sinyal göndermeyi zorlaştırır?',
    options: ['Oksijen', 'Glutamat', 'GABA'], answer: 2,
    why: 'GABA genellikle baskılayıcıdır. Etkinin tam biçimi reseptöre ve hücrenin içindeki iyonlara bağlıdır.',
    sources: [fast, slow, clearance, pubmed(29729285)]
  },
  {
    id: 'm-dopamine', unit: 'Sinaps ve reseptörler', title: 'Dopamin ve beklenmedik sonuç', region: 'striatum',
    steps: [
      step('Kutudan bir top bekledin. İki top çıktı!',
        'Bir sonuç beklediğinden daha iyiyse bazı dopamin hücrelerinin etkinliği kısaca artabilir. Beyin bu farkı sonraki tahminini değiştirmek için kullanabilir.',
        'Ventral tegmental alan ve substantia nigra pars compacta, striatuma dopaminerjik girdiler gönderir. Bu nöronların bir kısmının kısa süreli etkinliği ödül tahmin hatasını yansıtır.'),
      step('İki topu zaten bekleseydin daha az şaşırırdın.',
        'Beklenen ödülle gelen ödül aynıysa sonuç anındaki ek yanıt küçülebilir. Beklenen ödül gelmezse bazı hücrelerin etkinliği kısa süreliğine düşebilir.',
        'Tahmin hatası, alınan ve beklenen ödül değerleri arasındaki farkı anlatır. Dopaminin işlevleri devreye göre değişir. Tek bir dopamin ölçümü bir kişinin ne kadar mutlu olduğunu göstermez.'),
      step('Aynı haber, iki ayrı hücreyi farklı etkileyebilir.',
        'Striatum hareket seçiminde de görev alır. Burada dopamin, D1 ve D2 denen alıcıları taşıyan hücreleri farklı biçimlerde etkileyebilir.',
        'Klasik bazal gangliyon modelinde D1 ağırlıklı doğrudan yol ve D2 ağırlıklı dolaylı yol bulunur. Dopamin ilk gruptaki uyarılabilirliği genellikle artırır, ikinci gruptakini azaltır. Gerçek harekette iki devre birlikte çalışabilir.')
    ],
    question: 'İki top bekledin ve iki top aldın. Beklentinle sonuç arasında kaç top fark var?',
    options: ['Sıfır', 'Bir', 'İki'], answer: 0,
    why: 'Tahmin doğru çıktı. Ödülün kendisi ile beklenmedik kısmını böyle ayırabiliriz.',
    sources: [pubmed(27069377), chapter('motivation-and-reward'), chapter('basal-ganglia')]
  },
  {
    id: 'm-ach', unit: 'Sinaps ve reseptörler', title: 'Aynı haberci, kas ve kalp', region: 'brainstem',
    steps: [
      step('Parmağını kıvır. Bir haberci kasına ulaştı.',
        'İskelet kasına giden hareket siniri asetilkolin salgılar. Kasta nikotinik denen alıcı açılır ve kasılmaya giden elektrik olayı başlar.',
        'Omurilikteki alt motor nöronun aksonu kasın motor son plağına ulaşır. Nikotinik asetilkolin reseptörü katyon geçirir. Yeterli son plak potansiyeli kas lifinde aksiyon potansiyeli başlatır.'),
      step('Aynı haberci, kalbinin daha yavaş atmasına da yardım eder.',
        'Beyin sapından başlayan vagus siniri, kalp yakınındaki sinir hücrelerine haber verir. Bu hücreler kalpte başka bir tür alıcıya, muskarinik reseptöre etki eder.',
        'Parasempatik sinir düğümünde asetilkolin nikotinik reseptöre bağlanır. Düğümden kalbe uzanan nöronun saldığı asetilkolin ise sinoatriyal düğümde M2 reseptörünü etkinleştirir. G proteini üzerinden K⁺ kanallarının açılması ritmi yavaşlatabilir.'),
      step('Haber bitince küçük bir yardımcı onu parçalar.',
        'Asetilkolinesteraz adlı enzim haberciyi parçalar. Sinir ucu, kalan parçalardan birini yeni haberci yapmak için geri alır.',
        'Hidroliz ürünleri kolin ve asetattır. Kolin presinaptik uca taşınır. Kolin asetiltransferaz, kolin ile asetil-CoA’dan yeni asetilkolin üretir.')
    ],
    question: 'Asetilkolin neden kas ve kalpte farklı etkiler yapabilir?',
    options: ['Hep aynı alıcıya bağlandığı için', 'Kalbe hiç ulaşmadığı için', 'Alıcılar ve hücreler farklı olduğu için'], answer: 2,
    why: 'İskelet kasındaki nikotinik alıcıyla kalpteki muskarinik alıcı farklı yolları çalıştırır.',
    sources: [chapter('spinal-control-of-movement'), fast, slow, clearance]
  },
  {
    id: 'm-barrier', unit: 'Bariyer ve enerji', title: 'Kan-beyin bariyeri', region: 'frontal',
    steps: [
      step('Kan, beynindeki çok ince borulardan geçer.',
        'Kılcal damarlar oksijen ve besin getirir. Beyindeki çoğu kılcal damarın içini döşeyen hücreler, kandan beyne geçen maddeleri sıkı biçimde denetler.',
        'Kan-beyin bariyerinin ana fiziksel yüzeyi özelleşmiş endotel hücreleridir. Sinir hücrelerinin çevresindeki sıvının bileşimini kandaki dalgalanmalara karşı görece sabit tutarlar.'),
      step('Yan yana duran hücreler birbirine sıkıca tutunur.',
        'Sıkı bağlantılar, maddelerin hücreler arasından kolayca sızmasını önler. Bazı maddelerin geçişi için hücrenin içinden geçen özel yollar vardır.',
        'Klaudin-5 gibi proteinler hücreler arasındaki geçişi sınırlar. Endotel boyunca veziküllerle madde taşınması, yani transsitoz da birçok başka dokuya göre düşüktür.'),
      step('Damarın çevresindeki komşular da ona yardım eder.',
        'Perisitler damarın duvarında, astrositlerin ayak gibi uzantıları ise çevresindedir. Bunlar birlikte bariyerin sağlıklı çalışmasına yardım eder.',
        'Endotel, bazal zar, perisitler ve astrosit uçları nörovasküler birimin parçalarıdır. Perisitler bariyer özelliklerinin korunmasına katkıda bulunur. Astrositler endotelle sinyal alışverişi yapar.')
    ],
    question: 'Maddelerin iki damar hücresinin arasından sızmasını en çok ne sınırlar?',
    options: ['Uzun aksonlar', 'Sıkı bağlantılar', 'Miyelin sargıları'], answer: 1,
    why: 'Damarın iç yüzündeki hücreleri sıkı bağlantılar bir arada tutar.',
    sources: [blood, glia]
  },
  {
    id: 'm-transport', unit: 'Bariyer ve enerji', title: 'Oksijen ve şeker nasıl geçer?', region: 'occipital',
    steps: [
      step('Nefesindeki oksijen kanla gelir ve ince zardan geçer.',
        'Kandaki oksijenin çoğunu alyuvarlar taşır. Ayrılan oksijen, yoğun olduğu taraftan daha az olduğu tarafa doğru hücre zarlarından geçebilir.',
        'Çözünmüş O₂ kısmi basınç farkı boyunca difüzyonla ilerler. Hemoglobinden ayrılan oksijen, kılcal damar duvarını ve doku sıvısını aşarak hücrelere ulaşır.'),
      step('Şeker için özel bir taşıyıcı gerekir.',
        'Glikoz bir çeşit şekerdir. Beyin damarlarındaki taşıyıcı protein glikozu bir yandan alır, biçim değiştirir ve öbür yanda bırakır.',
        'Endoteldeki GLUT1, glikozu yoğunluk farkı yönünde kolaylaştırılmış difüzyonla taşır. Bu basamak doğrudan ATP harcamaz. GLUT1 işlevi bozulduğunda kan glikozu normal olsa bile beyne glikoz girişi azalabilir.'),
      step('Bazı pompalar da maddeleri kana geri yollar.',
        'Bir madde hücre zarını geçebilse bile beyne ulaşamayabilir. Damar hücreleri kimi maddeleri tekrar kanın içine pompalar.',
        'Kana bakan yüzeydeki P-glikoprotein (ABCB1), ATP kullanarak birçok farklı molekülü dışarı taşır. Sonuçta bir maddenin beyne ne kadar ulaştığını giriş ve geri taşıma birlikte belirler.')
    ],
    question: 'Glikozun beyin damarından geçmesine hangi taşıyıcı yardım eder?',
    options: ['GLUT1', 'Miyelin', 'Hemoglobin'], answer: 0,
    why: 'GLUT1 glikozu taşır. Hemoglobin ise kanda oksijen taşımaya yardım eder.',
    sources: [blood, glucose]
  },
  {
    id: 'm-metabolism', unit: 'Bariyer ve enerji', title: 'Glikozdan ATP’ye', region: 'brainstem',
    steps: [
      step('Hücre, şekeri iki küçük parçaya ayırır.',
        'Hücreler enerji gerektiren işleri için ATP adlı molekülü kullanır. Glikozun hücre içinde iki parçaya ayrıldığı ilk aşamada az miktarda ATP elde edilir.',
        'Sitoplazmadaki glikoliz bir glikozdan iki pirüvat, net iki ATP ve iki NADH üretir. Glikoliz doğrudan oksijen kullanmaz.'),
      step('Hücrenin küçük enerji merkezleri bu parçaları kullanır.',
        'Mitokondri denen yapılarda glikozdan gelen parçalar daha da işlenebilir. Açığa çıkan enerjinin bir bölümü ATP yapımına aktarılır.',
        'Pirüvat mitokondri içinde asetil-CoA’ya çevrilir. Sitrik asit döngüsü karbon dioksit çıkarırken NADH ve FADH₂ üretir. Bu moleküller elektronları solunum zincirine verir.'),
      step('Oksijen gelince hücre daha çok enerji elde edebilir.',
        'Oksijen, mitokondrinin verimli ATP yapmasına yardım eder. Oksijen uzun süre yetersiz kalırsa hücreler normal işlerini sürdürmekte zorlanır.',
        'Elektron taşıma zincirinin son alıcısı O₂’dir ve su oluşur. İç zar boyunca kurulan proton farkı ATP sentazı çalıştırır. Oksijen azaldığında oksidatif fosforilasyon yavaşlar ve iyon pompaları için gereken ATP azalabilir.')
    ],
    question: 'Oksijenle çok miktarda ATP üreten yapı hangisi?',
    options: ['Dendrit', 'Mitokondri', 'Sinaps aralığı'], answer: 1,
    why: 'Mitokondri glikozdan gelen parçaları işler. Oksijen, elektronların aktarılacağı zincirin sonunda görev alır.',
    sources: [glucose, pubmed(28648096)]
  },
  {
    id: 'm-nad', unit: 'Bariyer ve enerji', title: 'NAD⁺ ile NADH arasında', region: 'hippocampus',
    steps: [
      step('Çok küçük bir taşıyıcı düşün. Şimdi yükünü alıyor.',
        'Glikoz işlenirken elektron denen küçük parçacıklar el değiştirir. NAD⁺ adlı molekül elektron alınca NADH biçimine geçer.',
        'Nikotinamid adenin dinükleotidin oksitlenmiş biçimi NAD⁺, indirgenmiş biçimi NADH’dir. NAD⁺ iki elektron ve bir protonu birlikte, bir hidrit iyonu biçiminde kabul edebilir.'),
      step('Taşıyıcı yükünü bırakınca yeniden kullanılır.',
        'Mitokondride NADH yükünü bir protein zincirine aktarır. Böylece yeniden NAD⁺ oluşur. Bu sırada aktarılan enerji ATP yapımında kullanılabilir.',
        'Mitokondri matriksindeki NADH, elektronlarını kompleks I’e verir. Sitoplazmadaki NADH iç zardan doğrudan geçemez. Malat-aspartat mekiği gibi sistemler indirgeme gücünü içeri aktarır.'),
      step('Hücre yükü başka bir yoldan da bırakabilir.',
        'Pirüvat laktata dönüşürken NADH yeniden NAD⁺ olur. Böylece glikozun ilk parçalanma adımları sürebilir.',
        'Laktat dehidrogenaz bu tersinir tepkimeyi katalizler. Hücre bölmelerinin NAD⁺ ve NADH oranları farklıdır. Bu döngünün varlığından bir takviyenin belirli bir beyin işlevini artıracağı sonucu çıkmaz.')
    ],
    question: 'NAD⁺ elektron alınca hangi biçime geçer?',
    options: ['ATP', 'Glikoz', 'NADH'], answer: 2,
    why: 'Elektron taşıyan biçim NADH’dir. Yükü bırakınca yeniden NAD⁺ oluşabilir.',
    sources: [glucose, pubmed(28648096)]
  },
  {
    id: 'm-atp', unit: 'Bariyer ve enerji', title: 'Enerji en çok nereye gider?', region: 'cerebellum',
    steps: [
      step('Hücre, haber geçtikten sonra ortalığı yeniden düzenler.',
        'Sodyum ve potasyum kanallardan geçince iki tarafın dengesi değişir. Pompa, ATP harcayarak bu parçacıkları geri taşır.',
        'Na⁺/K⁺-ATPaz üç Na⁺ iyonunu dışarı taşımak için bir ATP harcar. Örneğin 300 Na⁺ iyonunu bu yolla çıkarmanın kuramsal maliyeti 100 ATP’dir. Hesap diğer hücresel giderleri dışarıda bırakır.'),
      step('Gelen haberleri almak da enerji ister.',
        'Bilim insanları bir hayvanın beyin kabuğunda sinyaller için harcanan enerjiyi hesapladı. En büyük pay, glutamat mesajını alan hücrelerin işine gitti.',
        'Howarth ve arkadaşlarının sıçan beyin kabuğu gri cevher modelinde sinyalleşme enerjisinin yaklaşık %50’si glutamat reseptör akımlarına, %21’i aksiyon potansiyellerine, %20’si dinlenim gerilimine ayrıldı. Kalan %9 salım ve geri dönüşüm içindi.'),
      step('Beyincikte paylar değişir. Beklemek bile enerji ister.',
        'Aynı çalışmada beyincik hücrelerini hazır tutmak daha büyük pay aldı. Beynin her bölgesinde aynı sonuç beklenmez.',
        'Sıçan beyincik kabuğu modelinde sinyalleşme bütçesinin %54’ü dinlenim potansiyellerini korumaya ayrıldı. Yüzdeler toplam hücre harcamasını kapsamaz. Bunlar model tahminleridir ve bir insanın kişisel enerji ölçümü olarak kullanılamaz.')
    ],
    question: 'Hücre sinyal göndermeden beklerken de enerji harcar mı?',
    options: ['Yalnızca uykuda', 'Hayır, hiç harcamaz', 'Evet, iyon farklarını korur'], answer: 2,
    why: 'İyonlar dinlenirken de hareket eder. Hücrenin pompaları onları geri taşımak için ATP harcar.',
    sources: [rest, budget]
  },
  {
    id: 'm-creatine', unit: 'Bariyer ve enerji', title: 'Kreatin ne işe yarar?', region: 'frontal',
    steps: [
      step('Hücre bir parçayı sonra kullanmak için saklayabilir.',
        'Kreatin, fosfat alıp fosfokreatine dönüşebilir. Bu biçim hücrenin kısa sürede ATP yenilemesine yardım eden bir yedektir.',
        'Kreatin kinaz enzimi iki yönlü bir tepkimeyi hızlandırır. ATP’nin bol olduğu koşullarda fosfat ATP’den kreatine aktarılabilir. Böylece fosfokreatin ve ADP oluşur.'),
      step('İş çoğalınca saklanan parça geri verilir.',
        'Hücre ATP harcadığında ADP oluşur. Fosfokreatin bir fosfat vererek ADP’nin yeniden ATP olmasına yardım eder.',
        'Fosfokreatin ile ADP’den kreatin ve ATP oluşumu ani talep değişimlerinde ATP düzeyini tamponlar. Fosfokreatin depolarının yenilenmesi için yakıtlardan enerji elde edilmesi gerekir.'),
      step('Fazladan yedek her oyunda işe yarar mı?',
        'Bir molekülün hücrede işe yaraması, fazlasını almanın hafızayı güçlendireceğini göstermez. Bunu anlamak için insanlarda yapılan karşılaştırmalara bakılır.',
        'Kreatinin beyin dokusuna taşınması sınırlı ve düzenlenmiştir. Avrupa Gıda Güvenliği Otoritesinin 2024 değerlendirmesinde, incelenen insan çalışmalarının kreatin takviyesi ile bilişsel iyileşme arasında bir neden-sonuç ilişkisi kurmaya yetmediği belirtildi.')
    ],
    question: 'Hücrenin enerji ihtiyacı aniden artınca fosfokreatin neye yardım eder?',
    options: ['Yeni bir göz yapmaya', 'ATP’yi hızla yenilemeye', 'Aksonu uzatmaya'], answer: 1,
    why: 'Fosfokreatin, fosfatını ADP’ye aktararak ATP’nin yenilenmesine yardım eder.',
    sources: [pubmed(1731757), pubmed(12439290), pubmed(35267907), pubmed(39564533)]
  },
  {
    id: 'm-plasticity', unit: 'Öğrenme ve plastisite', title: 'Bir bağlantının gücü değişebilir', region: 'hippocampus',
    steps: [
      step('Aynı küçük haber bazen daha büyük bir yanıt alır.',
        'Deneyimle sinir sisteminde oluşan değişimlere plastisite denir. Bir sinapsta aynı girdinin verdiği yanıt uzun süre güçlenirse buna uzun süreli güçlenme, yani LTP denir.',
        'Hipokampusun CA3 bölgesinden CA1 bölgesine giden Schaffer kollaterallerinde sinaptik gücü ölçmek mümkündür. Bazı LTP biçimlerinde NMDA reseptörleri ve hücre içine kalsiyum girişi önemlidir.'),
      step('Bir kapının açılması için birkaç şey birlikte olmalı.',
        'Glutamat ilk kapılara bağlanıp hücrenin gerilimini değiştirir. Koşullar uygunsa ikinci tür bir kapıdan kalsiyum geçebilir. Bu, bağlantıyı değiştiren süreçleri başlatabilir.',
        'NMDA kanalında glutamatla birlikte glisin veya D-serin gibi bir eş agonist gerekir. Yeterli depolarizasyon Mg²⁺ engelini azaltır. Ca²⁺ girişi bazı sinapslarda yüzeydeki AMPA reseptörlerinin artmasına katkıda bulunur.'),
      step('Bazı bağlantıların sesi de kısılır.',
        'Bazı sinapslarda aynı haber artık daha küçük bir yanıt doğurur. Uzun süreli zayıflama, yani LTD de öğrenen bir ağın parçası olabilir.',
        'Bazı LTD biçimlerinde sinapstaki AMPA reseptörleri azalır. LTP ve LTD mekanizmaları devreden devreye değişir. Tek bir sinapsın gücünden bir anının gücü veya bir kişinin öğrenme kapasitesi hesaplanamaz.')
    ],
    question: 'Öğrenirken sinir hücreleri arasındaki bağlantılar nasıl değişebilir?',
    options: ['Bazıları güçlenir, bazıları zayıflar', 'Hepsi aynı kalır', 'Hepsi hep güçlenir'], answer: 0,
    why: 'Bir bağlantının yanıtı artabilir veya azalabilir. Her iki değişim de öğrenmeye katkıda bulunabilir.',
    sources: [fast, pubmed(32189130), pubmed(15450156), pubmed(32754026)]
  },
  {
    id: 'm-recall', unit: 'Öğrenme ve plastisite', title: 'Bakmadan bul, ara ver, hatırla', region: 'hippocampus',
    steps: [
      step('Gözlerini kapat. Beynin arka tarafında hangi bölge vardı?',
        'Etiketi kapatıp görme kabuğunu bulmaya çalış. Ardından yanıtı kontrol et. Bilgiyi aklından geri çağırmak daha sonra hatırlamana yardım edebilir.',
        'Bir sözcük öğrenme deneyinde üniversite öğrencileri doğru buldukları sözcükleri yeniden hatırlamaya çalıştığında gecikmeli sınavda daha başarılı oldu. Yalnızca tekrar okumak aynı kazanımı sağlamadı.'),
      step('Biraz zaman geçsin. Sonra bir daha bul.',
        'Bugün gördüğün bölgeyi yarın yeni bir açıdan bulmayı dene. Unuttuysan yeniden bak ve biraz sonra kendini tekrar sına.',
        'Sözel hatırlamayı inceleyen 317 deneyin sentezinde çalışmaları zamana yaymanın etkisi, sınava kalan süreyle ilişkiliydi. Bilgiyi daha uzun süre koruma hedefinde elverişli tekrar aralığı da uzayabiliyordu.'),
      step('Sen uyurken beynin öğrendiklerinle uğraşmayı sürdürebilir.',
        'Uyku bazı anıların kalıcılaşmasına yardım eder. Uyandıktan sonra bir kez daha dene. Kaç bölgeyi yardımsız bulduğunu karşılaştır.',
        'Uyku sırasında bellek pekişmesi modelleri, yavaş dalga uykusunda hipokampus ve korteks arasındaki örüntülerin yeniden etkinleşmesini içerir. Etki görev türüne göre değişir. Ertesi günkü doğruluk, bu görevde ne kadarını hatırladığını gösterir.')
    ],
    question: 'Bir bölgeyi yarın hatırlayıp hatırlamadığını nasıl anlarsın?',
    options: ['Adına uzun süre bakarak', 'Etiketi gizleyip kendin bularak', 'Yalnızca rengini değiştirerek'], answer: 1,
    why: 'Önce bakmadan dene, sonra doğru yerle karşılaştır. Aradan zaman geçmesi neyin aklında kaldığını gösterir.',
    sources: [pubmed(18276894), pubmed(16719566), pubmed(23589831)]
  },
  {
    id: 'm-exercise', unit: 'Öğrenme ve plastisite', title: 'Yürüyüş ve hipokampus', region: 'hippocampus',
    steps: [
      step('İki grup düşün. Biri yürüyor, diğeri esniyor.',
        'Bilim insanları ileri yaştaki yetişkinleri rastgele iki gruba ayırdı. Bir yıl boyunca yürüyüş yapanlarla esneme çalışmaları yapanları karşılaştırdı.',
        'Erickson ve arkadaşlarının çalışmasında 120 ileri yaştaki yetişkinin manyetik rezonans görüntüleri incelendi. Her grupta 60 katılımcı vardı. Ölçütlerden biri hipokampusun hacmiydi.'),
      step('Bir grupta küçük bir değişim görüldü.',
        'Yürüyüş grubunda hipokampus hacmi bir yılda ortalama yaklaşık yüzde iki arttı. Bu, herkesin aynı şekilde değiştiği anlamına gelmez.',
        'Sol ve sağ hipokampusta ortalama artış sırasıyla %2,12 ve %1,97 oldu. Esneme grubunda yaklaşık %1,4 azalma ölçüldü. Bir hacim farkı, aynı oranda bellek gelişimi veya yeni nöron sayısı göstermez.'),
      step('Peki başka gruplarda da aynı sonuç çıktı mı?',
        'Araştırmacılar birçok çalışmayı birlikte inceleyince büyüme konusunda kesin bir sonuç bulamadı. Bu yüzden bir çocuğun beyninin ne kadar değişeceğini bu sayılardan bilemeyiz.',
        'Sekiz rastgele kontrollü çalışmanın toplam 554 sağlıklı ileri yaş katılımcısını kapsayan analizinde aerobik kapasite arttı. Hipokampus hacmindeki standartlaştırılmış ortalama fark 0,10 idi ve %95 güven aralığı −0,01 ile 0,21 arasındaydı. Aralık sıfırı içerdiği için hacim artışı belirsiz kaldı.')
    ],
    question: 'Bir grubun ortalama sonucu senin beyninin ne kadar değişeceğini kesin söyler mi?',
    options: ['Evet, yaş fark etmez', 'Evet, yürüyen herkes aynı değişir', 'Hayır, kişiler ve çalışmalar farklıdır'], answer: 2,
    why: 'Gruptaki ortalama değişim kişisel bir vaat olamaz. Yaş, ölçüm ve karşılaştırma grubu önemlidir.',
    sources: [article(3041121), pubmed(37943486)]
  },
  {
    id: 'm-transfer', unit: 'Öğrenme ve plastisite', title: 'Bir oyunda ustalaşmak neyi değiştirir?', region: 'frontal',
    steps: [
      step('Önce iki rengi sırayla söyle. Şimdi üç rengi dene.',
        'Renkleri kısa süre aklında tutup sırayla söylemen çalışma belleğini kullanır. Ön lob, bu görevde başka bölgelerle birlikte çalışır.',
        'Çalışma belleği, bilginin kısa süre korunmasını ve işlenmesini kapsar. Sıra hatırlamada görev zorluğu, dikkat ve kullanılan strateji de başarıyı etkiler.'),
      step('Renklerde iyileştin. Peki ya şekillerde?',
        'Çalıştığın oyuna benzeyen başka bir oyunda da ilerlersen buna yakın aktarım denir. Farklı bir beceride, örneğin okumada gelişme ise uzak aktarıma örnektir.',
        'Çocukların yürütücü işlevlerini inceleyen bir meta-analizde çalışılan beceriye yakın görevlerde ortalama etki görüldü. Çalışılmayan diğer yürütücü işlevlerde belirgin bir etki gösterilemedi. Bu bulgu aktarımın her koşulda imkânsız olduğu anlamına gelmez.'),
      step('Öğrenmek istediğin şeyi dene. Sonra yeniden ölç.',
        'Hedefin beyin bölgelerini bulmaksa etiketsiz bir resimde dene. Sonra başka bir açıdan gösterilen beyinde kaç bölgeyi yardımsız bulduğunu say.',
        'Çalışma belleği eğitimi üzerine 87 yayındaki 145 karşılaştırmayı inceleyen bir derlemede, başka etkinlik yapan kontrol grubuna kıyasla okuma ve aritmetik gibi uzak görevlerde güvenilir kazanım gösterilemedi. Bir test puanı ön lobun ne kadar büyüdüğünü veya kişinin üst sınırını ölçmez.')
    ],
    question: 'Beyin bölgelerinin yerini daha iyi öğrendiğini hangi sonuç gösterir?',
    options: ['Yeni bir görünümde daha çok bölgeyi yardımsız bulmak', 'Renk oyununda hızlanmak', 'Uygulamayı daha uzun açık tutmak'], answer: 0,
    why: 'İlerlemeni anlamak için öğrenmek istediğin işi farklı bir örnekte yeniden dene.',
    sources: [pubmed(30652908), pubmed(27474138)]
  }
]
