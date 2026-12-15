import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {systemsA} from '../src/systemsA.js'
import {systemsB} from '../src/systemsB.js'
import {eyeLessons} from '../src/eyeLessons.js'
import {createGeneralModel} from '../src/generalModel.js'
import {createEyeModel} from '../src/eyeModel.js'
import {basics} from '../src/basics.js'
import {tours} from '../src/tours.js'
import {allLessons} from '../src/library.js'
import {setLanguage,translate,lessonLatin} from '../src/lang.js'

const body=[...systemsA,...systemsB]
const atlas=[...body,...eyeLessons]
test('Vücut ve göz atlasında her yapı iki dilde, Latince adlı ve kaynaklı',()=>{
 assert.equal(body.length,70)
 assert.equal(new Set(body.map(d=>d.system)).size,12)
 assert.equal(eyeLessons.length,32)
 assert.equal(new Set(atlas.map(d=>d.id)).size,102)
 for(const d of atlas){
   assert.ok(d.latin.trim(),d.id)
   assert.equal(new URL(d.source).protocol,'https:')
   assert.equal(d.steps.length,4,d.id)
   assert.ok(d.options[d.answer],d.id)
   assert.equal(d.options.length,3)
   for(const text of [d.name,...d.steps,d.question,...d.options,d.why]){
     assert.equal(text.length,2,d.id)
     assert.ok(text.every(s=>s.trim().length>0),d.id)
   }
 }
})
test('Yön, hareket ve organ turları yalnız seçilebilen yapılara gider',()=>{
 const guides=[...basics,...tours]
 assert.equal(new Set(guides.map(t=>t.id)).size,13)
 assert.equal(guides.flatMap(t=>t.steps).length,73)
 for(const g of guides){
   assert.ok(g.latin&&g.title.length===2&&g.source.startsWith('https://'))
   for(const [id,tr,en] of g.steps){
     assert.ok(body.some(d=>d.id===id)&&tr&&en,g.id+' '+id)
   }
 }
})
test('Göz ve vücut mesh, etiket ve sabit görünümleri aynı yapılara bağlı',()=>{
 const buffer=readFileSync('public/body.bin')
 const data=buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength)
 const full=createGeneralModel(null,data)
 const eye=createEyeModel()
 const views=JSON.parse(readFileSync('public/anatomy/views.json'))
 for(const [key,model,items] of [['eye',eye,eyeLessons],['body',full,body]]){
    assert.equal(model.targets.length,items.length)
    for(const item of items){
      const d=model.targets.find(t=>t.id===item.id)
      assert.equal(d.system,item.system,item.id)
      model.highlight(item.id,item.system)
      assert.ok(d.meshes.some(m=>m.visible)&&d.visible!==false,item.id)
      assert.ok(d.anchor.toArray().every(Number.isFinite))
      const mark=views[key+'-'+item.id].find(([id])=>id===item.id)
      assert.ok(mark&&Math.abs(mark[1])<.5&&Math.abs(mark[2])<.5,item.id)
    }
 }
 for(const key of Object.keys(views)){
   const image=readFileSync('public/anatomy/'+key+'.webp')
   assert.equal(image.toString('ascii',8,12),'WEBP',key)
 }
 const paths=JSON.parse(readFileSync('public/anatomy/rays.json'))
 assert.equal(paths.length,9)
 eye.rays.forEach(({path,scene,start,end,head},i)=>{
   eye.highlight(null,scene==='cells'?'cells':'optics')
   eye.animate((start+end)/2)
   assert.ok(head.visible)
   assert.ok(head.position.distanceTo(path.getPointAt(.5))<1e-5)
   assert.equal(paths[i].scene,scene)
   assert.deepEqual(paths[i].points,path.getSpacedPoints(80).map(p=>[Number(p.x.toFixed(4))||0,Number(p.y.toFixed(4))||0]))
 })
})
test('155 ders ve vakanın açıklamaları, soruları ve bölüm terimleri iki dilde çalışır',()=>{
 setLanguage('en')
 for(const d of allLessons){
   assert.ok(lessonLatin(d),d.id)
   for(const text of [d.title,...d.steps.flatMap(Object.values),d.question,d.why]){
     assert.notEqual(translate(text),text,d.id)
   }
 }
 assert.equal(translate('Gözden beyne'),'From eye to brain')
 assert.equal(translate('Anatomi'),'Anatomy')
 assert.equal(translate('3.652 bulmaca'),'3,652 puzzles')
 setLanguage('tr')
 assert.equal(translate('Gözden beyne'),'Gözden beyne')
})
