// A scenario is a half-open interval [start, end), measured in civil days.
// Use UTC for arithmetic to exclude local clock changes. Clamp month ends once.
export const day=86400000
export const bound=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
export function addMonths(start,n){
 const d=new Date(start)
 const y=d.getUTCFullYear(),m=d.getUTCMonth()+n
 const last=new Date(Date.UTC(y,m+1,0)).getUTCDate()
 return Date.UTC(y,m,Math.min(last,d.getUTCDate()))
}
export function duration(start,years,months,days){
 const at=Date.parse(start)
 return bound(Math.trunc((addMonths(start,12*years+months)-at)/day+days),1,(addMonths(start,120)-at)/day)
}
export function parts(start,days){
 const at=Date.parse(start)
 let m=Math.min(120,Math.floor(days/30))
 while(m>0&&addMonths(start,m)>at+days*day)m--
 return [Math.floor(m/12),m%12,days-(addMonths(start,m)-at)/day]
}
export function totals(task,days,pct){
 const scheduled=Math.ceil(days*task.days/7)
 const active=Math.floor(scheduled*pct/100)
 return {active,scheduled,total:Math.round(active*task.amount*1000)/1000}
}
export function forecast(start,task,pct){
 return [1,6,12,60,120].map(months=>({months,...totals(task,duration(start,0,months,0),pct)}))
}
