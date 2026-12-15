// Latin headwords follow FIPAT TA2 (2.07), https://ta2viewer.openanatomy.org/
export const systemsB = [
  {
    id: "brain",
    system: "neural",
    name: ["Beyin", "Brain"],
    latin: "Encephalon",
    steps: [
      ["Kafatasının içindeki beyin, gördüğün bir topun nereye gittiğini anlamana ve elini ona doğru uzatmana yardım eder.", "Inside your skull, your brain helps you see where a ball is going and reach for it."],
      ["Corpus callosum denen kalın lif demeti iki beyin yarımküresini birleştirir. Arkada ve aşağıda beyincik, onun önünde beyin sapı bulunur.", "A thick band of fibers called the corpus callosum joins the two cerebral hemispheres. The cerebellum lies low at the back, behind the brainstem."],
      ["Merkez oluğunun hemen önündeki kıvrım hareket komutları gönderir. Kortikospinal yoldaki liflerin çoğu beyin sapının alt ucunda karşıya geçer. Kol hareketini yöneten dış bölgenin büyük kısmını orta serebral arter besler.", "The ridge just in front of the central sulcus sends motor commands. Most corticospinal fibers cross at the bottom of the brainstem. The middle cerebral artery supplies much of the lateral cortex controlling the arm."],
      ["Sol yarımkürede kolu yöneten bölgeye kan gitmezse sağ kol güçsüzleşebilir. El kasları sağlam olsa da hareket komutları onlara yeterince ulaşamaz.", "If the arm area of the left motor cortex loses its blood supply, the right arm can weaken. Its muscles may be intact but receive too little input."]
    ],
    question: ["Sol yarımküreden gelen hareket komutlarının çoğu hangi düzeyde sağa geçer?", "Where do most motor commands traveling down the left corticospinal tract cross to the right?"],
    options: [["Omurilik soğanının alt ucunda", "At the lower end of the medulla"], ["Beyin yarımküreleri arasında", "Between the cerebral hemispheres"], ["Kolun sinir ağında", "In the brachial plexus"]],
    answer: 0,
    why: ["Piramidal çapraz, omurilik soğanı ile omuriliğin birleşimindedir. İki yarımküreyi bağlayan corpus callosum başka bir yoldur.", "The pyramidal decussation lies at the junction of the medulla and spinal cord. The corpus callosum links the hemispheres along a different route."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system"
  },
  {
    id: "cord",
    system: "neural",
    name: ["Omurilik", "Spinal cord"],
    latin: "Medulla spinalis",
    steps: [
      ["Omurların ortasındaki kanalda uzanan omurilik, beyinle vücut arasında haber taşır. Bazı refleksler burada başlar.", "The spinal cord runs inside the vertebral canal and carries messages between brain and body. Some reflexes begin here."],
      ["Enine kesitte ortadaki gri madde kelebeğe benzer. Çevresindeki beyaz maddede uzun sinir yolları bulunur. Erişkinde alt uç genellikle birinci veya ikinci bel omuru hizasındadır.", "In cross section, butterfly-shaped gray matter sits among long white matter tracts. In adults the cord usually ends near the first or second lumbar vertebra."],
      ["Arka kök duyu liflerini içeri alır. Duyu hücrelerinin gövdeleri arka kök gangliyonunda toplanır. Ön boynuzdaki motor hücrelerin uzantıları ön kökten çıkar. Ön spinal arter omuriliğin yaklaşık ön üçte ikisini besler.", "Sensory fibers enter through the dorsal root. Their cell bodies lie in the dorsal root ganglion. Axons from motor neurons in the ventral horn leave by the ventral root. The anterior spinal artery supplies much of the front two-thirds of the cord."],
      ["Diz kapağının altındaki tendona hafifçe vurulunca uyluk kası gerilir. Gerilme bilgisi bel omuriliğine ulaşır. Motor yanıt aynı kası kasarak bacağı öne doğru açar.", "A tap below the kneecap stretches the thigh muscle. A sensory signal reaches the lumbar cord, and a motor signal contracts the same muscle to straighten the knee."]
    ],
    question: ["Diz refleksinde gerilme bilgisinin omuriliğe giriş kapısı hangisidir?", "Which route brings the stretch signal into the spinal cord in the knee reflex?"],
    options: [["Ön kök", "Ventral root"], ["Arka kök", "Dorsal root"], ["Kortikospinal yol", "Corticospinal tract"]],
    answer: 1,
    why: ["Arka kök duyuyu içeri taşır. Refleksin kasa dönen kolu ön kökten çıkar.", "The dorsal root carries sensory input. The returning motor limb of the reflex uses the ventral root."],
    source: "https://open.oregonstate.education/anatomy2e/chapter/spinal-cord/"
  },
  {
    id: "eye",
    system: "neural",
    name: ["Göz", "Eye"],
    latin: "Oculus",
    steps: [
      ["Göz, yüzündeki kemik çukurun içinde durur. Retina denen ince ağ tabaka gözün arka duvarını örter. Işığı sinir hücrelerinin kullanabildiği sinyallere çevirir.", "The eye sits in a bony socket. A thin layer at the back, the retina, turns light into signals that nerve cells can use."],
      ["Öndeki saydam kornea ışığı büker. Işık göz bebeğinden ve mercekten geçer. Retinanın merkezindeki küçük çukurda, foveada, ince ayrıntıları seçen koni hücreleri sık dizilir.", "The clear cornea bends incoming light. Light passes through the pupil and lens. Cone cells are densely packed in the fovea, a small pit in the central retina that resolves fine detail."],
      ["Retinadaki gangliyon hücrelerinin lifleri görme sinirini oluşturur. Her iki retinanın burun tarafındaki lifleri görme çaprazında karşıya geçer. Retinanın iç katlarını merkezî retina arteri besler.", "Axons of retinal ganglion cells form the optic nerve. Fibers from the nasal half of each retina cross at the optic chiasm. The central retinal artery supplies the inner retina."],
      ["Görme çaprazının ortasına baskı olursa iki gözün dış yanlardaki görüşü daralabilir. Yandaki nesnelerden gelen ışık gözün içinde burun tarafındaki retinaya düşer.", "Pressure on the center of the chiasm can reduce outer vision in both eyes. Light from the outer visual field falls on the nasal half of each retina."]
    ],
    question: ["Hangi lifler görme çaprazında karşı tarafa geçer?", "Which fibers switch sides at the optic chiasm?"],
    options: [["Yalnızca sol gözün tüm lifleri", "All fibers from the left eye only"], ["İki retinanın şakak tarafındakiler", "Temporal fibers of both retinas"], ["İki retinanın burun tarafındakiler", "Nasal fibers of both retinas"]],
    answer: 2,
    why: ["Burun tarafındaki lifler çapraz yapar. Şakak tarafındaki lifler aynı yanda kalır. Böylece tek bir görme alanına ilişkin bilgi iki gözden aynı yarımküreye ulaşır.", "Nasal fibers cross and temporal fibers stay on the same side. This brings information about one half of the visual field from both eyes to the same hemisphere."],
    source: "https://open.oregonstate.education/anatomy2e/chapter/vision/"
  },
  {
    id: "ear",
    system: "neural",
    name: ["Kulak", "Ear"],
    latin: "Auris",
    steps: [
      ["Kulak kepçesi sesi toplar. Kafatasının yanındaki şakak kemiğinin içinde hem sesi hem de başının hareketini algılayan yapılar bulunur.", "The outer ear collects sound. Inside the temporal bone on the side of the skull are structures that sense sound and head movement."],
      ["Ses kulak zarını titreştirir. Orta kulaktaki çekiç, örs ve üzengi bu hareketi sırayla iç kulağın oval penceresine aktarır. İç kulakta salyangoz işitmeye, yarım daire kanalları başın dönüşünü algılamaya yardım eder.", "Sound vibrates the eardrum. The malleus, incus and stapes carry that movement in sequence to the oval window. The cochlea detects sound, while the semicircular canals sense head rotation."],
      ["Salyangozdaki Corti organının tüylü hücreleri titreşimi algılar. Bilgi sekizinci kafa sinirinin koklear dalıyla beyin sapına ulaşır. Denge organları aynı sinirin vestibüler dalına bağlanır.", "Hair cells in the organ of Corti detect vibrations in the cochlea. The cochlear branch of cranial nerve VIII carries the signal to the brainstem. The balance organs use its vestibular branch."],
      ["Orta kulakta sıvı birikirse kulak zarı ve kemikçikler daha az hareket edebilir. İç kulak çalışsa bile ses daha zayıf duyulur. Buna iletim tipi işitme kaybı denir.", "Fluid in the middle ear can restrict movement of the eardrum and ossicles. Sound may seem faint even if the inner ear works well. This is conductive hearing loss."]
    ],
    question: ["Oval pencereye doğrudan hangi kemikçiğin tabanı oturur?", "Which bone has a footplate sitting in the oval window?"],
    options: [["Örs", "Incus"], ["Çekiç", "Malleus"], ["Üzengi", "Stapes"]],
    answer: 2,
    why: ["Çekiç kulak zarından hareket alır. Örs bu hareketi üzengiye iletir. Üzenginin tabanı oval pencerede iç kulak sıvısını hareket ettirir.", "The malleus receives movement from the eardrum. The incus passes it to the stapes, whose footplate moves fluid in the inner ear."],
    source: "https://open.oregonstate.education/anatomy2e/chapter/hearing/"
  },
  {
    id: "heart",
    system: "circulation",
    name: ["Kalp", "Heart"],
    latin: "Cor",
    steps: [
      ["Kalp iki akciğerin arasında, göğüs kemiğinin arkasında kasılıp gevşer. Sağ yanı kanı akciğerlere, sol yanı vücuda pompalar.", "The heart beats between the lungs, behind the breastbone. Its right side pumps blood to the lungs and its left side pumps blood to the body."],
      ["Üstteki iki kulakçık kanı alır. Alttaki iki karıncık kanı dışarı yollar. Sağda triküspit, solda mitral kapak kulakçık ile karıncık arasındadır.", "The two upper chambers, or atria, receive blood. The two lower ventricles pump it out. The tricuspid valve separates the chambers on the right and the mitral valve does so on the left."],
      ["Kalp kası, aortun başlangıcından çıkan sağ ve sol koroner arterlerden kan alır. Sol koroner arterin ön karıncıklar arası dalı, karıncıkları ayıran duvarın ön bölümünü besler.", "The right and left coronary arteries arise at the root of the aorta and feed the heart muscle. The anterior interventricular branch of the left coronary artery supplies the front part of the wall between the ventricles."],
      ["Sol karıncık kasılırken mitral kapak kapanır. Kapak tam kapanamazsa kanın bir kısmı sol kulakçığa döner ve akciğer toplardamarlarında basınç artabilir.", "The mitral valve closes when the left ventricle contracts. If it leaks, some blood returns to the left atrium and pressure may rise in the pulmonary veins."]
    ],
    question: ["Sol karıncık kasılırken sızdıran mitral kapaktan geçen kan ilk nereye ulaşır?", "When the left ventricle contracts, where does blood leaking through the mitral valve go first?"],
    options: [["Sol kulakçığa", "Left atrium"], ["Sağ karıncığa", "Right ventricle"], ["Akciğer atardamarına", "Pulmonary artery"]],
    answer: 0,
    why: ["Mitral kapağın iki yanında sol karıncık ve sol kulakçık vardır. Karıncığın aorta açılan diğer çıkışında aort kapağı bulunur.", "The mitral valve lies between the left ventricle and left atrium. The other outlet of the left ventricle leads through the aortic valve to the aorta."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy"
  },
  {
    id: "aorta",
    system: "circulation",
    name: ["Aort", "Aorta"],
    latin: "Aorta",
    steps: [
      ["Kalbin sol karıncığından çıkan aort vücudun en büyük atardamarıdır. Dalları başa, kollara, iç organlara ve bacaklara kan dağıtır.", "The aorta leaves the left ventricle and is the body's largest artery. Its branches supply the head, arms, internal organs and legs."],
      ["Çıkan aort yukarı uzanır. Aort yayı sola ve arkaya döner. İnen bölüm omurganın önünde göğüsten karına geçer ve çoğu kişide dördüncü bel omuru düzeyinde iki ortak iliak artere ayrılır.", "The ascending aorta rises, then the arch turns left and backward. The descending aorta runs in front of the spine into the abdomen and usually divides into the common iliac arteries at the fourth lumbar vertebra."],
      ["Yaydan genellikle önce brakiyosefalik gövde, sonra sol ortak şah damarı ve sol köprücük altı atardamarı çıkar. Sol rekürren laringeal sinir yayın altından dolanarak gırtlağa yükselir.", "The arch usually gives off the brachiocephalic trunk, left common carotid and left subclavian artery, in that order. The left recurrent laryngeal nerve loops below the arch on its way up to the larynx."],
      ["Aort yayı aşırı genişlediğinde komşu sinire baskı yapabilir. Sol ses kıvrımının hareketi azalırsa ses kısılabilir. Göğüsteki bir değişiklik böylece boyunda belirti verebilir.", "An enlarged aortic arch can compress the nearby nerve. Reduced movement of the left vocal fold may cause hoarseness. A change in the chest can thus affect the voice."]
    ],
    question: ["Tipik bir aort yayından doğrudan hangi damar çıkar?", "Which vessel usually arises directly from the aortic arch?"],
    options: [["Sağ köprücük altı atardamarı", "Right subclavian artery"], ["Sağ ortak şah damarı", "Right common carotid artery"], ["Sol ortak şah damarı", "Left common carotid artery"]],
    answer: 2,
    why: ["Sağdaki iki damar genellikle brakiyosefalik gövdeden ayrılır. Sol ortak şah damarı ise çoğunlukla yayın ikinci dalıdır.", "Both right-sided vessels usually branch from the brachiocephalic trunk. The left common carotid is usually the second branch of the arch."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways"
  },
  {
    id: "cava",
    system: "circulation",
    name: ["Üst ve alt ana toplardamar", "Superior and inferior venae cavae"],
    latin: "Vena cava superior et vena cava inferior",
    steps: [
      ["İki büyük toplardamar kanı vücuttan kalbin sağ kulakçığına getirir. Üstteki baş ve kollardan, alttaki karın ve bacaklardan kan toplar.", "Two large veins return blood from the body to the right atrium. The upper vein drains the head and arms. The lower vein drains the abdomen and legs."],
      ["Üst ana toplardamar iki brakiyosefalik toplardamarın birleşmesiyle oluşur. Alt ana toplardamar iki ortak iliak toplardamarın birleştiği yerden başlar ve aortun sağında yükselir.", "The superior vena cava forms where the two brachiocephalic veins join. The inferior vena cava begins at the union of the common iliac veins and rises to the right of the aorta."],
      ["Azigos toplardamarı göğüs duvarından kanı üst ana toplardamara taşır. Böbrek ve karaciğer toplardamarları alt ana toplardamara açılır. Alt ana toplardamar diyaframı yaklaşık sekizinci göğüs omuru düzeyinde geçer.", "The azygos vein drains the chest wall into the superior vena cava. Renal and hepatic veins empty into the inferior vena cava, which passes through the diaphragm near the eighth thoracic vertebra."],
      ["Üst ana toplardamar daralırsa kanın kalbe dönüşü zorlaşır. Yüz, boyun ve iki kolda şişme görülebilir. Bacaklardan gelen kan ayrı bir yol izler.", "Narrowing of the superior vena cava can hinder blood return and cause swelling in the face, neck and both arms. Blood from the legs takes a separate route."]
    ],
    question: ["Karaciğerden çıkan bir kan hücresi sağ kulakçığa varmadan hemen önce hangi damardadır?", "Which vessel carries a blood cell leaving the liver just before it enters the right atrium?"],
    options: [["Kapı toplardamarı", "Hepatic portal vein"], ["Alt ana toplardamar", "Inferior vena cava"], ["Üst ana toplardamar", "Superior vena cava"]],
    answer: 1,
    why: ["Kapı toplardamarı kanı karaciğere getirir. Karaciğer toplardamarları kanı oradan alt ana toplardamara boşaltır.", "The portal vein brings blood to the liver. The hepatic veins drain it into the inferior vena cava."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways"
  },
  {
    id: "carotid",
    system: "circulation",
    name: ["Ortak şah damarı", "Common carotid artery"],
    latin: "Carotis communis",
    steps: [
      ["Boynun iki yanında birer ortak şah damarı yukarı çıkar. Bu damarların dalları beyne, yüze ve başın dış kısmına kan taşır.", "A common carotid artery runs up each side of the neck. Its branches carry blood to the brain, face and scalp."],
      ["Ortak şah damarı, iç boyun toplardamarı ve vagus siniri aynı bağ dokusu kılıfında seyreder. Damar genellikle tiroit kıkırdağının üst kenarı hizasında iç ve dış şah damarına ayrılır.", "The common carotid, internal jugular vein and vagus nerve share a connective tissue sheath. The artery usually divides into internal and external carotids near the upper border of the thyroid cartilage."],
      ["İç şah damarı boyunda normalde dal vermeden kafatasına girer. Başlangıcındaki genişleme, karotis sinüsü, gerilmeyi algılar. Basınç bilgisi dokuzuncu kafa siniriyle beyin sapına gider.", "The internal carotid usually enters the skull without branching in the neck. The carotid sinus, a widening at its origin, senses stretch. Cranial nerve IX carries pressure signals to the brainstem."],
      ["Dallanma bölgesindeki bir plak iç şah damarını daraltabilir. Plaktan ayrılan parçacıklar, göz atardamarı bu damardan çıktığı için aynı taraftaki retinaya da ulaşabilir.", "A plaque at the bifurcation may narrow the internal carotid. Debris can reach the retina on that side because the ophthalmic artery branches from the internal carotid."]
    ],
    question: ["Karotis sinüsünden beyin sapına basınç bilgisini hangi sinir taşır?", "Which nerve carries pressure information from the carotid sinus to the brainstem?"],
    options: [["Dilaltı siniri, XII", "Hypoglossal nerve, XII"], ["Vagus siniri, X", "Vagus nerve, X"], ["Dil-yutak siniri, IX", "Glossopharyngeal nerve, IX"]],
    answer: 2,
    why: ["Karotis sinüsünün duyu dalı IX. sinire katılır. Aort yayından gelen benzer bilgi ise vagusla taşınır.", "The sensory branch of the carotid sinus joins cranial nerve IX. Similar signals from the aortic arch travel through the vagus."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways"
  },
  {
    id: "spleen",
    system: "lymph",
    name: ["Dalak", "Spleen"],
    latin: "Splen",
    steps: [
      ["Dalak sol kaburgaların altında, midenin yanında yer alır. Kandan yaşlı alyuvarları ayırır ve bağışıklık hücrelerinin kandaki yabancı maddeleri tanımasına yardım eder.", "The spleen lies under the left ribs beside the stomach. It removes old red blood cells and helps immune cells recognize foreign material in the blood."],
      ["Dalağın dış yüzü diyaframa dayanır. İç yüzdeki dalak kapısına pankreasın kuyruğu yaklaşır. Dalaktaki kırmızı pulpa kanı süzerken beyaz pulpa bağışıklık hücrelerini barındırır.", "The outer surface rests against the diaphragm. The pancreatic tail approaches the splenic hilum on the inner surface. Red pulp filters blood and white pulp houses immune cells."],
      ["Dalak atardamarı çölyak gövdeden çıkar ve pankreasın üst kenarı boyunca ilerler. Dalak toplardamarı pankreasın arkasında üst mezenterik toplardamarla birleşerek kapı toplardamarını oluşturur.", "The splenic artery branches from the celiac trunk and runs along the upper border of the pancreas. Behind the pancreas, the splenic vein joins the superior mesenteric vein to form the portal vein."],
      ["Bir alyuvar kırmızı pulpadaki dar aralıklardan geçebilmek için bükülür. Esnekliğini yitiren yaşlı hücreleri makrofajlar uzaklaştırır. Dalak çıkarıldığında kanda bazı hücre kalıntıları görülebilir.", "A red blood cell must bend to pass through narrow slits in the red pulp. Macrophages remove old, stiff cells. After spleen removal, certain cell remnants can persist in the blood."]
    ],
    question: ["Esnekliğini kaybeden alyuvarlar en çok hangi bölümde tutulur?", "Where are stiff red blood cells most likely to be trapped?"],
    options: [["Beyaz pulpa", "White pulp"], ["Dalak kapsülü", "Splenic capsule"], ["Kırmızı pulpa", "Red pulp"]],
    answer: 2,
    why: ["Kırmızı pulpanın kordonları ve damar boşlukları mekanik süzmeye katılır. Beyaz pulpada lenfositler kandaki antijenlere yanıt verir.", "The cords and sinuses of the red pulp form a physical filter. Lymphocytes in the white pulp respond to blood-borne antigens."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems"
  },
  {
    id: "thymus",
    system: "lymph",
    name: ["Timus", "Thymus"],
    latin: "Thymus",
    steps: [
      ["Timus göğüs kemiğinin arkasında, kalbin üst kısmının önünde yer alır. T hücresi adı verilen savunma hücreleri burada olgunlaşır.", "The thymus sits behind the breastbone, in front of the upper part of the heart. Immune cells called T cells mature here."],
      ["İki lobu küçük bölmelere ayrılır. Her bölmenin dışındaki korteks hücreden zengin olduğu için mikroskopta koyu görünür. Ortadaki medulla daha açık renktedir.", "Two lobes are divided into small lobules. The outer cortex of each lobule looks dark under a microscope because cells are tightly packed. The central medulla looks lighter."],
      ["Kemik iliğinden gelen öncü hücreler kan yoluyla timusa ulaşır. Timusu iç göğüs ve alt tiroit atardamarlarının dalları besler. Gelişen hücreler korteksten medullaya doğru ilerler.", "Precursor cells arrive from bone marrow through the blood. The thymus receives branches of the internal thoracic and inferior thyroid arteries. Developing cells move from cortex toward medulla."],
      ["Kortekste kendi hücrelerinin sunduğu işaretleri tanıyabilen hücreler seçilir. Medullada vücudun kendi yapılarına aşırı tepki verenlerin çoğu elenir. Timus doğuştan gelişmezse T hücrelerinin sayısı çok düşük olabilir.", "In the cortex, cells that can recognize the body's own antigen-presenting molecules survive. In the medulla, many cells that react too strongly to self are removed. An absent thymus at birth can lead to very low T cell counts."]
    ],
    question: ["Timusun koyu dış bölgesinden açık renkli merkeze ilerleyen bir hücre hangi sırayı izler?", "Which route does a cell follow from the darker outer region toward the pale center of a thymic lobule?"],
    options: [["Korteksten medullaya", "Cortex to medulla"], ["Medulladan kortekse", "Medulla to cortex"], ["Beyaz pulpadan kırmızı pulpaya", "White pulp to red pulp"]],
    answer: 0,
    why: ["Korteks dışta, medulla içtedir. Kırmızı ve beyaz pulpa ise dalağın bölümleridir.", "The cortex surrounds the medulla. Red and white pulp are regions of the spleen."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems"
  },
  {
    id: "nodes",
    system: "lymph",
    name: ["Lenf düğümleri", "Lymph nodes"],
    latin: "Nodi lymphoidei",
    steps: [
      ["Boyunda, koltuk altında ve kasıkta kümelenen küçük lenf düğümleri, dokulardan dönen ve lenf denen sıvıyı süzer.", "Small lymph nodes cluster in the neck, armpits and groin. They filter lymph, the fluid returning from tissues."],
      ["Bağ dokusundan bir kapsül düğümü sarar. Kapsülün altındaki kortekste B hücreleri, daha derindeki parakortekste T hücreleri yoğunlaşır. İçteki medullada sıvının geçtiği boşluklar bulunur.", "A connective tissue capsule encloses the node. B cells cluster in the outer cortex and T cells in the deeper paracortex. Fluid passes through channels in the inner medulla."],
      ["Birden çok getirici lenf damarı dışbükey yüzden girer. Lenf önce kapsül altındaki boşluğa akar. Götürücü damar, atardamar ve toplardamarın bulunduğu çentikli kapıdan çıkar.", "Several afferent lymphatic vessels enter the convex surface. Lymph first flows into a space below the capsule. The efferent vessel leaves through the indented hilum alongside the blood vessels."],
      ["Boğazdaki bir enfeksiyonda boyundaki düğümler büyüyebilir. Yakın dokulardan gelen lenf yabancı maddeleri buraya taşır ve bunlara yanıt veren hücreler çoğalır.", "A throat infection can enlarge neck nodes. Lymph from nearby tissues delivers foreign material, and cells responding to it multiply."]
    ],
    question: ["Lenf, getirici damardan düğüme geçince önce hangi boşluğa girer?", "Which space does lymph enter first after arriving through an afferent vessel?"],
    options: [["Kapsül altı sinüsü", "Subcapsular sinus"], ["Düğüm kapısındaki toplardamar", "Vein at the hilum"], ["Medulla sinüsü", "Medullary sinus"]],
    answer: 0,
    why: ["Lenf dış yüzeyden kapsülün hemen altına ulaşır. Daha sonra derindeki sinüslere ve çıkış damarına yönelir.", "Lymph reaches the space just under the capsule first. It then travels through deeper sinuses to the outgoing vessel."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems"
  },
  {
    id: "nose",
    system: "respiratory",
    name: ["Burun", "Nose"],
    latin: "Nasus",
    steps: [
      ["Burun havayı ısıtır, nemlendirir ve kokuları algılamana yardım eder. Burun boşluğu ağzın üstünde ve gözlerin arasında uzanır.", "Your nose warms and moistens the air and helps you smell. The nasal cavity extends above the mouth and between the eyes."],
      ["Ortadaki bölme, septum, iki tarafı ayırır. Yan duvardaki kıvrımlı kemik çıkıntılara konka denir. Hava bu çıkıntıların altındaki geçitlerden arkaya, genze ulaşır.", "The nasal septum separates the two sides. Curved bony shelves called conchae project from the side walls. Air moves through passages beneath them toward the nasopharynx."],
      ["Koku lifleri tavandaki kalbursu kemikten geçer. Burun içindeki dokunma duyusunu üçüz sinirin dalları taşır. Bölmenin ön alt kısmında birkaç atardamarın ince dalları birleşir.", "Olfactory fibers pass through the cribriform plate in the roof. Branches of the trigeminal nerve carry touch from the nasal lining. Small branches of several arteries meet low on the front of the septum."],
      ["Septumun önündeki bu yüzeysel damar ağına Kiesselbach alanı denir. Kuruluk veya hafif bir tahriş buradaki ince örtüyü zedeleyerek burun kanamasına yol açabilir.", "This superficial vascular network is called Kiesselbach's area. Dryness or minor irritation can damage the thin lining here and cause a nosebleed."]
    ],
    question: ["Sık görülen ön burun kanamalarındaki damar ağı nerede bulunur?", "Where is the vascular network involved in many anterior nosebleeds?"],
    options: [["Septumun ön alt kısmında", "Lower front of the septum"], ["Arkada geniz girişinde", "Posterior opening into the nasopharynx"], ["Burun boşluğunun tavanında", "Roof of the nasal cavity"]],
    answer: 0,
    why: ["Kiesselbach alanı septumun önünde yüzeye yakındır. Tavanda ise koku liflerinin geçtiği küçük delikler yer alır.", "Kiesselbach's area lies near the surface of the anterior septum. The roof contains the small openings for olfactory fibers."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system"
  },
  {
    id: "larynx",
    system: "respiratory",
    name: ["Gırtlak", "Larynx"],
    latin: "Larynx",
    steps: [
      ["Boynunun önündeki gırtlak havayı soluk borusuna geçirir. İçindeki iki ses kıvrımı titreşince ses çıkar.", "The larynx at the front of your neck passes air into the windpipe. Two vocal folds vibrate inside it to produce sound."],
      ["Gırtlak yutağın önünde bulunur. Önde kalkan biçimli tiroit kıkırdağı, altta halka biçimli krikoit kıkırdak vardır. Ses kıvrımlarının arka uçları hareketli aritenoit kıkırdaklara tutunur.", "The larynx lies in front of the pharynx. The shield-shaped thyroid cartilage sits in front and the ring-shaped cricoid below. The vocal folds attach behind to movable arytenoid cartilages."],
      ["Vagusun rekürren laringeal dalı iç kasların çoğunu çalıştırır. Ses kıvrımlarını geren krikotiroid kasın siniri ise üst laringeal sinirin dış dalıdır.", "The recurrent laryngeal branch of the vagus supplies most intrinsic muscles. The cricothyroid muscle tightens the vocal folds and receives the external branch of the superior laryngeal nerve."],
      ["Krikotiroid kas ses kıvrımlarını uzatıp gererek daha tiz ses çıkarmayı kolaylaştırır. Bu kasın siniri zedelenirse konuşurken yüksek notalara çıkmak zorlaşabilir.", "The cricothyroid lengthens and tightens the folds to raise pitch. Damage to its nerve can make high notes difficult to reach."]
    ],
    question: ["Ses kıvrımlarını geren krikotiroid kasına hangi dal gider?", "Which branch supplies the cricothyroid muscle that tenses the vocal folds?"],
    options: [["Rekürren laringeal sinir", "Recurrent laryngeal nerve"], ["Üst laringeal sinirin dış dalı", "External laryngeal branch"], ["Üst laringeal sinirin iç dalı", "Internal laryngeal branch"]],
    answer: 1,
    why: ["Dış dal krikotiroid kasa hareket komutu verir. İç dal daha çok ses kıvrımlarının üstünden duyu taşır.", "The external branch drives the cricothyroid. The internal branch mainly carries sensation from above the vocal folds."],
    source: "https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/nerve-tables/nerves-of-the-head-and-neck/"
  },
  {
    id: "trachea",
    system: "respiratory",
    name: ["Soluk borusu", "Trachea"],
    latin: "Trachea",
    steps: [
      ["Soluk borusu boyundan göğse iner. Havanın gırtlaktan sağ ve sol akciğere giden yollara ulaşmasını sağlar.", "The trachea runs from the neck into the chest. It carries air from the larynx toward the two lungs."],
      ["Yemek borusu hemen arkasındadır. C biçimli kıkırdakların açık uçlarını arkada düz kas birleştirir. Soluk borusunun iki ana bronşa ayrıldığı iç çıkıntıya karina denir.", "The esophagus lies immediately behind it. Smooth muscle bridges the open ends of C-shaped cartilage rings at the back. The internal ridge where the trachea divides into two main bronchi is the carina."],
      ["Karina erişkinde genellikle göğüs kemiği açısı düzeyindedir. Vagusun duyu dalları bu duyarlı bölgeden öksürük refleksini başlatabilen sinyaller taşır. Sağ ana bronş çoğu erişkinde daha dik ve geniştir.", "In adults the carina usually lies near the sternal angle. Sensory branches of the vagus carry signals from this sensitive area that can trigger coughing. The right main bronchus is usually wider and more vertical."],
      ["Solukla içeri kaçan küçük bir parçacık karinanın ötesine geçerse erişkinlerde sağ bronşa daha sık yönelir. Vücudun konumu da parçacığın nerede duracağını etkiler.", "An inhaled particle that passes the carina is more likely to enter the right bronchus in an adult. Body position also affects where it settles."]
    ],
    question: ["Yutulan bir lokma yemek borusunu genişletirken soluk borusunun hangi bölümü buna yer açar?", "Which part of the trachea makes room as a swallowed bite expands the esophagus?"],
    options: [["Öndeki sert kıkırdak", "Rigid anterior cartilage"], ["Karinanın ön kenarı", "Front edge of the carina"], ["Esnek arka duvar", "Flexible posterior wall"]],
    answer: 2,
    why: ["Kıkırdak halkalar arkada açıktır. Aradaki kaslı duvar esneyerek arkasındaki yemek borusuna yer bırakır.", "The cartilage rings are open at the back. The muscular wall between their ends can yield to the esophagus behind it."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system"
  },
  {
    id: "lungs",
    system: "respiratory",
    name: ["Akciğerler", "Lungs"],
    latin: "Pulmones",
    steps: [
      ["Göğsünün iki yanındaki akciğerlerde hava ile kan birbirine çok yaklaşır. Küçük hava keseciklerinde oksijen kana, karbondioksit havaya geçer.", "Inside the lungs on either side of your chest, air comes close to blood. In tiny air sacs, oxygen passes into the blood and carbon dioxide into the air."],
      ["Sağ akciğerde üç, solda iki lob vardır. Sol akciğerin ön kenarı kalbe yer açar. Her akciğeri saran iç plevra ile göğüs duvarını döşeyen dış plevra arasında ince bir sıvı tabakası bulunur.", "The right lung has three lobes and the left has two. A notch in the left lung makes room for the heart. A thin layer of fluid separates the pleura covering the lung from the pleura lining the chest wall."],
      ["Akciğerin iç yüzündeki kapıdan bronşlar ve damarlar geçer. Akciğer atardamarı sağ karıncıktan gelen kanı alveollerin çevresine dağıtır. Akciğer toplardamarları oksijen alan kanı sol kulakçığa taşır.", "Bronchi and vessels pass through the hilum on the inner surface. Pulmonary arteries distribute blood from the right ventricle to capillaries around the alveoli. Pulmonary veins carry oxygenated blood to the left atrium."],
      ["İki plevra yaprağı arasına hava girerse akciğer göğüs duvarının hareketini izleyemeyebilir. Akciğerin esnek dokusu içe çekilir. Bu duruma pnömotoraks denir.", "If air enters the space between the pleural layers, the lung may no longer follow the chest wall. Elastic recoil pulls it inward. This condition is called pneumothorax."]
    ],
    question: ["Pnömotoraksta hava hangi aralıkta birikir?", "Where does air collect in a pneumothorax?"],
    options: [["Ana bronşların içinde", "Inside the main bronchi"], ["Alveollerin içinde", "Within alveoli"], ["İki plevra yaprağı arasında", "Between the pleural layers"]],
    answer: 2,
    why: ["Alveol ve bronşlar doğal hava yollarıdır. Plevra aralığında normalde yalnızca ince bir sıvı filmi vardır.", "Alveoli and bronchi normally contain air. The pleural space normally holds only a thin film of fluid."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-2-the-lungs"
  },
  {
    id: "mouth",
    system: "digestive",
    name: ["Ağız boşluğu", "Oral cavity"],
    latin: "Cavitas oris",
    steps: [
      ["Ağız boşluğu dudaklardan yutağa uzanır. Dişler lokmayı küçültür. Dil onu tükürükle karıştırır ve yutacağın zaman geriye iter.", "The oral cavity extends from the lips to the pharynx. Teeth break food into smaller pieces. The tongue mixes them with saliva and pushes the food back when you swallow."],
      ["Dudaklarla dişlerin arasındaki boşluk ağız girişidir. Dişlerin iç yanında asıl ağız boşluğu bulunur. Sert damak tavanın önünü, hareketli yumuşak damak arkasını oluşturur.", "The space between the lips and teeth is the oral vestibule. The oral cavity proper lies inside the dental arches. The hard palate forms the front of its roof and the movable soft palate forms the back."],
      ["Dilin ön üçte ikisinde dokunma ve sıcaklık duyusunu üçüz sinirin dil dalı taşır. Bu bölgedeki tat liflerinin çoğu aynı dala katılan korda timpaniyle yüz sinirine ulaşır. Dil atardamarı dış şah damarından çıkar.", "The lingual branch of the trigeminal nerve carries touch and temperature from the front two-thirds of the tongue. Most taste fibers here travel with it, then follow the chorda tympani to the facial nerve. The lingual artery arises from the external carotid."],
      ["Tat ve dokunma lifleri yolun bir bölümünü birlikte geçer. Alt yirmilik dişin yakınında dil siniri zedelenirse aynı tarafta hem uyuşma hem tat değişikliği olabilir.", "Taste and touch fibers share part of their route. Injury to the lingual nerve near a lower wisdom tooth can alter both touch and taste on that side."]
    ],
    question: ["Dilin ön bölümünde tat azaldı ama dokunma korunuyor. Yalnızca hangi dalın etkilenmesi buna uyabilir?", "Taste has diminished at the front of the tongue but touch is intact. An isolated change in which branch could explain this?"],
    options: [["Korda timpani", "Chorda tympani"], ["Alt diş siniri", "Inferior alveolar nerve"], ["Dilaltı siniri", "Hypoglossal nerve"]],
    answer: 0,
    why: ["Korda timpani tat liflerini taşır. Genel duyu lifleri dil sinirinden üçüz sinire döner. Dilaltı siniri ise başlıca hareketi sağlar.", "The chorda tympani carries taste fibers. General sensory fibers return through the lingual nerve to the trigeminal nerve. The hypoglossal nerve mainly controls movement."],
    source: "https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/nerve-tables/nerves-of-the-head-and-neck/"
  },
  {
    id: "pharynx",
    system: "digestive",
    name: ["Yutak", "Pharynx"],
    latin: "Pharynx",
    steps: [
      ["Burnunun ve ağzının arkasında kaslı bir geçit vardır. Yutak, havayı gırtlağa ve lokmayı yemek borusuna yönlendirir.", "A muscular passage lies behind your nose and mouth. This pharynx guides air toward the larynx and food toward the esophagus."],
      ["En üstte burun boşluğunun arkasında nazofarenks, ortada ağzın arkasında orofarenks, altta gırtlağın arkasında laringofarenks yer alır. Yumuşak damak yutarken kalkıp geniz yolunu kapatır.", "The nasopharynx sits behind the nose, the oropharynx behind the mouth and the laryngopharynx behind the larynx. The soft palate lifts during swallowing to close the route into the nasopharynx."],
      ["Dil-yutak siniri orofarenksten duyu taşır. Vagus siniri yutak ağı üzerinden daraltıcı kasları çalıştırır. Bu kaslar sırayla kasılarak lokmayı aşağı iter.", "The glossopharyngeal nerve carries sensation from the oropharynx. The vagus drives the constrictor muscles through the pharyngeal plexus. These muscles contract in sequence to push food down."],
      ["Yumuşak damak yutarken yeterince yükselemezse içilen sıvı burun boşluğuna kaçabilir. Bu durum lokmanın aşağı ilerlemesiyle geniz yolunun kapanmasının ayrı hareketler olduğunu gösterir.", "If the soft palate fails to rise enough during swallowing, liquid may enter the nose. Pushing food down and sealing off the nasal passage are separate actions."]
    ],
    question: ["Bir yudum suyun genze kaçmasını hangi hareket engeller?", "Which movement keeps a sip of water out of the nasopharynx?"],
    options: [["Ses kıvrımlarının kapanması", "Closure of the vocal folds"], ["Dil ucunun aşağı inmesi", "Lowering of the tongue tip"], ["Yumuşak damağın yükselmesi", "Elevation of the soft palate"]],
    answer: 2,
    why: ["Yumuşak damak arka yutak duvarına yaklaşarak üst geçidi kapatır. Ses kıvrımları daha aşağıda hava yolunu korur.", "The soft palate approaches the back wall of the pharynx to seal the upper passage. The vocal folds protect the airway farther down."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-3-the-mouth-pharynx-and-esophagus"
  },
  {
    id: "esophagus",
    system: "digestive",
    name: ["Yemek borusu", "Esophagus"],
    latin: "Oesophagus",
    steps: [
      ["Yemek borusu yutakla mideyi birleştiren kaslı bir tüptür. Duvarında ilerleyen kasılma dalgası lokmayı mideye doğru taşır.", "The esophagus is a muscular tube linking the pharynx and stomach. A wave of contractions along its wall pushes food toward the stomach."],
      ["Boyunda soluk borusunun arkasında başlar. Göğüste sol kulakçığın arkasından geçer. Yaklaşık onuncu göğüs omuru hizasında diyaframdaki açıklıktan karına girer.", "It starts behind the trachea in the neck. In the chest it passes behind the left atrium. It enters the abdomen through a gap in the diaphragm near the tenth thoracic vertebra."],
      ["Üstte çizgili kas, ortada iki kas türü, altta düz kas bulunur. Vagus dalları yemek borusunu sarar. Duvar içindeki miyenterik sinir ağı alttaki düz kasların kasılma ve gevşemesini eşleştirir.", "Skeletal muscle at the top gives way to mixed muscle, then smooth muscle below. Vagal branches surround the esophagus. The myenteric plexus within its wall coordinates contraction and relaxation of the lower smooth muscle."],
      ["Akalazyada duvar içindeki gevşetici sinir hücreleri azalır. Yutma sırasında alt kapı yeterince açılmaz ve düzenli kasılma dalgası kaybolur. Bu yüzden hem sıvı hem katı gıdalar takılabilir.", "In achalasia, inhibitory neurons in the wall are lost. The lower sphincter fails to relax properly during swallowing and coordinated waves are lost. Both liquids and solids may stick."]
    ],
    question: ["Yemek borusundan yapılan bir kalp ultrasonunda hangi kalp odacığı özellikle yakındır?", "Which heart chamber lies especially close to an ultrasound probe in the esophagus?"],
    options: [["Sağ karıncık", "Right ventricle"], ["Sol kulakçık", "Left atrium"], ["Sol karıncığın ucu", "Apex of the left ventricle"]],
    answer: 1,
    why: ["Sol kulakçık kalbin arka yüzünün büyük kısmını oluşturur. Yemek borusu hemen arkasından geçer.", "The left atrium forms much of the back of the heart. The esophagus runs immediately behind it."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-3-the-mouth-pharynx-and-esophagus"
  },
  {
    id: "stomach",
    system: "digestive",
    name: ["Mide", "Stomach"],
    latin: "Gaster",
    steps: [
      ["Mide üst karında, çoğunlukla solda bulunan kaslı bir kesedir. Yediğin lokmaları bir süre tutar ve mide sıvısıyla karıştırır.", "The stomach is a muscular sac in the upper abdomen, mostly on the left. It stores food for a while and mixes it with gastric juice."],
      ["Yemek borusu midenin kardiya bölümüne açılır. Üstte kubbe biçimli fundus, ortada gövde, çıkışta antrum ve pilor vardır. Midenin arkasında küçük bir karın zarı boşluğu ve pankreas yer alır.", "The esophagus enters at the cardia. Above is the dome-shaped fundus, then the body and the outlet region with its antrum and pylorus. The lesser sac and pancreas lie behind the stomach."],
      ["Küçük eğrilik boyunca sağ ve sol gastrik arterler, büyük eğrilik boyunca gastro-omental arterler uzanır. Vagus sinirinin dalları mide kaslarının hareketine ve salgıya katılır.", "The right and left gastric arteries run along the lesser curvature. The gastro-omental arteries follow the greater curvature. Vagal branches help regulate muscle activity and secretion."],
      ["Mide çıkışındaki halka kas pilorun açıklığını ayarlar. Bazı bebeklerde bu kas kalınlaşır ve besinler ince bağırsağa zor geçer. Safra daha ileride katıldığı için kusmukta genellikle safra bulunmaz.", "A ring of muscle controls the pyloric opening. In some infants this muscle thickens, blocking passage into the small intestine. Vomit usually contains no bile because bile enters farther downstream."]
    ],
    question: ["Mideden çıkan karışım piloru geçince ilk hangi bölüme ulaşır?", "Which region receives stomach contents immediately after they cross the pylorus?"],
    options: [["Kardiya", "Cardia"], ["Onikiparmak bağırsağı", "Duodenum"], ["Jejunum", "Jejunum"]],
    answer: 1,
    why: ["Pilor midenin onikiparmak bağırsağına açıldığı yerdir. Jejunum onikiparmak bağırsağından sonra gelir.", "The pylorus opens into the duodenum. The jejunum follows the duodenum."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-4-the-stomach"
  },
  {
    id: "liver",
    system: "digestive",
    name: ["Karaciğer", "Liver"],
    latin: "Hepar",
    steps: [
      ["Karaciğer sağ kaburgaların altında, diyaframın hemen aşağısındadır. Bağırsaktan gelen besinleri işler ve yağların sindirimine yardım eden safrayı üretir.", "The liver sits under the right ribs just below the diaphragm. It processes nutrients arriving from the intestine and makes bile to help digest fats."],
      ["Üst yüzü diyaframa uyar. Alt yüzünde safra kesesinin yatağı ve karaciğer kapısı bulunur. İşlevsel olarak karaciğer ayrı damar ve safra kanalı dallarıyla ilişkili sekiz bölüme ayrılır.", "Its upper surface fits the diaphragm. Its underside bears the gallbladder bed and porta hepatis. The liver has eight functional segments, each associated with its own branches of vessels and bile ducts."],
      ["Kapı toplardamarı bağırsaktan besin taşır. Karaciğer atardamarı oksijence zengin kan getirir. Bu kanlar sinüzoit denen küçük kanallarda karışır. Kan merkezî toplardamarlara, ardından karaciğer toplardamarlarıyla alt ana toplardamara gider.", "The portal vein brings nutrients from the gut and the hepatic artery supplies oxygen-rich blood. They mix in channels called sinusoids. Blood flows to central veins and then through hepatic veins to the inferior vena cava."],
      ["Karaciğerde yaygın nedbe dokusu kanın sinüzoitlerden geçişini zorlaştırabilir. Kapı toplardamarında yükselen basınç, yemek borusunun alt ucundaki bağlantı damarlarını genişletebilir.", "Extensive scarring can hinder blood flow through the sinusoids. Rising portal pressure can enlarge connecting veins at the lower end of the esophagus."]
    ],
    question: ["Bağırsaktan emilen glikozu karaciğere getiren ana damar hangisidir?", "Which main vessel brings glucose absorbed in the intestine to the liver?"],
    options: [["Kapı toplardamarı", "Hepatic portal vein"], ["Karaciğer toplardamarı", "Hepatic vein"], ["Karaciğer atardamarı", "Hepatic artery"]],
    answer: 0,
    why: ["Bağırsaklardan toplanan venöz kan karaciğere kapı toplardamarıyla girer. Karaciğer toplardamarları bu organdan çıkan kanı taşır.", "Venous blood from the intestine reaches the liver through the portal vein. Hepatic veins carry blood away from the liver."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder"
  },
  {
    id: "gallbladder",
    system: "digestive",
    name: ["Safra kesesi", "Gallbladder"],
    latin: "Vesica biliaris",
    steps: [
      ["Safra kesesi karaciğerin altına tutunan küçük bir kesedir. Karaciğerin yaptığı safrayı öğünler arasında depolar ve suyunun bir kısmını emerek yoğunlaştırır.", "The gallbladder is a small sac tucked under the liver. Between meals it stores bile made by the liver and concentrates it by absorbing water."],
      ["Yuvarlak uç fundus, geniş orta bölüm gövde, dar uç boyun adını alır. Boyundan çıkan sistik kanal ortak karaciğer kanalıyla birleşerek ana safra kanalını, yani koledoku, oluşturur.", "The rounded end is the fundus, the wide middle is the body and the narrow end is the neck. The cystic duct leaves the neck and joins the common hepatic duct to form the common bile duct."],
      ["Sistik arter çoğu kişide sağ karaciğer atardamarından çıkar. Yağlı bir öğünden sonra kese kasıldığında safra sistik kanaldan koledoka ve oradan onikiparmak bağırsağına gider.", "The cystic artery usually arises from the right hepatic artery. When the sac contracts after a fatty meal, bile passes through the cystic duct into the common bile duct and on to the duodenum."],
      ["Yalnızca sistik kanalı kapatan bir taş kesenin boşalmasını engeller. Taş koledoku kapatırsa karaciğerden gelen safra da bağırsağa ulaşamaz ve sarılık gelişebilir.", "A stone blocking only the cystic duct prevents the gallbladder from emptying. A stone in the common bile duct can also block bile from the liver and lead to jaundice."]
    ],
    question: ["Hangi kanaldaki tam tıkanıklık hem keseden hem karaciğerden gelen safrayı durdurur?", "A complete blockage of which duct stops bile arriving from both the liver and gallbladder?"],
    options: [["Koledok", "Common bile duct"], ["Sistik kanal", "Cystic duct"], ["Sağ karaciğer kanalı", "Right hepatic duct"]],
    answer: 0,
    why: ["Koledok birleşmenin sonrasında yer alır. Sistik kanal tek başına tıkanırsa karaciğerden bağırsağa giden yol açık kalabilir.", "The common bile duct is downstream of the junction. A blockage confined to the cystic duct can leave the liver-to-intestine route open."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder"
  },
  {
    id: "pancreas",
    system: "digestive",
    name: ["Pankreas", "Pancreas"],
    latin: "Pancreas",
    steps: [
      ["Pankreas midenin arkasında uzanır. Yediklerini parçalayan enzimleri bağırsağa yollar. İnsülin gibi hormonları ise kana verir.", "The pancreas lies behind the stomach. It sends digestive enzymes to the intestine and releases hormones such as insulin into the blood."],
      ["Baş bölümü onikiparmak bağırsağının C biçimli kıvrımına oturur. Boyun ve gövde sola doğru uzanır. Kuyruk dalağın kapısına yaklaşır. Ana pankreas kanalı bez boyunca ilerler.", "Its head fits in the C-shaped curve of the duodenum. The neck and body extend leftward. The tail approaches the splenic hilum. The main pancreatic duct runs the length of the gland."],
      ["Pankreas başını üst ve alt pankreatikoduodenal arterlerin oluşturduğu damar yayları besler. Ana pankreas kanalı genellikle koledokla birleşir ve onikiparmak bağırsağının ikinci bölümüne açılır.", "Arches of the superior and inferior pancreaticoduodenal arteries supply the head. The main pancreatic duct usually joins the common bile duct and opens into the second part of the duodenum."],
      ["Koledok pankreas başının arkasından veya içinden geçer. Bu bölgede büyüyen bir kitle kanalı sıkıştırarak safra akımını azaltabilir ve sarılığa neden olabilir.", "The common bile duct passes behind or through the head of the pancreas. A mass growing here can compress the duct, reduce bile flow and cause jaundice."]
    ],
    question: ["Dalağın kapısına en yakın pankreas bölümü hangisidir?", "Which part of the pancreas lies closest to the splenic hilum?"],
    options: [["Baş", "Head"], ["Boyun", "Neck"], ["Kuyruk", "Tail"]],
    answer: 2,
    why: ["Pankreasın ince sol ucu kuyruğudur. Baş ise sağda onikiparmak bağırsağının kıvrımında bulunur.", "The narrow left end is the tail. The head sits on the right within the curve of the duodenum."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder"
  },
  {
    id: "smallintestine",
    system: "digestive",
    name: ["İnce bağırsak", "Small intestine"],
    latin: "Intestinum tenue",
    steps: [
      ["Mide ile kalın bağırsak arasında kıvrılan bu uzun tüp, yediklerinin içindeki besinlerin çoğunu kana veya lenfe geçirir.", "This long, folded tube runs from the stomach to the large intestine. It transfers most nutrients from food into blood or lymph."],
      ["Önce onikiparmak bağırsağı, sonra jejunum ve ileum gelir. Jejunum ve ileumu karın arka duvarına asan iki yapraklı zara mezenter denir. İç yüzeydeki parmak biçimli villuslar emilim alanını artırır.", "The duodenum leads into the jejunum and then the ileum. A double layer of tissue called the mesentery suspends the jejunum and ileum from the back of the abdomen. Fingerlike villi increase the surface for absorption."],
      ["Üst mezenterik arterin dalları mezenter içinde ilerleyerek jejunum ve ileumu besler. Villusların kan kılcalları şekerleri alır. Uzun zincirli yağların çoğu ise parçacıklara paketlenip merkezdeki lenf kılcalına girer.", "Branches of the superior mesenteric artery run through the mesentery to supply the jejunum and ileum. Blood capillaries in villi take up sugars. Most long-chain fats are packaged into particles and enter the central lymphatic capillary."],
      ["İleumun son bölümü safra tuzlarını ve taşıyıcı proteine bağlanmış B12 vitaminini emer. Bu bölümün geniş ölçüde kaybı zamanla B12 eksikliğine ve yağ emiliminde güçlüğe yol açabilir.", "The end of the ileum absorbs bile salts and vitamin B12 bound to intrinsic factor. Losing much of this segment can eventually cause B12 deficiency and poor fat absorption."]
    ],
    question: ["B12 vitamininin taşıyıcı proteiniyle emildiği başlıca yer hangisidir?", "Where is most vitamin B12 bound to intrinsic factor absorbed?"],
    options: [["Onikiparmak bağırsağının başlangıcı", "First part of the duodenum"], ["Jejunumun ortası", "Mid-jejunum"], ["İleumun son kısmı", "Terminal ileum"]],
    answer: 2,
    why: ["Taşıyıcı protein midede yapılır. B12 ile oluşturduğu kompleksi tanıyan alıcılar ise özellikle son ileumdadır.", "The stomach makes intrinsic factor. Receptors that recognize its complex with B12 are concentrated in the terminal ileum."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines"
  },
  {
    id: "colon",
    system: "digestive",
    name: ["Kolon", "Colon"],
    latin: "Colon",
    steps: [
      ["Kolon ince bağırsak kıvrımlarını çevreler. İçeriğindeki suyun ve tuzların bir kısmını geri alır, dışkıyı rektuma doğru taşır.", "The colon frames the loops of small intestine. It recovers some of the remaining water and salts and moves stool toward the rectum."],
      ["Çıkan kolon sağdan yukarı uzanır. Enine kolon karnı geçer, inen kolon soldan aşağı iner. S biçimli sigmoid kolon rektumla birleşir. Dış yüzeyde üç uzun kas şeridi ve kese biçimli kabarıklıklar görülür.", "The ascending colon runs up the right side. The transverse colon crosses the abdomen and the descending colon runs down the left. The S-shaped sigmoid joins the rectum. Three muscle bands and pouchlike bulges mark the outer surface."],
      ["Üst mezenterik arter çıkan kolonu ve enine kolonun yaklaşık ilk üçte ikisini besler. Kalan kısmın ana kaynağı alt mezenterik arterdir. İki sistemin dalları kolon kenarında bağlantı kurar.", "The superior mesenteric artery supplies the ascending colon and roughly the first two-thirds of the transverse colon. The inferior mesenteric artery supplies most of the rest. Their branches connect along the colonic margin."],
      ["Dalak yakınındaki sol kıvrım iki damar alanının sınırındadır. Bağlantı dalları yetersizse kan basıncı çok düştüğünde bu bölge oksijensiz kalmaya daha yatkın olabilir.", "The left bend near the spleen lies at a boundary between arterial territories. If connecting branches are small, this region may receive too little oxygen when blood pressure falls sharply."]
    ],
    question: ["Hangi kıvrım iki mezenterik atardamarın besleme alanları arasındaki sınıra yakındır?", "Which bend is near the boundary between the territories of the two mesenteric arteries?"],
    options: [["İleum ile çekumun birleşimi", "Ileocecal junction"], ["Sol, dalak kıvrımı", "Left splenic flexure"], ["Sağ, karaciğer kıvrımı", "Right hepatic flexure"]],
    answer: 1,
    why: ["Sol kıvrımda üst mezenterik arterin orta kolik dalı ile alt mezenterik arterin sol kolik dalının beslediği alanlar buluşur.", "At the left flexure, the territories of the middle colic branch of the superior mesenteric artery and the left colic branch of the inferior mesenteric artery meet."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines"
  },
  {
    id: "rectum",
    system: "digestive",
    name: ["Rektum", "Rectum"],
    latin: "Rectum",
    steps: [
      ["Rektum kalın bağırsağın leğen kemiği içindeki son deposudur. Dışkı biriktiğinde duvarı gerilir ve tuvalet ihtiyacını hissedersin.", "The rectum is the final storage chamber of the large intestine in the pelvis. As stool accumulates, its wall stretches and you feel the urge to empty it."],
      ["Sigmoid kolon yaklaşık üçüncü sakral omur düzeyinde rektuma geçer. Rektum sakrumun önündeki eğriyi izler. Geniş alt bölümüne ampulla denir. Bunun aşağısında anal kanal başlar.", "The sigmoid colon becomes the rectum near the third sacral vertebra. The rectum follows the curve in front of the sacrum. Its widened lower part is the ampulla. The anal canal starts below it."],
      ["Üst rektal arter alt mezenterik arterin devamıdır. Sakral omuriliğin S2–S4 bölümlerinden gelen pelvik splanknik sinirler rektumun kasılmasına yardım eder. Dış anal büzücü kas ise pudendal sinirden istemli komut alır.", "The superior rectal artery continues from the inferior mesenteric artery. Pelvic splanchnic nerves from S2–S4 help the rectum contract. The external anal sphincter receives voluntary motor signals through the pudendal nerve."],
      ["Puborektalis kası bağırsak çıkışını bir askı gibi sararak rektumla anal kanal arasında açı oluşturur. Dışkılama sırasında bu kas yeterince gevşemezse çıkış zorlaşabilir.", "The puborectalis muscle forms a sling that creates an angle between the rectum and anal canal. Incomplete relaxation during a bowel movement can make emptying difficult."]
    ],
    question: ["Rektumla anal kanal arasındaki açı hangi kas gevşeyince daha düz hâle gelir?", "Relaxation of which muscle helps straighten the angle between the rectum and anal canal?"],
    options: [["Karın düz kası", "Rectus abdominis"], ["Puborektalis kası", "Puborectalis"], ["İç anal büzücü", "Internal anal sphincter"]],
    answer: 1,
    why: ["Puborektalis birleşim yerini öne çeker. Gevşediğinde bu çekiş azalır ve dışkının geçeceği yol düzleşir.", "Puborectalis pulls the junction forward. When it relaxes, the pull eases and the passage becomes straighter."],
    source: "https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/viscera-tables/visceral-structures-of-the-pelvis-and-perineum/"
  },
  {
    id: "kidneys",
    system: "urinary",
    name: ["Böbrekler", "Kidneys"],
    latin: "Ren",
    steps: [
      ["Böbrekler omurganın iki yanında, karnının arkasına doğru yer alır. Kanı süzer, gerekli su ve maddeleri geri alır, kalan sıvıyı idrar olarak gönderir.", "The kidneys sit toward the back of the abdomen on either side of the spine. They filter blood, reclaim water and useful substances and send the remaining fluid onward as urine."],
      ["Böbrekler karın zarının arkasındadır. Sağ böbrek karaciğer nedeniyle genellikle biraz daha aşağıda durur. Dışta korteks, içte piramitlerden oluşan medulla vardır. Piramit uçları idrarı küçük çanaklara boşaltır.", "The kidneys lie behind the peritoneum. The space taken up by the liver usually leaves the right kidney a little lower. The outer cortex surrounds the pyramids of the medulla. Their tips drain urine into minor calyces."],
      ["Böbrek atardamarı aorttan çıkar. Böbrek kapısında önden arkaya doğru genellikle toplardamar, atardamar ve idrarı toplayan böbrek havuzu sıralanır. Böbrek havuzu üreterle devam eder.", "The renal artery branches from the aorta. At the hilum the usual order from front to back is renal vein, renal artery and renal pelvis. The pelvis collects urine and continues into the ureter."],
      ["Böbrek havuzunun çıkışı daralırsa idrar birikebilir. Havuz ve çanaklar genişler. Hidronefroz denen bu durum uzun sürerse çevredeki işlevsel doku incelmeye başlayabilir.", "If the outlet of the renal pelvis narrows, urine may accumulate. The pelvis and calyces expand. Prolonged dilation, called hydronephrosis, may thin the surrounding functional tissue."]
    ],
    question: ["Böbrek kapısında önden arkaya doğru tipik sıralama hangisidir?", "What is the usual order from front to back at the renal hilum?"],
    options: [["Havuz, toplardamar, atardamar", "Pelvis, vein, artery"], ["Toplardamar, atardamar, havuz", "Vein, artery, pelvis"], ["Atardamar, havuz, toplardamar", "Artery, pelvis, vein"]],
    answer: 1,
    why: ["Böbrek toplardamarı çoğunlukla en öndedir. Havuz ise damarların arkasında kalır ve üretere daralır.", "The renal vein is usually foremost. The pelvis lies behind the vessels and narrows into the ureter."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-3-gross-anatomy-of-the-kidney"
  },
  {
    id: "ureters",
    system: "urinary",
    name: ["Üreterler", "Ureters"],
    latin: "Ureter",
    steps: [
      ["Her böbrekten idrar kesesine ince bir boru iner. Üreterin duvarındaki kaslar sırayla kasılır ve idrarı küçük miktarlar hâlinde taşır.", "A slender tube descends from each kidney to the bladder. Muscles in the ureter wall contract in sequence, moving urine in small amounts."],
      ["Üreter böbrek havuzundan çıkar, karın zarının arkasında büyük bel kasının önünden iner ve leğen kemiğinin girişinde iliak damarların önünden geçer. Mesane duvarına eğik girer.", "The ureter leaves the renal pelvis, descends behind the peritoneum on the front of the psoas major muscle and crosses the iliac vessels at the pelvic brim. It enters the bladder wall at an angle."],
      ["Üst bölüm böbrek atardamarından, alttaki bölüm iç iliak arterin dallarından kan alır. Ağrı lifleri omuriliğin çoğunlukla T11–L2 düzeylerine ulaşır. Bu düzeyler yan karın ve kasıktan da duyu alır.", "The upper ureter receives blood from the renal artery and the lower part from branches of the internal iliac artery. Pain fibers mainly reach spinal levels T11–L2, which also receive signals from the flank and groin."],
      ["Bir taş böbrek havuzu çıkışında veya üreterin mesane duvarından geçtiği dar bölümde takılabilir. Aşağı ilerledikçe ağrı yan taraftan kasığa doğru yer değiştirebilir.", "A stone can lodge at the outlet of the renal pelvis or in the narrow segment crossing the bladder wall. As it moves down, pain may shift from the flank toward the groin."]
    ],
    question: ["Mesane dolarken idrarın üretere geri dönmesini hangi özellik sınırlar?", "What helps limit backward flow into the ureter as the bladder fills?"],
    options: [["Üreterin iliak damarları çaprazlaması", "Its crossing of the iliac vessels"], ["Üreterin bel kası önünde bulunması", "Its position on the psoas muscle"], ["Üreterin duvar içinde eğik ilerlemesi", "Its oblique path through the bladder wall"]],
    answer: 2,
    why: ["Artan mesane basıncı duvar içindeki eğik kanalı sıkıştırabilir. Böylece idrarın böbreğe doğru geri akması zorlaşır.", "Rising bladder pressure can compress the oblique tunnel in its wall. This makes it harder for urine to flow back toward the kidney."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-2-gross-anatomy-of-urine-transport"
  },
  {
    id: "bladder",
    system: "urinary",
    name: ["Mesane", "Urinary bladder"],
    latin: "Vesica urinaria",
    steps: [
      ["Mesane leğen kemiğinin ön kısmında, iki çatı kemiğinin birleştiği yerin arkasında duran esnek bir kesedir. İdrarı biriktirir ve boşaltır.", "The bladder is a flexible sac in the front of the pelvis, behind the joint between the pubic bones. It stores and releases urine."],
      ["Duvarındaki düz kasa detrüsör denir. İç tabandaki üçgen alanın iki üst köşesinde üreterlerin açıklıkları, alt köşesinde üretranın iç ağzı bulunur. Bu alana trigon denir.", "The smooth muscle of its wall is the detrusor. Two ureter openings form the upper corners of a triangle on the inner base. The internal urethral opening forms the lower corner. This area is the trigone."],
      ["Sakral omurilikten S2–S4 düzeyinde çıkan pelvik splanknik sinirler detrüsörün kasılmasına yardım eder. Pudendal sinir dış üretra büzücüsünü istemli olarak kontrol eder. Beyin sapındaki pons bu hareketlerin zamanlamasını düzenler.", "Pelvic splanchnic nerves from S2–S4 help the detrusor contract. The pudendal nerve provides voluntary control of the external urethral sphincter. The pons in the brainstem coordinates their timing."],
      ["İşeme sırasında kese kasılırken çıkış gevşer. Bu hareketler birlikte gerçekleşmezse idrarın bir bölümü işeme sonrasında mesanede kalabilir. Kalan miktar ultrasonla ölçülebilir.", "During normal voiding the bladder contracts as the outlet relaxes. Poor coordination may leave some urine behind. Ultrasound can measure this residual volume."]
    ],
    question: ["Mesane üçgeninin alt köşesinde hangi açıklık vardır?", "Which opening forms the lower corner of the bladder trigone?"],
    options: [["Üretranın iç ağzı", "Internal urethral opening"], ["Sağ üreter ağzı", "Right ureteric opening"], ["Sol üreter ağzı", "Left ureteric opening"]],
    answer: 0,
    why: ["İki üreter üst köşelerden idrar getirir. İdrar alttaki tek açıklıktan üretraya geçer.", "Two ureters bring urine in at the upper corners. Urine leaves through a single opening into the urethra below."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-2-gross-anatomy-of-urine-transport"
  },
  {
    id: "urethra",
    system: "urinary",
    name: ["Üretra", "Urethra"],
    latin: "Urethra",
    steps: [
      ["Üretra idrarı mesaneden vücudun dışına taşıyan kanaldır. Başlangıcı mesane boynunda, sonu dış idrar deliğindedir.", "The urethra carries urine from the bladder to the outside of the body. It starts at the bladder neck and ends at the external urethral opening."],
      ["Vajinanın önünden geçen kısa üretra, vajina girişinin önüne açılır. Prostat ve penis bulunan anatomide üretra daha uzundur. Prostatın içinden ve penisteki süngerimsi dokudan geçer.", "A short urethra runs along the front of the vagina and opens in front of the vaginal opening. In anatomy with a prostate and penis, the longer urethra passes through the prostate and spongy tissue of the penis."],
      ["Çıkıştaki düz kasın çalışması otonom sinirlerle düzenlenir. Çizgili kastan oluşan dış üretra büzücüsü ise S2–S4 düzeylerinden gelen pudendal sinirin dallarıyla istemli kontrol edilir.", "Autonomic nerves regulate smooth muscle at the outlet. The external urethral sphincter consists of skeletal muscle under voluntary control through pudendal branches from S2–S4."],
      ["Öksürürken karın içi basınç aniden yükselir. Üretranın altındaki destek dokuları ve büzücü kas bu basıncı karşılayamazsa idrar sızabilir. Buna stres tipi idrar kaçırma denir.", "A cough suddenly raises abdominal pressure. If the tissues supporting the urethra and the sphincter cannot counter that pressure, urine may leak. This is stress urinary incontinence."]
    ],
    question: ["Hangi yapı istemli olarak kasılıp idrar çıkışını kısa süre erteleyebilir?", "Which structure can contract voluntarily to delay urine flow briefly?"],
    options: [["Mesanenin detrüsör kası", "Detrusor muscle"], ["Üreterin düz kası", "Ureteric smooth muscle"], ["Dış üretra büzücüsü", "External urethral sphincter"]],
    answer: 2,
    why: ["Dış büzücü çizgili kastır ve pudendal sinirle kontrol edilir. Diğer iki yapı düz kas içerir ve istemli çalışmaz.", "The pudendal nerve controls skeletal muscle in the external sphincter. The other two structures contain involuntary smooth muscle."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-2-gross-anatomy-of-urine-transport"
  },
  {
    id: "pituitary",
    system: "endocrine",
    name: ["Hipofiz", "Pituitary gland"],
    latin: "Hypophysis",
    steps: [
      ["Hipofiz beynin tabanında asılı küçük bir bezdir. Salgıladığı hormonlar büyümeyi ve başka bezlerin çalışmasını etkiler.", "The pituitary is a small gland suspended beneath the brain. Its hormones affect growth and regulate other glands."],
      ["Kama kemiğindeki Türk eyeri (sella turcica) denen çukurda oturur. İnce bir sap onu yukarıdaki hipotalamusa bağlar. Ön lob bez dokusundan, arka lob büyük ölçüde sinir uzantılarından oluşur. Görme çaprazı hemen üst komşusudur.", "It sits in a hollow in the sphenoid bone called the sella turcica. A stalk links it to the hypothalamus above. The anterior lobe is glandular and the posterior lobe largely contains nerve fibers. The optic chiasm lies just above."],
      ["Hipotalamustaki düzenleyici hormonlar özel bir kapı damar sistemiyle ön loba ulaşır. Arka loba ise hipotalamustan doğrudan aksonlar iner. Bu uçlardan oksitosin ve vazopressin kana verilir.", "Hypothalamic regulating hormones reach the anterior lobe through a portal blood system. Axons descend directly from the hypothalamus to the posterior lobe, where their endings release oxytocin and vasopressin into blood."],
      ["Yukarı büyüyen bir hipofiz kitlesi görme çaprazının ortasına basabilir. Burada iki retinanın burun tarafına ait lifler geçtiği için her iki gözün dış görme alanı daralabilir.", "An upward-growing pituitary mass can compress the middle of the optic chiasm. Fibers from the nasal halves of both retinas cross here, so the outer visual field of each eye may narrow."]
    ],
    question: ["Hipotalamusta üretilen vazopressin kana verilmeden önce hangi yoldan arka loba gelir?", "How does vasopressin made in the hypothalamus reach the posterior pituitary before release?"],
    options: [["Sinir hücrelerinin aksonlarından", "Along neuronal axons"], ["Ön lobun kapı damarlarından", "Through anterior pituitary portal vessels"], ["Görme çaprazından", "Through the optic chiasm"]],
    answer: 0,
    why: ["Vazopressin hipotalamus hücrelerinin aksonlarıyla taşınır. Kapı damarları ise ön lobu düzenleyen sinyalleri getirir.", "Vasopressin travels along hypothalamic axons. The portal vessels carry signals that regulate the anterior lobe."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus"
  },
  {
    id: "thyroid",
    system: "endocrine",
    name: ["Tiroit bezi", "Thyroid gland"],
    latin: "Glandula thyreoidea",
    steps: [
      ["Tiroit bezi boynunun önünde, gırtlağın hemen altında bulunur. Ürettiği hormonlar hücrelerin enerjiyi hangi hızla kullandığını etkiler.", "The thyroid sits at the front of the neck just below the larynx. Its hormones influence how quickly cells use energy."],
      ["Sağ ve sol lob soluk borusunun iki yanındadır. İstmus denen dar köprü genellikle ikinci ile dördüncü soluk borusu halkalarının önünden geçer. Mikroskopta bezin içi kolloid dolu küçük keseciklerden oluşur.", "Right and left lobes flank the trachea. A narrow bridge called the isthmus usually crosses in front of tracheal rings two to four. Under a microscope, the gland contains small follicles filled with colloid."],
      ["Üst tiroit arteri çoğunlukla dış şah damarından, alt tiroit arteri köprücük altı atardamarının tirosevikal gövdesinden gelir. Rekürren laringeal sinir bezin arka iç kenarına yakın seyreder.", "The superior thyroid artery usually branches from the external carotid. The inferior thyroid artery comes from the thyrocervical trunk of the subclavian artery. The recurrent laryngeal nerve runs near the posteromedial border."],
      ["Bez çevresindeki bağ dokusuyla gırtlağa ve soluk borusuna tutunur. Yutkunurken bu yapılar yükseldiğinden tiroitteki bir yumru da onlarla birlikte yukarı hareket edebilir.", "Connective tissue anchors the gland to the larynx and trachea. As these structures rise during swallowing, a thyroid lump may move up with them."]
    ],
    question: ["Tiroit loblarını soluk borusunun önünde birleştiren yapı hangisidir?", "What joins the thyroid lobes in front of the trachea?"],
    options: [["Krikoit kıkırdak", "Cricoid cartilage"], ["Piramidal lob", "Pyramidal lobe"], ["İstmus", "Isthmus"]],
    answer: 2,
    why: ["İstmus iki lob arasındaki köprüdür. Bazı kişilerde görülen piramidal lob daha çok bu köprüden yukarı uzanır.", "The isthmus bridges the two lobes. A pyramidal lobe, when present, often projects upward from that bridge."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland"
  },
  {
    id: "adrenals",
    system: "endocrine",
    name: ["Böbreküstü bezleri", "Adrenal glands"],
    latin: "Glandula suprarenalis",
    steps: [
      ["Her böbreğin üst ucuna yakın küçük bir bez vardır. Bu bezler tuz dengesini ve vücudun zorlanma anındaki yanıtını düzenleyen hormonlar üretir.", "A small gland sits near the upper end of each kidney. These glands make hormones that regulate salt balance and help the body respond to stress."],
      ["Sağ bez genellikle üçgen, sol bez hilal biçimindedir. İkisinde de dışta korteks, merkezde medulla bulunur. Korteksin dıştan içe üç kuşağı glomerüloza, fasikülata ve retikülaristir.", "The right gland is usually triangular and the left crescent-shaped. Each has an outer cortex and central medulla. From outside inward, the cortical zones are glomerulosa, fasciculata and reticularis."],
      ["Sağ böbreküstü toplardamarı doğrudan alt ana toplardamara, soldaki genellikle sol böbrek toplardamarına açılır. Sempatik sinirlerin gangliyon öncesi lifleri medulladaki kromafin hücrelere doğrudan ulaşır.", "The right adrenal vein drains directly into the inferior vena cava. The left usually enters the left renal vein. Preganglionic sympathetic fibers reach the chromaffin cells of the medulla directly."],
      ["Medulla adrenalin ve noradrenalin salgılar. Kromafin hücrelerden gelişen feokromositoma adlı tümör bu hormonları aralıklı olarak fazla salgılarsa çarpıntı, terleme ve tansiyon yükselmesi görülebilir.", "The medulla releases epinephrine and norepinephrine. A chromaffin cell tumor called a pheochromocytoma may release these in bursts, causing episodes of palpitations, sweating and high blood pressure."]
    ],
    question: ["Sol böbreküstü bezinden çıkan venöz kan çoğu kişide önce hangi damara girer?", "Which vessel usually receives venous blood directly from the left adrenal gland?"],
    options: [["Alt ana toplardamar", "Inferior vena cava"], ["Kapı toplardamarı", "Portal vein"], ["Sol böbrek toplardamarı", "Left renal vein"]],
    answer: 2,
    why: ["Soldaki bez sol böbrek toplardamarına boşalır. Sağ bezin kısa toplardamarı ise doğrudan yanındaki alt ana toplardamara girer.", "The left gland drains into the left renal vein. The short right adrenal vein runs directly to the nearby inferior vena cava."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-6-the-adrenal-glands"
  },
  {
    id: "ovaries",
    system: "reproductive",
    name: ["Yumurtalıklar", "Ovaries"],
    latin: "Ovarium",
    steps: [
      ["Yumurtalıklar leğen kemiği içinde, rahmin iki yanında bulunur. İçlerinde yumurta hücreleri olgunlaşır. Östrojen ve progesteron gibi hormonları kana verirler.", "The ovaries lie in the pelvis on either side of the uterus. Egg cells mature inside them. They release hormones such as estrogen and progesterone into the bloodstream."],
      ["Dıştaki kortekste yumurta hücrelerini çevreleyen foliküller, içteki medullada damarlar bulunur. Yumurtalık bağı yumurtalığı rahme bağlar. Rahim tüpünün saçaklı ucu yumurtalığın yakınına uzanır.", "The outer cortex contains follicles around egg cells. Blood vessels run through the inner medulla. The ovarian ligament connects the ovary to the uterus. The fringed end of the uterine tube lies nearby."],
      ["Yumurtalık atardamarı karın aortundan çıkar ve yumurtalığın asıcı bağı içinde ilerler. Sağ yumurtalık toplardamarı alt ana toplardamara, sol yumurtalık toplardamarı sol böbrek toplardamarına açılır.", "The ovarian artery branches from the abdominal aorta and travels in the suspensory ligament of the ovary. The right ovarian vein drains into the inferior vena cava and the left into the left renal vein."],
      ["Yumurtalık kendi damarlarını taşıyan bağların çevresinde dönerse önce ince duvarlı toplardamarlar sıkışabilir. Bu duruma torsiyon denir. Kanın dönüşü zorlaşınca yumurtalık şişebilir ve atardamar akımı da bozulabilir.", "If an ovary twists on its supporting structures, thin-walled veins may compress first. This is torsion. Poor venous drainage can make the ovary swell and eventually restrict arterial flow."]
    ],
    question: ["Yumurtalık atardamarı leğen kemiğinin yan duvarından yumurtalığa hangi bağ içinde ulaşır?", "Which ligament carries the ovarian artery from the pelvic sidewall to the ovary?"],
    options: [["Rahmin yuvarlak bağı", "Round ligament of the uterus"], ["Yumurtalığın asıcı bağı", "Suspensory ligament of the ovary"], ["Yumurtalığın kendi bağı", "Ovarian ligament proper"]],
    answer: 1,
    why: ["Asıcı bağ yumurtalık damarlarını taşır. Yumurtalığın kendi bağı ise yumurtalıkla rahim arasında uzanır.", "The suspensory ligament carries the ovarian vessels. The ovarian ligament proper runs between the ovary and uterus."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system"
  },
  {
    id: "uterus",
    system: "reproductive",
    name: ["Rahim", "Uterus"],
    latin: "Uterus",
    steps: [
      ["Rahim, mesane ile rektum arasında bulunan içi boş, kaslı bir organdır. Gebelik başladığında embriyo rahmin iç örtüsüne yerleşir.", "The uterus is a hollow muscular organ between the bladder and rectum. At the start of pregnancy, the embryo implants in its inner lining."],
      ["İki rahim tüpünün girişlerinin üstündeki kubbeye fundus denir. Altında gövde ve vajinaya açılan rahim ağzı, yani serviks, bulunur. İç örtü endometrium, kalın kas katı miyometriumdur.", "The dome above the openings of the uterine tubes is the fundus. Below are the body and the cervix, which opens into the vagina. The lining is the endometrium and the thick muscle layer is the myometrium."],
      ["Rahim atardamarı genellikle iç iliak arterden çıkar. Serviksin yanından geçerken üreterin üstünü çaprazlar. Yukarı ilerleyen dallar rahmin yan kenarında yumurtalık atardamarıyla bağlantı kurar.", "The uterine artery usually arises from the internal iliac artery. It crosses above the ureter near the cervix. Ascending branches connect with the ovarian artery along the side of the uterus."],
      ["Serviksin yanında rahim damarlarıyla üreter birbirine çok yakındır. Leğen kemiği içindeki ameliyatlarda bu komşuluğun bilinmesi böbrekten mesaneye inen kanalı korumaya yardım eder.", "The uterine vessels and ureter are close neighbors beside the cervix. Knowing this relationship helps protect the tube carrying urine from the kidney to the bladder during pelvic surgery."]
    ],
    question: ["Serviksin yakınında rahim atardamarının altından hangi yapı geçer?", "Which structure passes beneath the uterine artery near the cervix?"],
    options: [["Üretra", "Urethra"], ["Üreter", "Ureter"], ["Rahim tüpü", "Uterine tube"]],
    answer: 1,
    why: ["Üreter mesaneye ulaşmadan önce rahim atardamarının altından geçer. Üretra ise mesaneden dışarıya açılır.", "The ureter crosses under the uterine artery before reaching the bladder. The urethra leads from the bladder to the exterior."],
    source: "https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/artery-tables/arteries-of-the-pelvis-and-perineum/"
  },
  {
    id: "vagina",
    system: "reproductive",
    name: ["Vajina", "Vagina"],
    latin: "Vagina",
    steps: [
      ["Vajina rahim ağzından vücudun dışına uzanan esnek, kaslı bir kanaldır. Adet kanının rahimden dışarı geçmesine yol sağlar.", "The vagina is a flexible muscular canal from the cervix to the outside of the body. It allows menstrual fluid to leave the uterus."],
      ["Önünde mesane ve üretra, arkasında rektum bulunur. Serviksin çevresinde duvarın oluşturduğu ceplere forniks denir. En derin cep genellikle arka fornikstir.", "The bladder and urethra lie in front of the vagina and the rectum lies behind it. Recesses around the cervix are called fornices. The posterior fornix is usually the deepest."],
      ["Vajinal ve uterin arterlerin dalları duvarı besler. Üst bölümün duyusu çoğunlukla otonom sinir ağlarıyla, girişe yakın alt bölümün dokunma duyusu ise pudendal sinirle taşınır.", "Branches of the vaginal and uterine arteries supply the wall. Sensory fibers from the upper part mainly follow autonomic plexuses. Touch near the opening travels through the pudendal nerve."],
      ["Arka forniksin hemen ötesinde rahimle rektum arasındaki karın zarı cebi, Douglas boşluğu, bulunur. Leğen kemiği içinde serbest sıvı bu alanda toplanabilir ve ultrasonda görülebilir.", "Just beyond the posterior fornix is a peritoneal recess between the uterus and rectum called the pouch of Douglas. Free pelvic fluid can collect here and appear on ultrasound."]
    ],
    question: ["Douglas boşluğuna en yakın vajina bölümü hangisidir?", "Which part of the vagina is closest to the pouch of Douglas?"],
    options: [["Arka forniks", "Posterior fornix"], ["Vajina girişi", "Vaginal opening"], ["Ön forniks", "Anterior fornix"]],
    answer: 0,
    why: ["Douglas boşluğu rahmin arkasındadır. Serviksin arkasındaki forniks bu alana komşudur.", "The pouch of Douglas lies behind the uterus. The fornix behind the cervix borders this space."],
    source: "https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/viscera-tables/visceral-structures-of-the-pelvis-and-perineum/"
  },
  {
    id: "testes",
    system: "reproductive",
    name: ["Testisler", "Testes"],
    latin: "Testis",
    steps: [
      ["Testisler, skrotum adı verilen deri kesenin içindeki iki organdır. Sperm hücrelerini ve testosteron hormonunu üretirler.", "The testes are two organs inside a pouch of skin called the scrotum. They produce sperm cells and the hormone testosterone."],
      ["Sert bir kapsül testisin içini küçük bölmelere ayırır. Bölmelerde kıvrımlı sperm kanalcıkları vardır. Arka kenara komşu epididim, sperm hücrelerinin olgunlaştığı uzun ve kıvrımlı bir kanaldır.", "A tough capsule sends partitions into the testis. Each lobule contains coiled seminiferous tubules. The epididymis along the back is a long, coiled duct where sperm mature."],
      ["Testis atardamarı karın aortundan çıkar. Çevresindeki pampiniform toplardamar ağı ısı alışverişine yardım eder. Lenf kanalları testisten aort yakınındaki bel düğümlerine, skrotum derisinden yüzeysel kasık düğümlerine gider.", "The testicular artery arises from the abdominal aorta. The surrounding pampiniform venous plexus helps exchange heat. Testicular lymph drains to lumbar nodes near the aorta, while scrotal skin drains to superficial inguinal nodes."],
      ["Testisler gelişim sırasında karın arka duvarından aşağı iner ve lenf bağlantılarını korur. Bu nedenle testisten kaynaklanan bir tümör değerlendirilirken karın içindeki lenf düğümleri de incelenir.", "The testes descend from the back wall of the abdomen during development and retain their lymphatic connections. This explains why assessment of a testicular tumor includes lymph nodes in the abdomen."]
    ],
    question: ["Testisin kendi dokusundan çıkan lenf öncelikle hangi düğümlere gider?", "Where does lymph from testicular tissue primarily drain?"],
    options: [["Aort yakınındaki bel düğümleri", "Lumbar nodes near the aorta"], ["Diz arkası düğümleri", "Popliteal nodes"], ["Yüzeysel kasık düğümleri", "Superficial inguinal nodes"]],
    answer: 0,
    why: ["Testisle onu saran deri farklı yerlerde gelişir. Yüzeysel kasık düğümleri özellikle skrotum derisini drene eder.", "The testis and the skin covering it develop in different places. Superficial inguinal nodes mainly drain the scrotal skin."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system"
  },
  {
    id: "prostate",
    system: "reproductive",
    name: ["Prostat", "Prostate"],
    latin: "Prostata",
    steps: [
      ["Prostat mesanenin hemen altında duran bir bezdir. İdrar kanalının ilk bölümünü çevreler ve meni sıvısına katılan bir salgı üretir.", "The prostate is a gland immediately below the bladder. It surrounds the first part of the urethra and produces fluid that contributes to semen."],
      ["Tabanı mesane boynuna, tepesi leğen tabanına bakar. Rektum prostatın arkasındadır. Geçiş bölgesi üretraya komşudur. Periferik bölge bezin arka ve yan kısımlarının çoğunu oluşturur.", "The base faces the bladder neck and the apex points toward the pelvic floor. The rectum lies behind the prostate. The transition zone borders the urethra. The peripheral zone occupies much of the back and sides."],
      ["Boşalma kanalları prostatı geçerek üretranın prostat içindeki bölümüne açılır. İç iliak arterin dalları bezi besler. Alt hipogastrik sinir ağından gelen otonom lifler bezin arka yan yüzlerine komşudur.", "The ejaculatory ducts pass through the prostate and open into the prostatic urethra. Branches of the internal iliac artery supply the gland. Autonomic fibers from the inferior hypogastric plexus lie near its posterolateral surfaces."],
      ["İyi huylu prostat büyümesi çoğunlukla geçiş bölgesinde başlar. Bu bölge genişlediğinde içinden geçen üretra daralabilir. İdrar akımı zayıflayabilir ve mesanenin boşalması uzayabilir.", "Benign prostatic enlargement often starts in the transition zone. As it grows, it can narrow the urethra, weaken the urine stream and prolong bladder emptying."]
    ],
    question: ["Prostatın hangi bölgesindeki büyüme üretrayı yakın komşuluğu nedeniyle kolayca sıkıştırabilir?", "Growth in which zone can readily compress the urethra because of its close proximity?"],
    options: [["Geçiş bölgesi", "Transition zone"], ["Periferik bölge", "Peripheral zone"], ["Merkezî bölge", "Central zone"]],
    answer: 0,
    why: ["Geçiş bölgesi prostat içindeki üretranın üst bölümünü çevreler. Adındaki benzerliğe rağmen merkezî bölge daha çok boşalma kanallarıyla ilişkilidir.", "The transition zone surrounds the upper prostatic urethra. The central zone, despite its name, mainly surrounds the ejaculatory ducts."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system"
  },
  {
    id: "penis",
    system: "reproductive",
    name: ["Penis", "Penis"],
    latin: "Penis",
    steps: [
      ["Penis leğen kemiğinin önüne tutunan dış organdır. İçinden geçen üretra idrarı vücudun dışına taşır. Üreme sisteminin salgıları da bu kanalı kullanır.", "The penis is an external organ anchored to the front of the pelvis. The urethra running through it carries urine out of the body. Reproductive fluids use the same channel."],
      ["Kök, gövde ve baş bölümleri vardır. Gövdenin sırt tarafında iki kavernöz cisim uzanır. Alt taraftaki tek süngerimsi cisim üretrayı sarar ve uçta genişleyerek baş bölümünü oluşturur.", "The penis has a root, shaft and glans. Two corpora cavernosa run along the dorsal side of the shaft. A single corpus spongiosum below surrounds the urethra and expands at the tip to form the glans."],
      ["İç pudendal arterin dalları dokulara kan getirir. Pudendal sinirin bir dalı olan penisin dorsal siniri dokunma duyusunu taşır. Kan damarlarındaki düz kasın kontrolüne otonom kavernöz sinirler katılır.", "Branches of the internal pudendal artery supply the tissues. The dorsal nerve of the penis, a branch of the pudendal nerve, carries touch. Autonomic cavernous nerves help control vascular smooth muscle."],
      ["Üretranın dış ağzı genellikle başın ucundadır. Gelişim sırasında kanalın alt yüzü tam birleşmezse açıklık daha aşağıda kalabilir. Bu doğuştan yerleşim farkına hipospadias denir.", "The urethra usually opens at the tip of the glans. If the underside of the developing channel does not fully fuse, the opening may lie farther back on the underside. This congenital variation is called hypospadias."]
    ],
    question: ["Gövdenin enine kesitinde üretrayı doğrudan hangi doku çevreler?", "In a cross section of the shaft, which tissue directly surrounds the urethra?"],
    options: [["Sağ kavernöz cisim", "Right corpus cavernosum"], ["Süngerimsi cisim", "Corpus spongiosum"], ["Sol kavernöz cisim", "Left corpus cavernosum"]],
    answer: 1,
    why: ["Tek süngerimsi cisim kanalın çevresindedir ve baş bölümüne uzanır. İki kavernöz cisim onun sırt tarafında yan yana durur.", "The single corpus spongiosum surrounds the channel and extends into the glans. The paired corpora cavernosa lie side by side above it."],
    source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system"
  }
]
