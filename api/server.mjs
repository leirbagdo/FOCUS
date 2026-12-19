import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
const app=express(), port=Number(process.env.PORT||3000);
const url=(process.env.SUPABASE_URL||'').replace(/\/$/,'');
const key=process.env.SUPABASE_ANON_KEY||'';
const configured=()=>!!(url&&key);
const origins=(process.env.FRONTEND_ORIGIN||'').split(',').filter(Boolean);
app.use(cors({origin:(origin,cb)=>cb(null,!origin||origins.includes(origin)),credentials:false}));
app.use(express.json({limit:'2mb'}));
app.use((req,res,next)=>{res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');next()});
const fail=(code,message)=>Object.assign(new Error(message),{status:code});
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
async function sb(path,{token,method='GET',body,headers={}}={}){
 if(!configured())throw fail(503,'Banco de dados ainda não configurado.');
 const response=await fetch(url+path,{method,headers:{apikey:key,Authorization:'Bearer '+(token||key),...(body!==undefined?{'Content-Type':'application/json'}:{}),...headers},body:body===undefined?undefined:JSON.stringify(body)});
 const raw=await response.text();let data;try{data=JSON.parse(raw)}catch{data=raw}
 if(!response.ok)throw fail(response.status,typeof data==='object'?(data.msg||data.message||data.error_description||'Falha no serviço de dados.'):'Falha no serviço de dados.');
 return data;
}
const db=(table,token,method='GET',body,query='')=>sb('/rest/v1/'+table+'?'+query,{token,method,body,headers:{Prefer:'return=representation,resolution=merge-duplicates'}});
app.get('/health',(_,res)=>res.json({status:'ok',databaseConfigured:configured(),version:'1.1.0'}));
app.get('/api/health',(_,res)=>res.json({status:'ok',databaseConfigured:configured(),version:'1.1.0'}));
app.post('/api/auth/signup',wrap(async(req,res)=>{const {email,password}=req.body;if(typeof email!=='string'||typeof password!=='string'||password.length<8)throw fail(400,'Informe um e-mail e senha de pelo menos 8 caracteres.');res.json(await sb('/auth/v1/signup',{method:'POST',body:{email,password}}))}));
app.post('/api/auth/login',wrap(async(req,res)=>{const {email,password}=req.body;if(!email||!password)throw fail(400,'Preencha e-mail e senha.');res.json(await sb('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}}))}));
app.post('/api/auth/refresh',wrap(async(req,res)=>{res.json(await sb('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:req.body.refresh_token}}))}));
app.use('/api',wrap(async(req,res,next)=>{req.token=req.headers.authorization?.replace(/^Bearer /,'');if(!req.token)throw fail(401,'Entre na sua conta.');req.user=await sb('/auth/v1/user',{token:req.token});next()}));
const tables={
 sessions:['id','topic','kind','seconds','started_at','ended_at'],
 notes:['id','topic','body'],
 materials:['id','topic','title','url','kind'],
 exams:['id','selection','year','board','role','booklet','title','source_url','source_hash','pdf_path','answer_url','status','estimated_minutes','selected'],
 questions:['id','exam_id','number','topic','subtopic','page','regions','choices','answer','answer_source','difficulty','favorite','annulled','validated'],
 attempts:[], recoveries:['id','topic','cause','theory_minutes','exercise_minutes','due_on','status','note'],
 reviews:['id','topic','due_on','status','interval_days'],
 mocks:['id','selection','title','due_on','status','note','exam_id'],
 settings:['id','data'],
 notices:['id','title','board','role','exam_date','url','topics','weights','active']
};
const userTables=Object.keys(tables);
const idOK=x=>typeof x==='string'&&/^[0-9a-f-]{36}$/i.test(x);
async function allRows(t,token,query=''){
 const out=[];for(let offset=0;offset<100000;offset+=500){const rows=await db(t,token,'GET',undefined,'select=*&order=created_at.asc,id.asc&limit=500&offset='+offset+(query?'&'+query:''));out.push(...rows);if(rows.length<500)return out}
 throw fail(413,'Limite de registros excedido. Refine a consulta.');
}
app.get('/api/state',wrap(async(req,res)=>{const data=await Promise.all(userTables.map(async t=>[t,await allRows(t,req.token)]));res.json(Object.fromEntries(data))}));
app.post('/api/data/:table',wrap(async(req,res)=>{const t=req.params.table;if(!tables[t]||t==='attempts')throw fail(400,'Recurso inválido.');let record={user_id:req.user.id};for(const k of tables[t])if(Object.hasOwn(req.body,k))record[k]=req.body[k];if(record.id&&!idOK(record.id))throw fail(400,'ID inválido.');if(t==='questions'&&record.validated&&(!record.answer||!record.answer_source))throw fail(400,'Valide com gabarito identificado.');const saved=await db(t,req.token,'POST',record,'on_conflict=id');res.json(saved[0])}));
// Atomic batches: no overwrite of previously reviewed questions or attempt history.
app.post('/api/questions/import',wrap(async(req,res)=>{
 const {exam_id,questions}=req.body;
 if(!idOK(exam_id)||!Array.isArray(questions)||!questions.length||questions.length>500)throw fail(400,'Lote inválido (até 500 questões).');
 const [exam]=await db('exams',req.token,'GET',undefined,'id=eq.'+exam_id+'&select=id,pdf_path');
 if(!exam?.pdf_path)throw fail(400,'Importe o PDF autorizado antes de salvar os recortes.');
 const seen=new Set();
 const rows=questions.map(q=>{
  if(!q||!Number.isInteger(q.number)||q.number<1||q.number>500||seen.has(q.number)||!Number.isInteger(q.page)||q.page<1)throw fail(400,'Numeração inválida ou repetida no lote.');
  seen.add(q.number);
  if(typeof q.topic!=='string'||!q.topic.trim()||q.topic.length>200||!Array.isArray(q.regions)||!q.regions.length||q.regions.length>20)throw fail(400,'Classificação ou recorte inválido.');
  for(const r of q.regions){if(!Number.isInteger(r.page)||r.page<1||r.page>5000||![r.x,r.y,r.w,r.h].every(Number.isFinite)||r.x<0||r.y<0||r.w<=0||r.h<=0||r.x+r.w>1.000001||r.y+r.h>1.000001)throw fail(400,'Região de PDF inválida.');}
  const choices=q.choices;if(!Array.isArray(choices)||![JSON.stringify(['A','B','C','D']),JSON.stringify(['A','B','C','D','E']),JSON.stringify(['Certo','Errado'])].includes(JSON.stringify(choices)))throw fail(400,'Alternativas inválidas.');
  const annulled=q.annulled===true,answer=choices.includes(q.answer)?q.answer:null,source=typeof q.answer_source==='string'?q.answer_source.trim().slice(0,2000):'';
  const validated=q.validated===true&&!annulled&&!!answer&&!!source&&q.topic!=='A classificar';
  return {id:crypto.randomUUID(),user_id:req.user.id,exam_id,number:q.number,topic:q.topic,page:q.page,regions:q.regions,choices,answer,answer_source:source,difficulty:'Desconhecida',annulled,validated};
 });
 const saved=await sb('/rest/v1/questions?on_conflict=exam_id,number',{token:req.token,method:'POST',body:rows,headers:{Prefer:'return=representation,resolution=ignore-duplicates'}});
 res.json({questions:saved,skipped:rows.length-saved.length});
}));
app.post('/api/mocks/finish',wrap(async(req,res)=>{
 const {mock_id,responses,elapsed_seconds}=req.body;
 if(!idOK(mock_id)||!Array.isArray(responses)||responses.length>500)throw fail(400,'Simulado inválido.');
 const [mock]=await db('mocks',req.token,'GET',undefined,'id=eq.'+mock_id);
 if(!mock?.exam_id)throw fail(400,'Simulado sem prova vinculada.');
 const questions=(await allRows('questions',req.token,'exam_id=eq.'+mock.exam_id)).filter(q=>q.validated&&!q.annulled&&q.answer_source&&q.answer&&q.regions?.length);
 if(!questions.length)throw fail(400,'Prova ainda não possui questões validadas.');
 const byId=new Map(questions.map(q=>[q.id,q])),seen=new Set();
 const rows=responses.map(r=>{
  const q=byId.get(r.question_id);
  if(!q||seen.has(q.id)||!idOK(r.id)||!q.choices.includes(r.choice))throw fail(400,'Resposta inválida ou duplicada.');
  seen.add(q.id);
  return {id:r.id,user_id:req.user.id,question_id:q.id,topic:q.topic,choice:r.choice,correct:r.choice===q.answer,seconds:Math.max(0,Math.min(86400,Math.round(Number(r.seconds)||0))),cause:r.choice===q.answer?null:'pendente',note:'Simulado '+mock.id};
 });
 if(mock.status==='concluida')throw fail(409,'Simulado já concluído. Atualize os dados antes de continuar.');
 if(rows.length)await sb('/rest/v1/attempts?on_conflict=id',{token:req.token,method:'POST',body:rows,headers:{Prefer:'return=representation,resolution=ignore-duplicates'}});
 const result={total:questions.length,answered:rows.length,correct:rows.filter(r=>r.correct).length,wrong:rows.filter(r=>!r.correct).length,blank:questions.length-rows.length};
 const [saved]=await db('mocks',req.token,'PATCH',{status:'concluida',note:(mock.note?mock.note+'\n':'')+'Resultado das questões indexadas: '+result.correct+' acertos, '+result.wrong+' erros, '+result.blank+' em branco ('+result.total+' disponíveis). Tempo: '+Math.max(0,Math.min(604800,Math.round(Number(elapsed_seconds)||0)))+' segundos.'},'id=eq.'+mock.id);
 res.json({mock:saved,result,attempts:rows});
}));
app.delete('/api/data/:table/:id',wrap(async(req,res)=>{const {table,id}=req.params;if(!['notes','materials','notices'].includes(table)||!idOK(id))throw fail(400,'Exclusão não permitida para este recurso.');res.json(await db(table,req.token,'DELETE',undefined,'id=eq.'+id))}));
app.post('/api/answer',wrap(async(req,res)=>{
 const {question_id,choice,seconds,cause,note}=req.body;
 if(!idOK(question_id))throw fail(400,'Questão inválida.');
 const [q]=await db('questions',req.token,'GET',undefined,'id=eq.'+question_id+'&select=*');
 if(!q||!q.validated||q.annulled||!q.answer_source||!q.answer)throw fail(400,'Questão sem gabarito validado ou anulada.');
 if(!q.choices.includes(choice))throw fail(400,'Alternativa inválida.');
 const records=await db('attempts',req.token,'POST',{id:crypto.randomUUID(),user_id:req.user.id,question_id,topic:q.topic,choice,correct:choice===q.answer,seconds:Math.max(0,Math.min(86400,Math.round(Number(seconds)||0))),cause:choice===q.answer?null:(cause||'pendente'),note:note||''});
 res.json({attempt:records[0],answer:q.answer,source:q.answer_source});
}));
app.get('/api/storage/config',wrap(async(req,res)=>{res.json({url,anonKey:key,userId:req.user.id})}));
app.use((err,req,res,next)=>{console.error('Request failed:',err.status||500,err.message);res.status(err.status>=400&&err.status<600?err.status:500).json({error:err.status?err.message:'Erro interno.'})});
app.listen(port,'0.0.0.0',()=>console.log('FOCUS API listening on '+port));
