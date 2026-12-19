// Conservative candidate generator. No PDF text or images are persisted.
// Layout and answer assignments are never deemed verified by this module.
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
const normalize=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const heading=t=>{
 const a=t.trim().match(/^(?:quest(?:ão|ao|ões|oes)\s*(?:n[º°o.]?\s*)?|quest\.?\s*)(\d{1,3})(?:\b|$)/iu);
 if(a)return {number:+a[1],explicit:true};
 const b=t.trim().match(/^(\d{1,3})\s*[.)–-]\s+(?=\S)/u);
 return b?{number:+b[1],explicit:false}:null;
};
export function pageLines(content,viewport){
 const parts=[];
 for(const item of content.items||[]){
  if(!item.str?.trim()||!item.transform)continue;
  const [x,y]=viewport.convertToViewportPoint(item.transform[4],item.transform[5]);
  const h=Math.abs(item.height||item.transform[3]||10)/viewport.height;
  parts.push({text:item.str.trim(),x:clamp(x/viewport.width),y:clamp(y/viewport.height-h*.8),w:clamp((item.width||0)/viewport.width),h:Math.max(.005,h)});
 }
 parts.sort((a,b)=>a.y-b.y||a.x-b.x);
 const rows=[];
 for(const part of parts){
  let row=rows.find(r=>Math.abs(r.y-part.y)<.004);
  if(!row){row={y:part.y,parts:[]};rows.push(row)}
  row.parts.push(part);
 }
 const lines=[];
 for(const row of rows){
  const ps=row.parts.sort((a,b)=>a.x-b.x);let line;
  for(const p of ps){
   if(!line||p.x-(line.x+line.w)>.07){line={...p};lines.push(line)}
   else {line.text+=' '+p.text;line.w=Math.max(line.w,p.x+p.w-line.x);line.h=Math.max(line.h,p.h)}
  }
 }
 return lines.sort((a,b)=>a.y-b.y||a.x-b.x);
}
export async function inspectPdf(doc,onProgress=()=>{}){
 const pages=[];
 for(let i=1;i<=doc.numPages;i++){
  const p=await doc.getPage(i),vp=p.getViewport({scale:1});
  pages.push({page:i,lines:pageLines(await p.getTextContent(),vp)});
  onProgress(i,doc.numPages);
  if(i%5===0)await new Promise(r=>setTimeout(r,0));
 }
 return detectQuestions(pages);
}
function topicSuggestion(text){
 const t=normalize(text);const rules=[
 ['Porcentagem, razão e proporção',/porcentag|percentu|proporc|desconto|\d\s*%/g],
 ['Equações e inequações',/equacao|inequacao|raizes da equacao/g],
 ['Geometria plana e espacial',/triangulo|retangulo|poligono|circunferencia|area do|volume do/g],
 ['Probabilidade e análise combinatória',/probabilidade|combinatoria|permutacao|arranjo/g],
 ['Estatística',/mediana|media aritmetica|desvio padrao|variancia/g],
 ['Funções afim e quadrática',/funcao afim|funcao quadratica|parabola/g],
 ['Cinemática',/velocidade media|aceleracao|movimento uniforme/g],
 ['Dinâmica',/forca resultante|segunda lei de newton|atrito/g],
 ['Eletricidade e eletromagnetismo',/corrente eletrica|resistor|campo magnetico|circuito eletrico/g],
 ['Trabalho, energia e potência',/energia cinetica|energia potencial|trabalho mecanico/g],
 ['SQL e banco de dados',/\bsql\b|\bselect\b|banco de dados|chave primaria|normalizacao/g],
 ['Redes e TCP/IP',/tcp\/ip|\bipv[46]\b|\bdns\b|\bdhcp\b|subnet|roteador/g],
 ['Segurança e criptografia',/criptografia|phishing|malware|firewall|autenticacao/g],
 ['Hardware e informática básica',/processador|memoria ram|placa mae|armazenamento|hardware/g],
 ['Windows e Linux',/\blinux\b|\bwindows\b|sistema operacional/g],
 ['Algoritmos e estruturas de dados',/algoritmo|pilha|fila|estrutura de dados|ordenacao/g],
 ['LGPD e legislação de TI',/\blgpd\b|dados pessoais|lei geral de protecao/g],
 ['Ecologia',/cadeia alimentar|ecossistema|biodiversidade|nicho ecologico/g],
 ['Genética e evolução',/hereditariedade|genotipo|fenotipo|selecao natural/g],
 ['Estequiometria e soluções',/estequiometria|concentracao molar|mols|solucao aquosa/g],
 ['Química orgânica e isomeria',/hidrocarboneto|isomeria|cadeia carbonica/g],
 ['Inglês: interpretação e vocabulário',/according to the text|in the passage|english language/g],
 ['Interpretação e semântica',/de acordo com o texto|sentido da palavra|interpreta[cç][aã]o do texto/g]
 ];
 const found=rules.map(([name,re])=>[name,(t.match(re)||[]).length]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 return found.length&&(!found[1]||found[0][1]>found[1][1])?found[0][0]:'A classificar';
}
export function detectQuestions(pages){
 const hasExplicit=pages.some(p=>p.lines.some(l=>heading(l.text)?.explicit));
 const markers=p=>p.lines.map(l=>({...l,...heading(l.text)})).filter(l=>l.number>0&&l.number<=500&&(!hasExplicit||l.explicit));
 const columns=new Map();
 for(const p of pages){
  const m=markers(p);
  const left=m.some(l=>l.x<.43),right=m.some(l=>l.x>.49&&l.x<.87);
  columns.set(p.page,left&&right?2:1);
 }
 const typicalTwo=[...columns.values()].filter(x=>x===2).length>0;
 const segments=[];
 for(const p of pages){
  const m=markers(p);
  // Infer recurring column layouts on continuation pages only if their text occupies both sides.
  const two=columns.get(p.page)===2||(typicalTwo&&p.lines.some(l=>l.x<.4)&&p.lines.some(l=>l.x>.5&&l.x<.85)&&!p.lines.some(l=>l.x<.45&&l.x+l.w>.57));
  for(const [x,end] of two?[[.0,.5],[.5,1]]:[[0,1]]){
   const lines=p.lines.filter(l=>l.x>=x&&l.x<end);
   segments.push({page:p.page,x,end,lines,markers:m.filter(l=>l.x>=x&&l.x<end).sort((a,b)=>a.y-b.y),top:.035,bottom:.97});
  }
 }
 const questions=[];let cur=null;
 function add(s,start,end){
  if(!cur||end-start<.008||(end-start<.03&&!s.lines.some(l=>l.y>=start&&l.y<end)))return;
  const y=clamp(start),h=clamp(end)-y;
  cur.regions.push({page:s.page,x:s.x,y,w:s.end-s.x,h});
  cur.text.push(...s.lines.filter(l=>l.y>=y&&l.y<y+h).map(l=>l.text));
 }
 function finish(){
  if(!cur)return;
  const text=cur.text.join('\n'),letters=[...new Set([...text.matchAll(/(?:^|\n)\s*\(?([A-E])\s*[).–-]/g)].map(m=>m[1]))].sort();
  const choices=letters.length===4&&letters.join('')==='ABCD'?['A','B','C','D']:['A','B','C','D','E'];
  const topic=topicSuggestion(text);
  questions.push({number:cur.number,page:cur.regions[0]?.page,regions:cur.regions,choices,topic,answer:'',annulled:false,reviewed:false,warning:(!cur.explicit?'Numeração estimada. ':'')+(letters.length<4?'Alternativas não reconhecidas; confira o recorte. ':'')+(cur.regions.length>1?'Confira continuação e textos compartilhados.':'')});
  cur=null;
 }
 for(const s of segments){
  let y=s.top;
  for(const m of s.markers){
   const start=Math.max(s.top,m.y-.012);
   if(cur){add(s,y,start);finish()}
   cur={number:m.number,regions:[],text:[],explicit:m.explicit};y=start;
  }
  add(s,y,s.bottom);
 }
 finish();
 const duplicates=new Set(),seen=new Set();
 for(const q of questions){if(seen.has(q.number))duplicates.add(q.number);seen.add(q.number)}
 return {questions:questions.filter(q=>q.regions.length&&!duplicates.has(q.number)),duplicates:[...duplicates],scannedPages:pages.filter(p=>p.lines.length<2).map(p=>p.page),pages:pages.length};
}
export function parseKey(input){
 const key=new Map(),conflicts=new Set();
 for(const m of String(input).toUpperCase().matchAll(/(?:^|[\s;,])0*(\d{1,3})\s*[-:.)=;]?\s*(ANULAD[AO]|CERTO|ERRADO|[A-E])(?=[\s;,]|$)/g)){
  const n=+m[1],a=m[2];if(!n||n>500)continue;
  if(key.has(n)&&key.get(n)!==a)conflicts.add(n);else key.set(n,a);
 }
 for(const n of conflicts)key.delete(n);
 return {key,conflicts:[...conflicts]};
}
