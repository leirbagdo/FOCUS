// Fixed original 2027 plan: 52 Monday–Friday weeks, 180 minutes per day.
export function buildPlan(phases){
 const out=[];let offset=0;
 for(const [phaseIndex,p] of phases.entries()){
  const count=p.weeks*5;
  for(let day=0;day<count;day++){
   const i=offset+day,dt=new Date(Date.UTC(2027,0,4+Math.floor(i/5)*7+i%5));
   const topicIndex=Math.min(p.topics.length-1,Math.floor(day*p.topics.length/count));
   out.push({date:dt.toISOString().slice(0,10),topic:p.topics[topicIndex],phaseIndex,phase:p.name,targets:p.targets,minutes:180,week:Math.floor(i/5)+1});
  }
  offset+=count;
 }
 return out;
}
export function suggestMock(catalog,selection,ordinal){
 const all=catalog.filter(e=>e.selection===selection);
 const regular=selection==='ENEM'?all.filter(e=>e.application==='Regular'):all;
 const pool=regular.length?regular:all;
 return pool[ordinal%pool.length]||null;
}
export function matchesCatalog(catalog,selection,year){
 return catalog.filter(e=>(!selection||selection==='Todos'||selection===e.selection)&&(!year||+year===e.year));
}
