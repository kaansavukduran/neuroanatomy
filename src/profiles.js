// Hahn et al., Cerebral Cortex 25 (2015), doi:10.1093/cercor/bhu194.
// Methods / Subjects, Results (first two paragraphs) and Table 2.
// Only summary statistics, no participant images or data, no geometry transforms.
// Column order below follows Table 2 (FC, FtM, MC, MtF). UI order differs.
const samples = [
  { id: 'cw', name: 'Cis kadın', n: 25, age: 25.3, tiv: 1344, sd: 89 },
  { id: 'tm', name: 'Trans erkek', n: 23, age: 26.9, tiv: 1344, sd: 104 },
  { id: 'cm', name: 'Cis erkek', n: 25, age: 25.6, tiv: 1546, sd: 112 },
  { id: 'tw', name: 'Trans kadın', n: 21, age: 30.9, tiv: 1453, sd: 118 }
]

// Local efficiency, full (unthresholded) matrices, raw mean ± SD × 10⁻³.
// One example per region, no extrapolation to whole lobes or unreported areas.
const nodes = {
  frontal:   ['Sol precentral girus',    [5.0, 1.5], [5.2, 1.4], [4.9, 1.7], [6.4, 1.8]],
  parietal:  ['Sol postcentral girus',   [4.2, 1.3], [4.1, 1.2], [4.0, 1.3], [4.9, 1.4]],
  occipital: ['Sol alt oksipital girus', [1.4, 0.7], [1.1, 0.6], [1.8, 1.0], [2.0, 1.0]],
  temporal:  ['Sol üst temporal girus',  [3.6, 1.4], [3.2, 1.5], [3.6, 1.3], [4.8, 3.7]],
  insula:    ['Sağ insula',             [10.5, 4.7], [6.8, 2.5], [10.5, 4.5], [11.4, 3.5]]
}

const tr = value => value.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
export const profileStudy = {
  title: 'Hahn ve arkadaşları, Cerebral Cortex (2015)',
  source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4585501/',
  method: 'Araştırmacılar Viyana’da 94 kişiyi aynı 3 teslalık MR cihazıyla inceledi. Trans katılımcıların görüntüleri cinsiyet uyum sürecindeki hormon tedavisinden önce alındı.',
  terms: 'Cis, kişinin cinsiyet kimliğinin doğumda atanan cinsiyetle örtüştüğünü, trans ise farklı olduğunu anlatır. Burada bir araştırma grubu seçiyorsun.',
  limits: 'Dört grup aynı anatomik şablonu kullanır. Hacim görünümünde beş yapının boyutu ölçümlere göre değişir. Grup ortalamalarından bir kişinin beyin şekli, kimliği, zekâsı veya yetenekleri çıkarılamaz.',
  network: 'Araştırmacılar MR verisinden 89 bölge arasında olası lif yollarını modelledi. Yerel ağ verimliliği, bu modeldeki bağlantı yollarının uzunluğuyla ilgili bir ölçüdür. Zihinsel beceriyi ya da sinir iletim hızını ölçmez. Sonuçlar kullanılan yönteme duyarlıdır.',
  review: 'ENIGMA araştırması 803 kişinin MR görüntülerini inceledi. Bulgular bölgeye ve ölçüme göre değişti. Gruplar arasında korteks kalınlığı açısından anlamlı fark saptanmadı.',
  reviewSource: 'https://pubmed.ncbi.nlm.nih.gov/34030966/'
}

export const profiles = [0, 2, 3, 1].map(i => {
  const sample = samples[i]
  const { n, age, tiv, sd, id } = sample
  const context = id.startsWith('t')
    ? 'Bu gruptaki katılımcıların MR görüntüleri cinsiyet uyum sürecindeki hormon tedavisinden önce alındı.'
    : 'Bu katılımcılar araştırmanın karşılaştırma grubunda yer aldı.'
  const regional = Object.fromEntries(Object.entries(nodes).map(([region, row]) => {
    const [mean, spread] = row[i + 1]
    return [region, `${row[0]} için yerel ağ verimliliği (${tr(mean)} ± ${tr(spread)}) × 10⁻³. Bu değer, bağlantı modelindeki yolları özetler. Beceriyi ölçmez.`]
  }))
  return {
    ...sample,
    summary: `${n} kişi · Ortalama yaş ${tr(age)} · Kafa içi hacim ${tiv} ± ${sd} mL`,
    details: `${context} Kafa içi hacim gri maddeyi, beyaz maddeyi ve beyin omurilik sıvısını kapsar. ± işaretinden sonraki sayı, ölçümlerin ortalama çevresinde ne kadar dağıldığını gösteren standart sapmadır. ${profileStudy.limits}`,
    source: profileStudy.source,
    regional
  }
})
