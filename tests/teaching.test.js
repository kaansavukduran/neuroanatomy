import test from 'node:test'
import assert from 'node:assert/strict'
import {regions} from '../src/atlas.js'
import {cortex} from '../src/cortex.js'
import {depths} from '../src/depths.js'
import {medFoundation} from '../src/medFoundation.js'

function validText(...texts) {
 for (const t of texts) assert.ok(typeof t==='string' && t.trim().length>0,t)
}
function validQuiz(row,n) {
 assert.equal(row.options.length,n)
 assert.equal(new Set(row.options).size,n)
 assert.ok(Number.isInteger(row.answer) && row.answer>=0 && row.answer<n)
 validText(row.why,...row.options)
 assert.equal(new URL(row.source).protocol,'https:')
}
test('Tüm beyin bölgeleri ayrı bir örnek, üç adım ve bir soruyla açılır',()=>{
 assert.deepEqual(new Set(Object.keys(depths)),new Set(Object.keys({...regions,...cortex})))
 const questions=new Set()
 for(const c of Object.values(depths)){
  validText(c.cue,c.ask)
  assert.ok(!questions.has(c.ask),c.ask)
  questions.add(c.ask)
  assert.equal(c.flow.length,3)
  for(const s of c.flow){assert.equal(s.length,2);validText(...s)}
  validQuiz(c,2)
 }
})
test('Klinik temel dersleri üç aşamada iki anlatım derinliği ve kaynak sunar',()=>{
 const ids=new Set()
 assert.ok(medFoundation.length>=10)
 for(const l of medFoundation){
  assert.ok(l.id.startsWith('fo-')&&!ids.has(l.id),l.id)
  ids.add(l.id)
  assert.ok(Object.hasOwn(regions,l.region),l.region)
  validText(l.title,l.question)
  assert.equal(l.steps.length,3)
  for(const s of l.steps){assert.equal(s.length,3);validText(...s);assert.notEqual(s[1],s[2])}
  validQuiz(l,3)
 }
})

import {allLessons,library,areas,anchorFor} from '../src/library.js'
import {sequence,institutions,textbooks} from '../src/learningPath.js'
import {cases,blocks,order} from '../src/academy.js'
import {habitsHealth} from '../src/habitsHealth.js'
import {habitsMind} from '../src/habitsMind.js'
test('Öğrenme yolunda her ders bir kez geçer, her vaka üç basamakta bir soruya bağlanır',()=>{
 assert.equal(sequence.length,12)
 assert.equal(order.length,112)
 assert.deepEqual(new Set(order),new Set(library.map(l=>l.id)))
 assert.equal(blocks.length,4)
 assert.equal(cases.length,43)
 assert.equal(new Set(allLessons.map(l=>l.id)).size,155)
 for(const l of cases){
   assert.ok(areas[anchorFor(l.region)],l.id)
   validText(l.id,l.title,l.unit,l.question)
   validQuiz(l,3)
   assert.equal(l.steps.length,3)
   for(const s of l.steps)validText(s.title,s.simple,s.clinical)
 }
 for(const group of sequence)validText(group.goal,group.task,group.title)
 for(const row of [...institutions,...textbooks]){
   assert.equal(new URL(row.url).protocol,'https:')
   validText(row.scope,row.title)
 }
})
test('Etkinlik miktarları, araştırma kaynakları ve model işaretleri tutarlıdır',()=>{
 const habits=[...habitsHealth,...habitsMind]
 assert.equal(new Set(habits.map(h=>h.id)).size,17)
 for(const h of habits){
  assert.ok(h.min>0&&h.step>0&&h.min<=h.amount&&h.amount<=h.max,h.id)
  assert.ok((h.amount-h.min)%h.step===0,h.id)
  assert.ok(h.days>0&&h.days<=7)
  assert.ok(h.regions.every(id=>regions[id]),h.id)
  assert.equal(new URL(h.source).protocol,'https:')
  validText(h.simple,h.mechanism,h.practice,h.study,h.level,h.safety,h.evidence,h.skill)
 }
})
