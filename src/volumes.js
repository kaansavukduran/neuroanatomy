import study from './volumeStudy.json' with {type:'json'}
import geometry from './volumes.json' with {type:'json'}

export const structures={
 caudate:{name:'Kaudat çekirdek',color:'#99a5ff',move:[-17,18],link:'striatum',role:'Bir seçim yaptığında sonucunu hatırlamana ve yeni bir yol denemene yardım eder.'},
 putamen:{name:'Putamen',color:'#63c8ef',move:[-22,-6],link:'striatum',role:'Öğrendiğin hareketleri başlatıp akıcı biçimde yapmana yardım eder.'},
 thalamus:{name:'Talamus',color:'#ffd16c',move:[23,14],link:'thalamus',role:'Göz, kulak ve deriden gelen haberleri beynin farklı bölgelerine iletir.'},
 hippocampus:{name:'Hipokampus',color:'#6ee1ca',move:[23,-19],link:'hippocampus',role:'Başına gelenleri ve nerede olduğunu hatırlamana yardım eder.'},
 amygdala:{name:'Amigdala',color:'#ff8a74',move:[-14,-22],link:'amygdala',role:'Senin için önemli bir olay olduğunda dikkatini o olaya yönlendirmene yardım eder.'}
}
export const structureKeys=Object.keys(structures)
export const studyLink='https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/#bhy090TB5'
export const volumeGroup=id=>study[id]
export const valueText=n=>n.toLocaleString('tr-TR',{minimumFractionDigits:1,maximumFractionDigits:1})
export const pair=(g,k)=>['L','R'].map(side=>valueText(study[g][k+'_'+side]))
// A volume ratio is cubic. Keep the shape of the template, scale about its own centre.
// Offsets make the two sides visible in the schematic comparison space.
export function pose(group,key,side,inlineScale=0){
 const id=key+'_'+side
 const {center,ml}=geometry[id]
 const [x,y]=structures[key].move
 const shift=inlineScale?[0,0,0]:[x,y,side==='L'?10:-10]
 const scale=Math.cbrt(study[group][id]/ml)/(inlineScale||1)
 return {scale,position:center.map((c,i)=>c*(1-scale)+shift[i]),anchor:center.map((c,i)=>c+shift[i])}
}
