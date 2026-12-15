import {medSensory} from './medSensory.js'
import {sequence} from './learningPath.js'
import {medFoundation} from './medFoundation.js'
import {medTracts} from './medTracts.js'
import {medCircuits} from './medCircuits.js'

const group=(unit,items)=>items.map(item=>({
 ...item,unit,clinicalCase:true,sources:[item.source],
 steps:item.steps.map(([title,simple,detail])=>({title,simple,clinical:detail}))
}))
export const cases=[
 ...group('Kesitler, gelişim ve dolaşım',medFoundation),
 ...group('Omurilik ve beyin sapı',medTracts),
 ...group('Duyu yolları ve refleksler',medSensory),
 ...group('Devreler ve klinik bulgular',medCircuits)
]
export const blocks=[...new Set(cases.map(item=>item.unit))]
export const order=sequence.flatMap(unit=>unit.lessons)
export function caseHint(item){
 if(['tr-on-kord','tr-sirinks','tr-kombine'].includes(item.id))return 'Omurilik beyin sapının altında devam eder. Modelde beyin sapı yalnızca yön bulman için işaretli.'
 return 'Bu vaka eğitim için kurgulandı. İşaret, anlatılan devredeki bir durağı ya da komşu bir bölgeyi gösterir. Hasarın yeri ve sınırları modelden okunamaz.'
}
