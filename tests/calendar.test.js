import test from 'node:test'
import assert from 'node:assert/strict'
import {duration,parts,totals,forecast,addMonths} from '../src/calendar.js'
test('Takvim 6 yıl 3 ay 14 günü ve ayın sonunu tam korur',()=>{
 const start='2026-01-01'
 const n=duration(start,6,3,14)
 assert.equal(n,(Date.parse('2032-04-15')-Date.parse(start))/86400000)
 assert.deepEqual(parts(start,n),[6,3,14])
 assert.equal(new Date(addMonths('2024-01-31',1)).toISOString().slice(0,10),'2024-02-29')
 assert.equal(duration('2024-02-29',1,0,0),365)
})
test('Kaydırıcıdaki her gün aynı tarihi geri üretir, üst sınır 10 yıl',()=>{
 for(const start of ['2024-02-29','2025-01-31','2026-08-12']){
  const max=duration(start,10,0,0)
  for(let d=1;d<=max;d++)assert.equal(duration(start,...parts(start,d)),d)
  assert.equal(duration(start,11,3,20),max)
  assert.equal(duration(start,0,0,0),1)
 }
})
test('Haftalık sıklık, devam yüzdesi ve çalışma süresi birbirinden bağımsız',()=>{
 const task={days:7,amount:1}
 assert.deepEqual(totals(task,31,100),{active:31,scheduled:31,total:31})
 assert.deepEqual(totals({days:3,amount:20},14,50),{active:3,scheduled:6,total:60})
 assert.equal(totals({days:7,amount:.5},13,100).total,6.5)
 assert.equal(totals(task,120,0).active,0)
 assert.equal(forecast('2026-01-01',task,100)[0].total,31)
 assert.equal(forecast('2026-01-01',task,100).at(-1).total,3652)
})
