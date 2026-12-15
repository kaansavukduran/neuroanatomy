// Orientation and movement terms follow FIPAT Terminologia Anatomica 2.
// Each landmark is a selectable structure in systemsA or systemsB.
const orientation = 'https://open.oregonstate.education/anatomy2e/chapter/anatomical-terminology/'

export const basics = [
  {
    id: 'position',
    title: ['Anatomik duruş, sağ ve sol', 'Anatomical position, right and left'],
    latin: 'Positio anatomica',
    steps: [
      ['skull',
        'Dimdik duran, başı ve gözleri karşıya bakan birini hayal et. Vücudu tarif ederken bu anatomik duruşu (positio anatomica) temel alırız.',
        'Picture someone standing upright with their head and eyes facing forward. We use this anatomical position (positio anatomica) to describe the body.'],
      ['hand',
        'Kollar iki yanda, dirsekler düz. Avuç içleri (palmae) öne bakar ve başparmaklar gövdeden uzağı gösterir.',
        'The arms hang at the sides with elbows straight. The palms (palmae) face forward and the thumbs point away from the trunk.'],
      ['foot',
        'Şimdi ayaklara (pedes) bak. İki ayak birbirine paralel, ayak parmakları öne dönük olsun.',
        'Now find the feet (pedes). Imagine them parallel with the toes pointing forward.'],
      ['liver',
        'Modelin yüzünü sana çevir. Karaciğerin büyük bölümü onun sağında (dexter), senin baktığın ekranda ise solda kalır.',
        'Turn the model to face you. Most of the liver is on the model’s right (dexter), which appears on your left.'],
      ['spleen',
        'Dalak vücudun solunda (sinister). Modeli arkadan görürsen dalak ekranda hangi yanda kalır? Senin de solunda.',
        'The spleen is on the body’s left (sinister). What happens when you look from behind? It appears on your left too.']
    ],
    source: orientation
  },
  {
    id: 'distance',
    title: ['Orta çizgiye ve gövdeye uzaklık', 'Near the midline or near the trunk?'],
    latin: 'Medialis · Lateralis · Proximalis · Distalis',
    steps: [
      ['nose',
        'Alnından burnunun ortasına inen bir çizgi düşün. Burnun kulağına göre orta çizgiye daha yakın, yani iç yanda (medialis).',
        'Imagine a line down the center of your forehead and nose. Your nose is closer to that line than your ear is, so your nose is medial (medialis) to your ear.'],
      ['ear',
        'Kulağın burnuna göre orta çizgiden daha uzakta, yani dış yanda (lateralis).',
        'Your ear lies farther from the midline than your nose. It is lateral (lateralis) to your nose.'],
      ['shoulder',
        'Şimdi kolunu izle. Bu kez uzaklığı, kolunun gövdeye bağlandığı omuzdan (articulatio glenohumeralis) başlayarak düşün.',
        'Now follow your arm. This time, judge distance from the shoulder joint (articulatio glenohumeralis), where your arm joins your trunk.'],
      ['elbow',
        'Dirsek, el bileğine göre omuza daha yakındır. Uzvun başladığı yere daha yakın olana proksimal (proximalis) denir.',
        'The elbow is closer to the shoulder than the wrist is. Closer to where a limb begins means proximal (proximalis).'],
      ['hand',
        'El, dirseğe göre daha uzakta, yani distalde (distalis). Elini omzuna koysan da kol boyunca bu sıra değişmez.',
        'The hand is farther along the limb than the elbow, so it is distal (distalis) to it. Even if you touch your shoulder, the order along your arm stays the same.']
    ],
    source: orientation
  },
  {
    id: 'directions',
    title: ['Üst, alt, ön ve arka', 'Above, below, front and back'],
    latin: 'Superior · Inferior · Anterior · Posterior',
    steps: [
      ['eye',
        'Gözlerin ağzından daha yukarıda, başının tepesine daha yakın. Buna üstte (superior) deriz.',
        'Your eyes are closer to the top of your head than your mouth is. This means they are above it (superior).'],
      ['mouth',
        'Şimdi başlangıç noktan ağzın olsun. Ağzın gözlerinden daha aşağıda, yani altta (inferior).',
        'Now start at your mouth. It lies below your eyes (inferior).'],
      ['sternum',
        'Göğsünün ortasındaki yassı kemiği bul. Göğüs kemiği kalbin önünde (anterior) bulunur.',
        'Find the flat bone in the middle of your chest. This breastbone lies in front of the heart (anterior).'],
      ['heart',
        'Vücuda yandan baktığını düşün. Kalp, göğüs kemiğinin arkasında (posterior) ama omurganın önünde (anterior) yer alır.',
        'Picture a side view. The heart lies behind the breastbone (posterior) and in front of the spine (anterior).'],
      ['spine',
        'Omurga kalbe göre hangi tarafta? Arkada (posterior). Modeli çevirsen bile bu iki yapının komşuluğu değişmez.',
        'Where is the spine relative to the heart? Behind it (posterior). Turning the model keeps this relationship the same.']
    ],
    source: orientation
  },
  {
    id: 'planes',
    title: ['Vücudu hangi düzlemde görüyorum?', 'Which plane am I looking at?'],
    latin: 'Plana referentiae',
    steps: [
      ['brain',
        'Bir düzlem, hayalinde vücuttan geçirdiğin düz bir cam gibi. Beynin tam ortasından önden arkaya uzanan dik cam, orta düzlemdir (planum medianum).',
        'Picture a plane as a flat sheet of glass passing through the body. An upright sheet running front to back through the middle of the brain is the median plane (planum medianum).'],
      ['shoulder',
        'Camı çevirmeden bir omuza doğru kaydır. Yine vücudu sağ ve sol bölümlere ayırır. Bu, orta çizginin yanından geçen bir sagittal düzlem (planum sagittale).',
        'Slide the sheet toward one shoulder without turning it. It still separates right and left portions. This is a sagittal plane (planum sagittale) off the midline.'],
      ['lungs',
        'Şimdi iki akciğerden birden geçen dik bir cam düşün. Sağdan sola uzanıp vücudu ön ve arka bölümlere ayıran bu düzleme koronal düzlem (planum coronale) denir.',
        'Imagine an upright sheet through both lungs, running from side to side. This coronal plane (planum coronale) separates the front and back portions of the body.'],
      ['stomach',
        'Camı masa gibi yatay tutup mideden geçirdiğini düşün. Enine düzlem (planum transversum) vücudu üst ve alt bölümlere ayırır.',
        'Picture the sheet lying flat like a tabletop and passing through the stomach. This transverse plane (planum transversum) separates upper and lower portions.'],
      ['knee',
        'Dizden geçen hayalî camın üstünde uyluk, altında ayak kalsın. Hangi düzlemi buldun? Enine düzlemi (planum transversum).',
        'Imagine a sheet through the knee with the thigh above it and the foot below. You have made a transverse plane (planum transversum).']
    ],
    source: orientation
  },
  {
    id: 'motion',
    title: ['Eklemler nasıl hareket eder?', 'How do joints move?'],
    latin: 'Motus',
    steps: [
      ['elbow',
        'Elini omzuna yaklaştırmak için dirseğini büktüğünü düşün. Üst kol ile ön kol arasındaki açı küçülür. Bu bükülmedir (flexio).',
        'Imagine bending your elbow to bring your hand toward your shoulder. The angle between your upper arm and forearm gets smaller. This is flexion (flexio).'],
      ['knee',
        'Sandalyede otururken dizini doğrulttuğunu hayal et. Uyluk ile bacak arasındaki açının artmasına açılma (extensio) denir.',
        'Imagine straightening your knee while sitting in a chair. Increasing the angle between the thigh and lower leg is extension (extensio).'],
      ['shoulder',
        'Kanat açar gibi kolunu yana kaldırmak uzaklaştırma (abductio), tekrar gövdene yaklaştırmak yaklaştırmadır (adductio).',
        'Raising your arm out to the side like a wing is abduction (abductio). Bringing it back to your side is adduction (adductio).'],
      ['hip',
        'Uyluk kemiğinin kalça ekleminde kendi uzun ekseni çevresinde döndüğünü hayal et. Diz kapağının içe yönelmesi içe dönmeye (rotatio medialis), dışa yönelmesi dışa dönmeye (rotatio lateralis) örnektir.',
        'Imagine the thigh bone turning around its long axis at the hip. The kneecap points inward with medial rotation (rotatio medialis) and outward with lateral rotation (rotatio lateralis).'],
      ['radius',
        'Dirseğin bükülü, ön kolun yatay olsun. Avucunu yukarı çevirmek supinasyon (supinatio), aşağı çevirmek pronasyondur (pronatio). Aşağı çevirirken radius, ulnanın önünden geçer.',
        'With your elbow bent and forearm level, turning the palm up is supination (supinatio) and turning it down is pronation (pronatio). During pronation the radius crosses in front of the ulna.'],
      ['ankle',
        'Ayağının önünü kaval kemiğine doğru kaldırmak dorsifleksiyon (dorsiflexio). Pedala basar gibi ayağı aşağı yöneltmek plantar fleksiyondur (plantiflexio).',
        'Lifting the front of the foot toward the shin is dorsiflexion (dorsiflexio). Pointing the foot down like pressing a pedal is plantar flexion (plantiflexio).']
    ],
    source: 'https://open.oregonstate.education/anatomy2e/chapter/body-movements/'
  }
]
