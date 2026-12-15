const units = {
  yıl: ['year', 'years'], ay: ['month', 'months'], hafta: ['week', 'weeks'], gün: ['day', 'days'],
  bulmaca: ['puzzle', 'puzzles'], parti: ['game', 'games'], sayfa: ['page', 'pages'], soru: ['problem', 'problems'],
  dakika: ['minute', 'minutes'], kart: ['card', 'cards'], sözcük: ['word', 'words'], saat: ['hour', 'hours'],
  öğün: ['meal', 'meals'], porsiyon: ['serving', 'servings'], gram: ['gram', 'grams'], dk: ['min', 'min'],
  g: ['g', 'g'], mg: ['mg', 'mg'], 'µg': ['µg', 'µg']
}
const months = {Oca:'Jan', Şub:'Feb', Mar:'Mar', Nis:'Apr', May:'May', Haz:'Jun', Tem:'Jul', Ağu:'Aug', Eyl:'Sep', Eki:'Oct', Kas:'Nov', Ara:'Dec'}
const decimal = new Intl.NumberFormat('en-US', {maximumFractionDigits:3})
const value = text => Number(text.replaceAll('.', '').replace(',', '.'))
const number = text => decimal.format(value(text))
const quantity = (n,unit) => number(n)+' '+units[unit][value(n)===1?0:1]
const amount = /^([\d.,]+) (yıl|ay|hafta|gün|bulmaca|parti|sayfa|soru|dakika|kart|sözcük|saat|öğün|porsiyon|gram|dk|g|mg|µg)$/
const period = /^(?:\d+ yıl ?)?(?:\d+ ay ?)?(?:\d+ gün)?$/

// Match complete dynamic labels. The caller handles ordinary dictionary entries.
export function sandboxTranslate(key,translate){
  if(typeof key!=='string' || !key)return null
  let m=key.match(amount)
  if(m)return quantity(m[1],m[2])
  if((m=key.match(/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)\.? (\d{4})$/)))return m[1]+' '+months[m[2]]+' '+m[3]
  if((m=key.match(/^(\d+) planlı günden (\d+) gün$/)))return number(m[2])+' of '+number(m[1])+' scheduled '+(m[1]==='1'?'day':'days')
  if((m=key.match(/^(\d+) \/ (\d+) gün$/)))return number(m[1])+' / '+quantity(m[2],'gün')
  if((m=key.match(/^Haftada (\d+) gün$/)))return quantity(m[1],'gün')+' per week'
  if((m=key.match(/^Planında (.+)$/)) && amount.test(m[1]))return 'In your plan '+sandboxTranslate(m[1],translate)
  if((m=key.match(/^%(\d+)( devamlılık)?$/)))return m[1]+'%'+(m[2]?' consistency':'')
  const over=key.endsWith(' boyunca')
  const span=over?key.slice(0,-8):key
  if(span && period.test(span)){
    const parts=[...span.matchAll(/(\d+) (yıl|ay|gün)/g)]
    if(parts.length)return (over?'Over ':'')+parts.map(p=>quantity(p[1],p[2])).join(' ')
  }
  if((m=key.match(/^(\d+) gün × (.+?) = (.+?)\.$/)) && amount.test(m[2])&&amount.test(m[3])){
    return quantity(m[1],'gün')+' × '+sandboxTranslate(m[2],translate)+' = '+sandboxTranslate(m[3],translate)+'.'
  }
  if((m=key.match(/^(.+), ([\d.,]+) porsiyon, ([\d.,]+) gram$/)))return translate(m[1])+', '+quantity(m[2],'porsiyon')+', '+quantity(m[3],'gram')
  if((m=key.match(/^(· )?(.+) \(([\d.,]+) g\)\. FDC (\d+)\.$/)))return (m[1]||'')+translate(m[2])+' ('+number(m[3])+' g). FDC '+m[4]+'.'
  if((m=key.match(/^(\d+(?:,\d+)?)×$/)))return number(m[1])+'×'
  if((m=key.match(/^(Sol üst|Üst orta|Sağ üst|Sol orta|Merkez|Sağ orta|Sol alt|Alt orta|Sağ alt)(, [123](?: [✓×])?)$/)))return translate(m[1])+m[2]
  if((m=key.match(/^([123]) hangi karedeydi\? Oraya dokun\.$/)))return 'Which square held '+m[1]+'? Tap it.'
  if((m=key.match(/^([0-3]) \/ 3 doğru sıra(?: · Önceki tur ([0-3]) \/ 3)?$/)))return m[1]+' / 3 in the right order'+(m[2]?' · Last round '+m[2]+' / 3':'')
  return null
}
