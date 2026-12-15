
const locations=['Sol üst','Üst orta','Sağ üst','Sol orta','Merkez','Sağ orta','Sol alt','Alt orta','Sağ alt']
let previous=null
function pattern(){
 const remaining=locations.map((_,i)=>i)
 return Array.from({length:3},()=>remaining.splice(Math.floor(Math.random()*remaining.length),1)[0])
}
export function recall(modal){
 modal('Üç yeri hatırla','<div class="sb-memory"></div>')
 const root=document.querySelector('.sb-memory')
 let cells=pattern(),picks=[],stage=0
 function draw(){
   const reading=stage===0,playing=stage===1
   const visible=playing?picks:cells
   const score=previous
   const result=picks.reduce((t,key,i)=>t+Number(key===cells[i]),0)
   const message=reading?'1, 2 ve 3 nerede? İstediğin kadar bak. Hazır olduğunda sayıları gizle.':playing?`${picks.length+1} hangi karedeydi? Oraya dokun.`:`${result} / 3 doğru sıra${score===null?'':` · Önceki tur ${score} / 3`}`
   if(stage===2)previous=result
   const grid=locations.map((label,i)=>{
      const n=visible.indexOf(i)+1
      const selected=!!n
      const answer=stage===2&&selected?(picks[n-1]===i?' ✓':' ×'):''
      return `<button data-square="${i}" ${playing&&!selected?'':'disabled'} aria-label="${label}${selected?', '+n+answer:''}" class="${selected?'lit':''}">${selected?n+answer:''}</button>`
   }).join('')
   const cmd=reading?'Sayıları gizle':playing?'Son dokunuşu geri al':'Başka bir sıra dene'
   root.innerHTML=`<p tabindex="-1" role="status">${message}</p><div class="recall-grid">${grid}</div>
   ${stage===2?`<p>Yukarıda doğru sıra var. Senin sıran <strong>${picks.map(k=>locations[k]).join(' → ')}</strong>.</p>`:''}
   <button data-memory="step" class="${playing?'btn':'primary'} wide" ${playing&&!picks.length?'disabled':''}>${cmd}</button>
   <details ${stage===2?'open':''}><summary>Beynim ne yaptı?</summary><p>Görme alanları sayıları ayırt etmene, parietal ve frontal ağlar yerleri ve sırayı kısa süre aklında tutmana yardım eder.</p><p>Her turda yeni bir sıra gelir. Alışmak ve dikkatin sonucu etkileyebilir. Puan yalnız bu turda doğru sırayla seçtiğin kareleri sayar. Buradan zekâ veya bir alışkanlığın etkisi ölçülemez.</p><button class="link" data-action="area:parietal">Parietal lobu aç</button></details>`
 }
 root.onclick=e=>{
  const el=e.target.closest('button')
  if(!el||el.disabled)return
  if(el.dataset.square!==undefined&&stage===1){
   picks.push(+el.dataset.square)
   if(picks.length===cells.length)stage=2
  }else if(el.dataset.memory){
   if(stage===1)picks.pop()
   else if(!stage)stage=1
   else {cells=pattern();picks=[];stage=0}
  }else return
  draw()
  root.querySelector('p').focus({preventScroll:true})
 }
 draw()
}
