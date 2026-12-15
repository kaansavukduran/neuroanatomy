import {profiles} from './profiles.js'
import {structures,structureKeys,pair,volumeGroup,studyLink} from './volumes.js'
import {totals,difference} from './comparison.js'
import {ico} from './icons.js'

const options=[['all','Genel','Ortak atlas'],...profiles.map(p=>[p.id,({cw:'Kadın',cm:'Erkek'})[p.id]||p.name,p.name])]
const picker=document.getElementById('groups')
const caption=document.getElementById('part-caption')
const summary=document.getElementById('summary')
export function initPicker(select){
 picker.innerHTML='<legend class="sr-only">Araştırma grubu</legend>'+options.map(([id,name,title])=>
   '<input type="radio" class="sr-only" name="group" id="group-'+id+'" value="'+id+'" '+(id==='all'?'checked':'')+'><label for="group-'+id+'" title="'+title+'">'+name+'</label>').join('')
 picker.addEventListener('change',e=>select(e.target.value))
}
export function updatePicker(profile,view,areas){
 document.getElementById('group-'+(profile?.id||'all')).checked=true
 document.getElementById('atlas').classList.toggle('has-lobe',!!view.lobe)
 const measure=view.layer==='measure'
 summary.hidden=!profile
 const group=profile&&volumeGroup(profile.id)
 const id=view.selection
 if(profile)summary.innerHTML=measure?'<button class="groupInfo" data-action="profiles">'+ico('Info',16)+profile.name+' · '+group.n+' kişi</button>'+
   (id?'<button class="groupShow" data-action="anatomy:'+structures[id].link+'">Atlastaki yeri'+ico('ArrowRight',15)+'</button>':'<span>Bir yapı seç</span>'):
   '<button class="groupInfo" data-action="profiles" title="Tüm beyin · Örneklem ortalaması">'+ico('Info',16)+totals[profile.id].ml+' mL</button>'+
   '<button class="groupShow" data-action="diff" aria-pressed="'+!!view.diff+'">'+ico('Scale',16)+'Farklar</button>'+
   '<button class="groupShow" data-action="volumes">'+ico('Layers',16)+'İç yapılar</button>'
 const area=view.lobe&&id?areas[id]:null
 if(view.diff&&view.diffKey){
  const k=view.diffKey
  const cortex=view.diff==='area',unit=cortex?'mm²':'mL'
  const signed=side=>{
   const {color,delta}=difference(view.diff,view.group,view.reference,k+'_'+side)
   return '<span style="color:'+color+'">'+(delta>0?'+':'')+delta.toLocaleString('tr-TR')+' '+unit+'</span>'
  }
  caption.hidden=false
  caption.innerHTML='<strong>'+(cortex?areas[k].short:structures[k].name)+'</strong><div>Sol '+signed('L')+' · Sağ '+signed('R')+'</div>'
  return
 }
 caption.hidden=!(id&&measure)&&!area
 if(measure&&id){
  const [left,right]=pair(profile.id,id)
  caption.innerHTML='<div><span class="swatch" style="--part:'+structures[id].color+'"></span><strong>'+structures[id].name+'</strong> · Ortalama hacim</div><div>Sol '+left+' mL · Sağ '+right+' mL</div>'
 }else if(area){
  const task=functions[id]
  const html='<div><span class="swatch" style="--part:'+area.color+'"></span><a href="#atlas/'+view.lobe+'" data-action="area:'+view.lobe+'">'+areas[view.lobe].name+'</a> · <strong>'+area.short+'</strong></div><div>'+area.name+'</div><span>'+task+'</span>'
  if(caption.innerHTML!==html)caption.innerHTML=html
 }else caption.textContent=''
}
const functions={
 caudalmiddlefrontal:'Bakışını bir hedefe çevirmeye yardım eder.',
 lateralorbitofrontal:'Beklediğin sonuç değişince yeni bir seçim yapmana yardım eder.',
 medialorbitofrontal:'Seçeneklerin o andaki değerini tartmaya yardım eder.',
 paracentral:'Bacağın hareketine ve duyusuna katılır.',
 parsopercularis:'Konuşurken sesleri sıraya koymaya yardım eder.',
 parsorbitalis:'Bir sözün bağlama uygun anlamını bulmaya yardım eder.',
 parstriangularis:'Söylemek istediğin kelimeyi seçmeye yardım eder.',
 precentral:'İsteyerek yaptığın hareketleri başlatmaya yardım eder.',
 rostralmiddlefrontal:'Bir kuralı akılda tutup uygulamaya yardım eder.',
 superiorfrontal:'Bir hareket dizisini başlatmaya yardım eder.',
 frontalpole:'Bir işle uğraşırken sonraki adımı aklında tutmaya yardım eder.',
 inferiorparietal:'Farklı duyulardan gelen ipuçlarını birleştirir.',
 postcentral:'Dokunuşun yerini ve şiddetini ayırt etmeye yardım eder.',
 precuneus:'Bir yeri gözünün önüne getirmeye yardım eder.',
 superiorparietal:'Elinin yerini görme bilgisiyle eşleştirmeye yardım eder.',
 supramarginal:'Konuşma seslerini kısa süre akılda tutmaya yardım eder.',
 bankssts:'Bir başkasının nereye baktığını fark etmeye yardım eder.',
 entorhinal:'Yürürken konumun değiştiğini izlemeye yardım eder.',
 fusiform:'Yüzleri ve nesneleri ayırt etmeye yardım eder.',
 inferiortemporal:'Farklı açılardan gördüğün nesneleri tanımaya yardım eder.',
 middletemporal:'Sözcüklerin anlamlarına ulaşmaya yardım eder.',
 parahippocampal:'Mekânları ve içindeki eşyaların düzenini hatırlamaya yardım eder.',
 superiortemporal:'Sesleri ve konuşmayı ayırt etmeye yardım eder.',
 temporalpole:'Bir nesneyle ilgili farklı bilgileri bir araya getirir.',
 transversetemporal:'Seslerin inceliğini ve kalınlığını ayırt etmeye yardım eder.',
 cuneus:'Bakışının altındaki görüntüleri işlemeye katılır.',
 lateraloccipital:'Nesnelerin biçimini ayırt etmeye yardım eder.',
 lingual:'Bakışının üstündeki görüntüleri işlemeye katılır.',
 pericalcarine:'Gördüğün yerin ilk görsel haritalarından birini oluşturur.'
}
const bar=(n)=>'<span class="measure-cell" style="--extent:'+Number(n.replace(',','.'))*12.5+'%">'+n+'</span>'
function comparison(g,k,label,command,active){
 const [left,right]=pair(g,k)
 return '<button class="measure-row" data-action="'+command+'" aria-pressed="'+active+'"><span>'+label+'</span>'+bar(left)+bar(right)+'</button>'
}
export function measurements(profile,selected){
 const item=structures[selected]
 const header='<div class="measure-row colheads"><span>Ortalama hacim</span><span>Sol (mL)</span><span>Sağ (mL)</span></div>'
 return '<div class="lesson measurements"><div class="row-title">'+ico('Brain')+'<strong>'+profile.name+' · '+volumeGroup(profile.id).n+' kişi</strong></div>'+
 '<h1>'+(item?item.name:'Beynin iç yapıları')+'</h1>'+
 (item?'<p class="lead">'+item.role+'</p>':'<p>Bir yapı seç. Grubu değiştirerek sağ ve sol taraftaki ortalama hacimleri karşılaştır.</p>')+
 '<p class="muted">Ortak şablondaki beş yapının büyüklüğü seçili grubun ölçülerine göre gösterilir. Şekiller ve aralarındaki mesafeler temsilidir.</p>'+
 header+structureKeys.map(k=>comparison(profile.id,k,'<i class="swatch" style="--part:'+structures[k].color+'"></i>'+structures[k].name,'sample:'+k,selected===k)).join('')+
 (item?'<h2>'+item.name+' · Dört grup</h2>'+header+profiles.map(p=>comparison(p.id,selected,p.name,'profile:'+p.id,p===profile)).join('')+
 '<button class="btn wide" data-action="anatomy:'+item.link+'">'+ico('LocateFixed')+'Atlastaki yerini gör</button>':'')+
 '<p class="muted">Hacim bir yapının kapladığı yerdir. Bu ortalamalar bir kişinin kimliğini veya becerilerini göstermez.</p>'+
 '<button class="row" data-action="profiles">'+ico('Info')+'Ölçümler nasıl elde edildi?'+ico('ChevronRight')+'</button>'+
 '<a href="'+studyLink+'" target="_blank" rel="noopener noreferrer">Manzouri ve Savic · Tablo 4 '+ico('ArrowUpRight',15)+'</a></div>'
}
