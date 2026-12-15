import test from 'node:test'
import assert from 'node:assert/strict'
import {profiles} from '../src/profiles.js'
import {areas,parcels} from '../src/library.js'
import {totals,brainScale,cortexKeys,difference} from '../src/comparison.js'
import {structures,structureKeys,volumeGroup,pose} from '../src/volumes.js'
import geometry from '../src/volumes.json' with {type:'json'}
import cortical from '../src/cortical.json' with {type:'json'}
import {createBody} from '../src/bodyModel.js'
import {bodyLessons} from '../src/bodyLessons.js'

const groups=profiles.map(p=>p.id)
const near=(actual,expected,id)=>assert.ok(Math.abs(actual-expected)<1e-6,`${id} · ${actual} ≈ ${expected}`)

test('Tüm beyin ölçeği ilk MR’daki doku hacmini ve örneklem ağırlıklarını korur',()=>{
 // Hulshoff Pol et al., Table 1, Total brain, Scan 1 (mL).
 assert.deepEqual(totals,{
  cw:{n:6,ml:1248,sd:83},cm:{n:9,ml:1413,sd:132},
  tw:{n:8,ml:1338,sd:98},tm:{n:6,ml:1226,sd:128}
 })
 assert.deepEqual(new Set(groups),new Set(Object.keys(totals)))
 const mean=(6*1248+9*1413+8*1338+6*1226)/29
 assert.equal(brainScale(null),1)
 for(const id of groups)near(brainScale(id)**3*mean,totals[id].ml,id)
})

test('Derin yapılar tüm beyne eklenince merkezleri kaymaz ve hacim iki kez ölçeklenmez',()=>{
 for(const id of groups)for(const key of structureKeys)for(const side of ['L','R']){
  const k=key+'_'+side
  const {center,ml}=geometry[k]
  const outer=brainScale(id)
  const {scale,anchor,position}=pose(id,key,side,outer)
  assert.deepEqual(anchor,center,k)
  center.forEach((c,i)=>near(c*scale+position[i],c,k))
  near(ml*(outer*scale)**3,volumeGroup(id)[k],k)
 }
})

test('İki yarımkürede yüzey ve hacim karşılaştırması atlasla ve gösterilen hassasiyetle eşleşir',()=>{
 assert.equal(groups.reduce((n,id)=>n+cortical[id].n,0),140)
 assert.equal(new Set(cortexKeys).size,5)
 for(const k of cortexKeys){
  assert.ok(areas[k]?.short&&parcels.ids.includes(k),k)
  for(const side of ['L','R'])for(const id of groups){
   const [mm2,mm]=cortical[id][k+'_'+side]
   assert.ok(Number.isFinite(mm2)&&mm2>0&&Number.isFinite(mm)&&mm>0,k)
  }
 }
 for(const key of structureKeys)assert.ok(areas[structures[key].link],key)
 const positive=difference('area','tw','tm','frontalpole_R')
 assert.deepEqual([positive.a,positive.b,positive.delta],[268.38,249.88,18.5])
 const negative=difference('deep','cw','cm','caudate_R')
 assert.deepEqual([negative.a,negative.b,negative.delta],[4,4.2,-.2])
 const equal=difference('deep','cm','tw','thalamus_R')
 assert.deepEqual([equal.a,equal.b,equal.delta],[7.3,7.3,0])
 assert.equal(new Set([positive.color,negative.color,equal.color]).size,3)
 for(const [scope,keys] of [['area',cortexKeys],['deep',structureKeys]]){
  for(const key of keys)for(const side of ['L','R'])for(const g of groups)for(const r of groups){
   const id=key+'_'+side
   const value=group=>scope==='area'?cortical[group][id][0]:+volumeGroup(group)[id].toFixed(1)
   const {a,b,delta,color}=difference(scope,g,r,id)
   assert.equal(a,value(g),id)
   assert.equal(b,value(r),id)
   near(delta,a-b,id)
   assert.equal(color,delta>0?positive.color:delta<0?negative.color:equal.color,id)
  }
 }
})

const body=createBody(null,null)
const targets=new Map(body.targets.map(t=>[t.id,t]))
const lessons=new Map(bodyLessons.map(l=>[l.id,l]))

test('32 vücut hedefi atlas bağlantılı 97 adımı, kaynakları ve sınama sorularını açar',()=>{
 assert.equal(body.targets.length,32)
 assert.equal(bodyLessons.length,32)
 assert.equal(targets.size,32)
 assert.deepEqual(new Set(lessons.keys()),new Set(targets.keys()))
 assert.equal(bodyLessons.reduce((n,l)=>n+l.steps.length,0),97)
 assert.equal(new Set(bodyLessons.map(l=>l.question)).size,32)
 for(const l of bodyLessons){
  assert.ok(areas[l.area]?.name,l.id)
  assert.ok(['in','out','both'].includes(l.flow),l.id)
  assert.ok(l.steps.length>=3,l.id)
  for(const step of l.steps){
   assert.equal(step.length,3,l.id)
   assert.ok(step.every(s=>s.trim()),l.id)
   assert.notEqual(step[1],step[2],l.id)
  }
  assert.ok([l.name,l.nerve,l.group,l.simple,l.question,l.why,...l.options].every(s=>s.trim()),l.id)
  assert.equal(new Set(l.options).size,3,l.id)
  assert.ok(Number.isInteger(l.answer)&&l.answer>=0&&l.answer<l.options.length,l.id)
  const source=new URL(l.source)
  assert.equal(source.protocol,'https:',l.id)
  assert.notEqual(source.pathname,'/',l.id)
 }
})

test('Kafa sinirleri sırasıyla numaralanır ve duyu, motor veya karma akışı gösterir',()=>{
 const flows=['in','in','out','out','both','out','both','in','both','both','out','out']
 'I II III IV V VI VII VIII IX X XI XII'.split(' ').forEach((roman,i)=>{
  const lesson=lessons.get('cn'+(i+1))
  assert.equal(lesson.nerve.split(' ')[0],roman)
  assert.equal(lesson.flow,flows[i],roman)
 })
 assert.equal(lessons.get('cn2').area,'occipital')
 assert.equal(lessons.get('cn8').area,'temporal')
})

test('Her sinirin sahnede seçilebilir geometrisi, geçerli yolları ve uç etiketi vardır',()=>{
 for(const {id,meshes,anchor,curve,branches} of body.targets){
  assert.ok(meshes.length,id)
  for(const mesh of meshes){
   assert.equal(mesh.parent,body.root,id)
   assert.equal(mesh.userData.bodyId,id)
   const {position,normal}=mesh.geometry.attributes
   assert.ok(position.count>0&&normal.count===position.count,id)
   assert.ok(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite),id)
  }
  near(curve.getPoint(1).distanceTo(anchor),0,id)
  if(id==='cord')assert.equal(branches.length,1)
  else assert.deepEqual(branches.map(b=>b.side).sort(),['left','right'],id)
  for(const branch of branches){
   const length=branch.curve.getLength()
   assert.ok(Number.isFinite(length)&&length>0,id)
  }
 }
})

test('İki gözden gelen yollar birleşir, siyatik ve vagus dalları iki tarafta kesintisizdir',()=>{
 const branch=(id,side)=>targets.get(id).branches.find(b=>b.side===side).curve
 const left=branch('cn2','left'),right=branch('cn2','right')
 near(left.getPoint(0).distanceTo(right.getPoint(0)),0,'cn2')
 assert.ok(left.getPoint(1).x>0&&right.getPoint(1).x<0)
 for(const side of ['left','right']){
  for(const [parent,child] of [['sciatic','tibial'],['sciatic','fibular'],['cn10','stomach'],['cn10','intestine']]){
   near(branch(parent,side).getPoint(1).distanceTo(branch(child,side).getPoint(0)),0,child)
  }
 }
})

test('24 sabit karşılaştırma görünümü ve isabet haritası birlikte dağıtılır',async()=>{
 const {stat}=await import('node:fs/promises')
 for(const group of groups)for(const ref of groups)if(group!==ref){
  for(const metric of ['deep','area'])for(const suffix of ['.webp','-map.png']){
   const name=['diff',metric,group,ref].join('-')+suffix
   assert.ok((await stat(new URL('../public/'+name,import.meta.url))).size>100,name)
  }
 }
})
