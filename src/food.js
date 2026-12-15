import './food.css'

// USDA FoodData Central SR Legacy, per 100 g. Columns are ALA, EPA, DHA
// (mg), B12 (µg), choline (mg), total monounsaturated fat (g).
// 1404, 1278 and 1272 are converted from g to mg. USDA 1270 (18:3)
// alone does not establish how much of a food's 18:3 is ALA.
// English walnut ALA uses Oregon State table 3 per oz. Olive ALA uses
// USDA Foundation 748608. Both exceptions are explained in the interface.
const foods = [
  ['Ceviz', 28.35, '14 yarım ceviz içi', 170187, [2600 * 100 / 28.35, 0, 0, 0, 39.2, 8.933]],
  ['Somon', 85, 'Atlantik somonu, çiftlikte yetişmiş, kuru ısıda pişmiş', 175168, [null, 690, 1457, 2.8, 90.5, 4.181]],
  ['Sardalya', 92, 'Yağda konserve Atlantik sardalyası, süzülmüş, kılçıklı', 175139, [null, 473, 509, 8.94, 75, 3.869]],
  ['Yumurta', 50, '1 büyük haşlanmış yumurta, kabuksuz', 173424, [null, 5, 38, 1.11, 293.8, 4.077]],
  ['Yoğurt', 170, 'Sade, tam yağlı yoğurt', 171284, [null, 0, 0, .37, 15.2, .893]],
  ['Zeytinyağı', 13.5, '1 yemek kaşığı zeytinyağı', 171413, [651, 0, 0, 0, .3, 72.961]],
  ['Badem', 28.35, 'Yaklaşık 23 badem içi', 170567, [3, 0, 0, 0, 52.1, 31.551]],
  ['Avokado', 50, 'Çiğ avokadonun yenebilen kısmı', 171705, [111, 0, 0, 0, 14.2, 9.799]],
  ['Mercimek', 99, 'Tuzsuz haşlanmış mercimek', 172421, [null, 0, 0, 0, 32.7, .064]],
  ['Kabak çekirdeği', 28.35, 'Kurutulmuş kabak çekirdeği içi', 170556, [120, 0, 0, 0, 63, 16.242]]
]
const rows = [
  ['ALA', 'mg', 0], ['EPA', 'mg', 1], ['DHA', 'mg', 2],
  ['EPA + DHA', 'mg', 6], ['B12', 'µg', 3], ['Kolin', 'mg', 4],
  ['Tekli doymamış yağ', 'g', 5]
]
const numeric = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })
const fmt = x => numeric.format(x)
function portion(index, count) {
  const [name, grams, serving, record, nutrients] = foods[index]
  const weight = grams * count
  const values = nutrients.map(v => v === null ? null : v * weight / 100)
  values.push(values[1] + values[2])
  return { name, count, weight, values, serving, record, grams }
}

function picker(slot, current) {
  const label = slot ? 'İkinci' : 'Birinci'
  const options = foods.map(([name], i) =>
    '<option value="' + i + '"' + (i === current ? ' selected' : '') + '>' + name + '</option>').join('')
  return '<div class="fm-choice">' +
    '<select aria-label="' + label + ' besin">' + options + '</select>' +
    '<div class="fm-step"><button type="button" data-step="-1" aria-label="' + label + ' besinin porsiyonunu azalt">−</button>' +
    '<output aria-label="' + label + ' besinin porsiyon sayısı" data-halves="2">1×</output>' +
    '<button type="button" data-step="1" aria-label="' + label + ' besinin porsiyonunu artır">+</button></div></div>'
}

function table(pair) {
  const heads = pair.map(p =>
    '<th scope="col">' + p.name + '<span>' + fmt(p.weight) + ' g</span></th>').join('')
  const html = rows.map(([label, unit, index]) => {
    const values = pair.map(p => p.values[index])
    const max = values.includes(null) ? 0 : Math.max(...values)
    const cells = values.map(value => {
      if (value === null) return '<td><span role="img" aria-label="Ayrı veri yok">—</span></td>'
      const bar = max ? '<i aria-hidden="true" style="--share:' + value * 100 / max + '%"></i>' : ''
      const number = value > 0 && value < .01 ? '&lt;0,01' : fmt(value)
      return '<td>' + number + bar + '</td>'
    }).join('')
    return '<tr><th scope="row">' + label + ' <span>' + unit + '</span></th>' + cells + '</tr>'
  }).join('')
  return '<thead><tr><th scope="col">İçerik</th>' + heads + '</tr></thead><tbody>' + html + '</tbody>'
}

function examples(pair) {
  return pair.map(p => '<p><strong>' + p.name + '</strong> · ' + p.serving + ' (' +
    fmt(p.grams) + ' g). FDC ' + p.record + '.</p>').join('') +
    (pair.some(p => p.record === 170187) ? '<p>Cevizin ALA değeri Oregon State Üniversitesi’nin 3. tablosundan gelir. 28,35 g cevizde yaklaşık 2,6 g ALA bulunur.</p>' : '') +
    (pair.some(p => p.record === 171413) ? '<p>Zeytinyağında ALA için sızma yağ örneği (USDA Foundation 748608), diğer değerler için genel zeytinyağı kaydı kullanıldı.</p>' : '')
}

function message(pair) {
  const [a,b] = pair
  if (a.name === b.name) return a.count === b.count
    ? 'İki miktar eşit. Bir taraftaki + düğmesine dokun ve değişen sayılara bak.'
    : 'Aynı besinin miktarı iki katına çıkarsa içindeki maddelerin miktarı da iki katına çıkar. Beyne ulaşan miktar için aynı hesabı yapamayız.'
  if (pair.some(p => p.name === 'Ceviz')) return 'Cevizin miktarını değiştir. ALA artarken DHA satırı neden aynı kalıyor? Cevizdeki ALA’nın küçük bir kısmı vücutta EPA ve DHA’ya dönüşebilir.'
  if (pair.some(p => p.name === 'Zeytinyağı')) return 'Zeytinyağındaki yağın büyük kısmı tekli doymamış yağdır. Bu yağlar, EPA ve DHA’dan farklıdır.'
  if (pair.some(p => p.name === 'Yumurta')) return 'Yumurtadaki koline bak. Bazı sinir hücreleri kolini kullanarak asetilkolin adında bir haberci yapar.'
  return 'Porsiyonlar farklı ağırlıkta olabilir. Miktarı değiştir ve aynı satırda iki besini karşılaştır.'
}

export function foodMatrix() {
  const pair = [portion(0, 1), portion(1, 1)]
  return '<section class="food-matrix" aria-label="İki besinin içeriğini karşılaştır">' +
    '<p>İki besin seç. − ve + ile yarım porsiyon azaltıp artırabilirsin.</p>' +
    '<div class="fm-pickers">' + picker(0, 0) + picker(1, 1) + '</div>' +
    '<table aria-label="Seçilen miktarlarda yaklaşık besin içeriği">' + table(pair) + '</table>' +
    '<p class="fm-key">Çizgileri aynı satırda karşılaştır. “—” ayrı veri olmadığını, “0” kayıtta sıfır yazdığını gösterir. 1 miligram (mg) = 1.000 mikrogram (µg).</p>' +
    '<p class="fm-example">' + message(pair) + '</p>' +
    '<p>Tablodaki sayılar yiyeceğin içeriğini gösterir. Buradan beynine ne kadarının ulaştığını veya hafızanın nasıl değişeceğini hesaplayamayız.</p>' +
    '<details><summary>Besinden sinir hücresine</summary>' +
    '<p>Bağırsak, sindirilen besinlerden maddeleri emer. Beynin ince damarlarındaki hücreler hangi maddelerin geçebileceğini düzenler. Bu seçici sınıra kan-beyin bariyeri denir.</p>' +
    '<p><strong>Omega-3</strong> bir yağ ailesidir. ALA (alfa-linolenik asit), EPA (eikosapentaenoik asit) ve DHA (dokosaheksaenoik asit) bu ailenin üyeleridir. Vücut ALA’nın sınırlı bir kısmını EPA ve DHA’ya dönüştürür. Tabloda yalnızca besinde bulunan miktarlar toplanır.</p>' +
    '<p><strong>DHA</strong> sinir hücrelerini ve retinadaki hücreleri saran zarların yapısına katılır. Fare ve hücre çalışmalarında MFSD2A adlı taşıyıcının, lizofosfatidilkoline bağlı DHA’yı kan-beyin bariyerinden geçirebildiği gösterildi.</p>' +
    '<p><strong>Kolin</strong> hücre zarlarının yapısına katılır. Bazı nöronlar kolinden asetilkolin üretir. Bu haberci örneğin sinirden kasa komut taşır.</p>' +
    '<p><strong>B12</strong> sinir sisteminin sağlıklı çalışması için gereklidir. Emilim kişiden kişiye değişebilir.</p></details>' +
    '<details><summary>Porsiyonlar ve kaynaklar</summary>' +
    '<p>Her iki besin için birer örnek porsiyon verilmiştir. Miktarlar karşılaştırma içindir. Çeşit, pişirme ve ürün içeriği sonucu değiştirebilir.</p>' +
    '<div class="fm-records">' + examples(pair) + '</div>' +
    '<p>100 g başına kayıtlı değerler seçilen gramla çarpılıp 100’e bölünür. Toplamlar yuvarlamadan önce hesaplanır. ALA için yalnızca özel olarak ALA bildiren kaynaklar kullanıldı.</p>' +
    foodLink('https://fdc.nal.usda.gov/download-datasets/', 'USDA FoodData Central · SR Legacy 2018 ve Foundation 2025') +
    foodLink('https://lpi.oregonstate.edu/mic/other-nutrients/essential-fatty-acids#table-3', 'Oregon State · Omega-3 ve ceviz') +
    foodLink('https://lpi.oregonstate.edu/mic/other-nutrients/choline', 'Oregon State · Kolin') +
    foodLink('https://medlineplus.gov/ency/article/002403.htm', 'NIH MedlinePlus · B12') +
    foodLink('https://europepmc.org/article/MED/24828044', 'Nguyen ve ark. · DHA taşınması, 2014') +
    '</details></section>'
}

function foodLink(url, text) {
  return '<a target="_blank" rel="noopener noreferrer" href="' + url + '">' + text + '</a>'
}

function update(root) {
  const pair = Array.from(root.querySelectorAll('.fm-choice'), slot => {
    const out = slot.querySelector('output')
    const halves = Number(out.dataset.halves)
    const item = portion(slot.querySelector('select').value, halves / 2)
    slot.querySelector('[data-step="-1"]').disabled = halves === 1
    slot.querySelector('[data-step="1"]').disabled = halves === 4
    out.textContent = fmt(item.count) + '×'
    out.setAttribute('aria-label', item.name + ', ' + fmt(item.count) + ' porsiyon, ' + fmt(item.weight) + ' gram')
    return item
  })
  root.querySelector('table').innerHTML = table(pair)
  root.querySelector('.fm-example').textContent = message(pair)
  root.querySelector('.fm-records').innerHTML = examples(pair)
}

export function wireFood(container) {
  const roots = container.matches?.('.food-matrix') ? [container] : container.querySelectorAll('.food-matrix')
  for (const root of roots) {
    if (root.dataset.foodReady) continue
    root.dataset.foodReady = 'true'
    root.addEventListener('change', e => {
      if (e.target.matches('select')) update(root)
    })
    root.addEventListener('click', e => {
      const button = e.target.closest('button[data-step]')
      if (!button) return
      const out = button.parentElement.querySelector('output')
      out.dataset.halves = String(Math.max(1, Math.min(4, Number(out.dataset.halves) + Number(button.dataset.step))))
      update(root)
    })
    update(root)
  }
}
