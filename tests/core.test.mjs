import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {buildPlan,suggestMock,matchesCatalog} from '../frontend/study-plan.mjs';
import {detectQuestions,parseKey} from '../frontend/pdf-index.mjs';
const loadJs=async file=>import('data:text/javascript;base64,'+Buffer.from(await readFile(new URL(file,import.meta.url))).toString('base64'));
const {phases}=await loadJs('../frontend/curriculum.js');
const {catalog}=await loadJs('../frontend/catalog.js');
test('original 52-week calendar covers 260 weekdays, 780h, all topics',()=>{
 const p=buildPlan(phases);assert.equal(p.length,260);assert.equal(p[0].date,'2027-01-04');assert.equal(p.at(-1).date,'2027-12-31');assert.equal(p.reduce((n,x)=>n+x.minutes,0),46800);assert.equal(new Set(p.map(x=>x.date)).size,260);assert.equal(new Set(p.map(x=>x.topic)).size,phases.flatMap(x=>x.topics).length);assert.ok(p.every(x=>![0,6].includes(new Date(x.date).getUTCDay())));
});
test('catalog lookup and simulation suggestions are constrained to selection and year',()=>{
 assert.equal(catalog.length,141);
 assert.equal(matchesCatalog(catalog,'ENEM',2027).length,0);
 assert.equal(matchesCatalog(catalog,'EFOMM',2027).length,2);
 for(const selection of ['ENEM','EFOMM','TI'])for(let i=0;i<7;i++){const x=suggestMock(catalog,selection,i);assert.equal(x.selection,selection);assert.match(x.source_url,/^https:\/\//)}
});
const line=(text,x,y,w=.36)=>({text,x,y,w,h:.014});
const page=(page,lines)=>({page,lines});
const answers=(x,y)=>['A','B','C','D','E'].map((a,i)=>line(a+') Alternativa original de teste',x,y+i*.025));
test('one-column original fixture: two questions with candidate topics and boundaries',()=>{
 const r=detectQuestions([page(1,[line('QUESTÃO 01',.1,.1),line('Calcule a porcentagem de desconto.',.1,.13),...answers(.1,.19),line('QUESTÃO 02',.1,.55),line('Analise a probabilidade.',.1,.59),...answers(.1,.62)])]);
 assert.deepEqual(r.questions.map(q=>q.number),[1,2]);assert.equal(r.questions[0].topic,'Porcentagem, razão e proporção');assert.ok(r.questions[0].regions[0].y+r.questions[0].regions[0].h<=.55);assert.ok(r.questions.every(q=>!q.reviewed));
});
test('two-column original fixture preserves order and detects distinct crops',()=>{
 const r=detectQuestions([page(1,[line('QUESTÃO 10',.07,.09),...answers(.07,.16),line('QUESTÃO 11',.07,.6),...answers(.07,.65),line('QUESTÃO 12',.55,.1),...answers(.55,.15)])]);
 assert.deepEqual(r.questions.map(q=>q.number),[10,11,12]);assert.equal(r.questions[2].regions[0].x,.5);assert.equal(r.questions[2].regions[0].w,.5);
});
test('cross-page original fixture, ambiguous numbering and scanned pages',()=>{
 const r=detectQuestions([page(1,[line('QUESTÃO 20',.09,.75),line('Texto original.',.09,.81)]),page(2,[...answers(.09,.08),line('QUESTÃO 21',.09,.4),...answers(.09,.45)]),page(3,[])]);
 assert.equal(r.questions[0].regions.length,2);assert.deepEqual(r.scannedPages,[3]);assert.ok(r.questions[1].regions.length>0);
 const d=detectQuestions([page(1,[line('QUESTÃO 1',.1,.1),line('QUESTÃO 1',.1,.6)])]);assert.equal(d.questions.length,0);assert.deepEqual(d.duplicates,[1]);
});
test('key parsing never guesses conflicting answers',()=>{
 const r=parseKey('01 A\n02 C\n03 ANULADA\n04 B\n04 D');assert.equal(r.key.get(1),'A');assert.equal(r.key.get(3),'ANULADA');assert.ok(!r.key.has(4));assert.deepEqual(r.conflicts,[4]);
});
