import {profiles} from './profiles.js'
import cortical from './cortical.json' with {type:'json'}
import {volumeGroup,structures,structureKeys,studyLink} from './volumes.js'
import {ico} from './icons.js'

const totals={
 cw:{n:6,ml:1248,sd:83},cm:{n:9,ml:1413,sd:132},
 tw:{n:8,ml:1338,sd:98},tm:{n:6,ml:1226,sd:128}
}
const mean=Object.values(totals).reduce((sum,d)=>sum+d.n*d.ml,0)/29
const brainScale=id=>id?Math.cbrt(totals[id].ml/mean):1
const polLink='https://doi.org/10.1530/eje.1.02248'
const cortexKeys=['frontalpole','precentral','postcentral','inferiorparietal','fusiform']
const areaLink='https://www.biorxiv.org/content/10.1101/861864v1.full.pdf#page=31'
function difference(scope,g,r,id){
 const digits=scope==='area'?2:1
 const value=group=>scope==='area'?cortical[group][id][0]:volumeGroup(group)[id]
 const a=+value(g).toFixed(digits),b=+value(r).toFixed(digits)
 const delta=+(a-b).toFixed(digits)
 const color=delta>0?'#ff9259':delta<0?'#57d8ff':'#a9afbd'
 return {a,b,delta,color}
}
const scaleInfo=`<h3>Tüm beyin · 29 kişi</h3>
<p>Utrecht’teki ilk MR çekiminde ölçülen beyin hacmine göre ortak modelin üç boyutu birlikte değişir. Dört grup aynı bakış açısını paylaşır. Gözler ve sinirler şematik çizilmiştir.</p>
${profiles.map(p=>{const d=totals[p.id];return `<p>${p.name} · ${d.n} kişi · ${d.ml} ± ${d.sd} mL</p>`}).join('')}
<p>± işareti standart sapmayı gösterir. Bu küçük örneklemde kafa içi hacim hesaba katıldığında araştırmacılar toplam beyin hacminde anlamlı grup farkı saptamadı. Ortalamalar kimliği veya zekâyı göstermez.</p>
<a href="${polLink}" target="_blank" rel="noopener noreferrer">Hulshoff Pol ve ark. (2006) · Tablo 1</a>
<h3>Korteks yüzeyi · 140 kişi</h3>
<p>Her yarımkürede beş alanın ortalaması ayrı bir çalışmadan alınmıştır. Sayılar ön baskıdaki Tablo 4’ten gelir. Yüzey alanı kıvrımların kapladığı alandır. Çalışmada korteks kalınlığı için anlamlı grup farkı bulunmadı.</p>
<a href="${areaLink}" target="_blank" rel="noopener noreferrer">Ön baskı · Tablo 4</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/32776583/" target="_blank" rel="noopener noreferrer">Hakemli özet</a>`
function comparison(view,regions){
 const {diff,group:g,reference:r,diffKey}=view
 const area=diff==='area'
 const keys=area?cortexKeys:structureKeys
 const unit=area?'mm²':'mL',title=area?'Yüzey alanı':'İç hacim'
 const number=n=>n.toLocaleString('tr-TR',{minimumFractionDigits:area?2:1,maximumFractionDigits:area?2:1})
 const name=id=>profiles.find(p=>p.id===id).name
 const label=k=>area?regions[k].short:structures[k].name
 const fmt=x=>`${x.delta>0?'+':''}${number(x.delta)}`
 const value=(k,side)=>{
  const x=difference(diff,g,r,k+'_'+side)
  return `<span style="color:${x.color}">${fmt(x)}</span>`
 }
 const key=keys.includes(diffKey)?diffKey:keys[0]
 const detail=['L','R'].map((side,i)=>{
   const id=key+'_'+side,x=difference(diff,g,r,id)
   const thick=area?`<br>Kalınlık · ${number(cortical[g][id][1])} ve ${number(cortical[r][id][1])} mm`:''
   return `<p><strong>${i?'Sağ':'Sol'}</strong> · ${number(x.a)} ve ${number(x.b)} ${unit}${thick}</p>`
 }).join('')
 const people=id=>area?cortical[id].n:volumeGroup(id).n
 return `<div class="lesson difference">
 <div class="row-title">${ico('Scale')} Grup karşılaştırması</div>
 <h1>${name(g)}</h1>
 <label for="ref-group">Hangi grupla karşılaştıralım?</label>
 <select id="ref-group">${profiles.filter(p=>p.id!==g).map(p=>`<option value="${p.id}" ${p.id===r?'selected':''}>${p.name}</option>`).join('')}</select>
 <div class="choice">${[['deep','İç hacim'],['area','Korteks yüzeyi']].map(([id,n])=>`<button data-action="metric:${id}" aria-pressed="${diff===id}">${n}</button>`).join('')}</div>
 <p>İlk grubun ortalaması <b class="higher">turuncuda daha büyük (+)</b>, <b class="lower">mavide daha küçük (−)</b>. Saydam kısımlarda ölçüm gösterilmiyor veya yuvarlanmış değerler aynı. Gözler yön bulmana yardımcı olur.</p>
 <div class="measure-row colheads"><span>${title} farkı</span><span>Sol (${unit})</span><span>Sağ (${unit})</span></div>
 ${keys.map(k=>`<button class="measure-row" data-action="compare:${k}" aria-pressed="${key===k}"><span>${label(k)}</span>${value(k,'L')}${value(k,'R')}</button>`).join('')}
 <div aria-live="polite"><h2>${area?regions[key].name:label(key)}</h2>
 <p class="muted">${name(g)} (${people(g)} kişi) ve ${name(r)} (${people(r)} kişi)</p>${detail}</div>
 <button class="btn" data-action="anatomy:${area?key:structures[key].link}">${ico('LocateFixed')}Atlastaki yerini gör</button>
 <p class="muted">Renkler yalnızca bu örneklemin ham ortalamalarını karşılaştırır. İstatistiksel anlamlılık, beceri veya kişinin kimliği hakkında sonuç vermez. ${area?'Alanlar ön baskıdan alınmıştır. Kalınlık renkleri etkilemez.':'Hacimler 0,1 mL hassasiyetle karşılaştırılır.'}</p>
 <a href="${area?areaLink:studyLink}" target="_blank" rel="noopener noreferrer">${area?'Sorouri Khorashad ve ark. · Ön baskı':'Manzouri ve Savic'} · Tablo 4 ${ico('ArrowUpRight',15)}</a>
 <h2>Tüm beyin ölçeği</h2><p>${name(g)} · ${totals[g].ml} mL<br>${name(r)} · ${totals[r].ml} mL</p>
 <p class="muted">Boyut için ayrı bir çalışmadaki 29 kişinin ortalamaları kullanılır. Üç çalışma farklı insanları inceledi. Bölgelerin biçimi ortak bir atlasa dayanır.</p>
 <button class="row" data-action="profiles">${ico('Info')}Örneklemler ve kaynaklar${ico('ChevronRight')}</button></div>`
}

export {totals,brainScale,cortexKeys,difference,scaleInfo,comparison}
