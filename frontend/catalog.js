// Official original links listed by INEP/CIAGA; no PDF bytes or exam text stored.
// Retrieved 2026-12-19. One representative booklet per application/day.
const base='https://download.inep.gov.br/';
const index='https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/';
const regular=[];
const extras=[];
function enem(y,d,kind,pdf,answer=''){
 const url=p=>p.startsWith('http')?p:base+p;
 return {selection:'ENEM',year:y,board:'INEP',role:'Ensino médio',booklet:d?'Dia '+d:'Caderno amarelo',title:'ENEM '+y+(d?' · Dia '+d:'')+' · '+kind,source_url:url(pdf),answer_url:answer?url(answer):'',source_page:index+y,kind:'pdf',application:kind,estimated_minutes:d===1?330:d===2?300:240};
}
function modern(y,d,kind,stem,day=d,suffix=''){
 const cd=d===1?1:5,p='enem/provas_e_gabaritos/'+y+'_';
 extras.push(enem(y,d,kind,p+'PV_'+stem+'_D'+day+'_CD'+cd+suffix+'.pdf',p+'GB_'+stem+'_D'+day+'_CD'+cd+suffix+'.pdf'));
}
for(let y=2026;y>=2020;y--)for(const d of [1,2]){
 const cd=d===1?1:5,p='enem/provas_e_gabaritos/'+y+'_';
 regular.push(enem(y,d,'Regular',p+'PV_impresso_D'+d+'_CD'+cd+'.pdf',p+'GB_impresso_D'+d+'_CD'+cd+'.pdf'));
}
const old='educacao_basica/enem/';
const oldRegular={
 2019:['gabarito_1_dia_caderno_1_azul_aplicacao_regular.pdf','gabarito_2_dia_caderno_5_amarelo_aplicacao_regular.pdf'],
 2018:['GAB_ENEM_2018_DIA_1_AZUL.pdf','GAB_ENEM_2018_DIA_2_AMARELO.pdf'],
 2017:['cad_1_gabarito_azul_5112017.pdf','cad_5_gabarito_amarelo_12112017.pdf'],
 2016:['GAB_ENEM_2016_DIA_1_01_AZUL.pdf','GAB_ENEM_2016_DIA_2_05_AMARELO.pdf'],
 2015:['CADERNO_1_AZUL_SABADO.pdf','CADERNO_5_AMARELO_DOMINGO.pdf'],
 2014:['CADERNO_1_AZUL_SABADO.pdf','CADERNO_5_AMARELO_DOMINGO.pdf'],
 2013:['dia1_azul.pdf','dia2_amarelo.pdf'],
 2012:['dia1_azul.pdf','dia2_amarelo.pdf'],
 2011:['01_AZUL_GABARITO.pdf','05_AMARELO_GABARITO.pdf'],
 2010:['dia1_caderno1_azul_com_gab.pdf','dia2_caderno5_amarelo_com_gab.pdf'],
 2009:['gabarito_dia1.pdf','gabarito_dia2.pdf']
};
for(let y=2019;y>=2009;y--)for(const d of [1,2]){
 const cd=d===1?1:5,color=d===1?'azul':'amarelo';
 const pdf=y===2018&&d===2?'2DIA_05_AMARELO_BAIXA.pdf':y>=2014?y+'_PV_impresso_D'+d+'_CD'+cd+'.pdf':'dia'+d+'_caderno'+cd+'_'+color+'.pdf';
 regular.push(enem(y,d,'Regular',old+'provas/'+y+'/'+pdf,old+(y===2010?'provas/':'gabaritos/')+y+'/'+oldRegular[y][d-1]));
}
for(let y=2008;y>=1998;y--)regular.push(enem(y,0,'Regular',old+'provas/'+y+'/'+y+'_amarela.pdf'));
for(const d of [1,2]){
 modern(2025,d,'Belém, Ananindeua e Marituba','impresso',d+2);
 modern(2025,d,'Reaplicação','impresso',d+4);
 for(let y=2024;y>=2020;y--)modern(y,d,'Reaplicação/PPL','reaplicacao_PPL');
 for(let y=2022;y>=2020;y--)modern(y,d,'Aplicação digital','digital',d,d===1?'_ingles':'');
}
const rows=`2019|1|Reaplicação/PPL|provas/2019/2019_PV_reaplicacao_PPL_D1_CD1.pdf|ppl/2019/gabaritos/gabarito_1_dia_caderno_1_azul_2_aplicacao.pdf
2019|2|Reaplicação/PPL|provas/2019/2019_PV_reaplicacao_PPL_D2_CD5.pdf|ppl/2019/gabaritos/gabarito_2_dia_caderno_5_amarelo_2_aplicacao.pdf
2018|1|Reaplicação/PPL|provas/2018/2018_PV_reaplicacao_PPL_D1_CD13.pdf|gabaritos/2018/GAB_ENEM_2018_DIA_1_P2_Azul.pdf
2018|2|Reaplicação/PPL|provas/2018/2018_PV_reaplicacao_PPL_D2_CD17.pdf|gabaritos/2018/GAB_ENEM_2018_DIA_2_P2_Amarelo.pdf
2017|1|Reaplicação/PPL|provas/2017/P2_01_azul.pdf|gabaritos/2017/gab_enem2017_2_dia1_Azul.pdf
2017|2|Reaplicação/PPL|ppl/2017/provas/P2_05_AMARELO.pdf|ppl/2017/gabaritos/GAB_ENEM_2017_2_APL_DIA_2_Amarelo_cad_5.pdf
2016|1|2ª aplicação|provas/2016/P2_01_AZUL_CH_CN_2016_REG.pdf|
2016|2|2ª aplicação|provas/2016/P2_05_AMARELO_LC_MT_2016_REG.pdf|gabaritos/2016/GAB_ENEM_2016_DIA_2_05_AMARELO_2.pdf
2016|1|Reaplicação/PPL|provas/2016/2016_PV_reaplicacao_PPL_D1_CD9.pdf|ppl/2016/gabarito_caderno_branco_9_2016.pdf
2016|2|Reaplicação/PPL|provas/2016/2016_PV_reaplicacao_PPL_D2_CD13.pdf|ppl/2016/gabarito_caderno_cinza_13_2016.pdf
2015|1|Reaplicação/PPL|provas/2015/2015_PV_reaplicacao_PPL_D1_CD9.pdf|ppl/2015/GAB_ENEM2015_2aAPLICACAO_DIA1_CADERNO_9.pdf
2015|2|Reaplicação/PPL|provas/2015/2015_PV_reaplicacao_PPL_D2_CD13.pdf|
2014|1|Reaplicação/PPL|provas/2014/2014_PPL_PV_D1_CD3.pdf|provas/2014/2014_PPL_GB_D1_CD3.pdf
2014|2|Reaplicação/PPL|provas/2014/2014_PPL_PV_D2_CD6.pdf|provas/2014/2014_PPL_GB_D2_CD6.pdf
2014|1|Terceira aplicação|provas/2014/2014_PV_terceira_aplicacao_D1_CD3.pdf|provas/2014/2014_GB_terceira_aplicacao_D1_CD3.pdf
2014|2|Terceira aplicação|provas/2014/2014_PV_terceira_aplicacao_D2_CD6.pdf|provas/2014/2014_GB_terceira_aplicacao_D2_CD6.pdf
2013|1|Reaplicação/PPL|provas/2013/2013_PV_reaplicacao_PPL_D1_CD3.pdf|ppl/2013/gabarito_enem_ppl_2013_dia1_branca.pdf
2013|2|Reaplicação/PPL|provas/2013/2013_PV_reaplicacao_PPL_D2_CD6.pdf|ppl/2013/gabarito_enem_ppl_2013_dia2_cinza.pdf
2012|1|Reaplicação/PPL|provas/2012/2012_PV_reaplicacao_PPL_D1_CD3.pdf|ppl/2012/p2_dia1_branco_2012.pdf
2012|2|Reaplicação/PPL|provas/2012/2012_PV_reaplicacao_PPL_D2_CD6.pdf|ppl/2012/p2_dia2_cinza_2012.pdf
2011|1|Reaplicação/PPL|ppl/2011/PPL_ENEM_2011_03_BRANCO.pdf|
2011|2|Reaplicação/PPL|ppl/2011/PPL_ENEM_2011_06_CINZA.pdf|
2010|1|Reaplicação/PPL|provas/2010/2010_PV_reaplicacao_PPL_D1_CD1.pdf|
2010|2|Reaplicação/PPL|provas/2010/2010_PV_reaplicacao_PPL_D2_CD5.pdf|`;
for(const row of rows.split('\n')){const [y,d,kind,pdf,answer]=row.split('|');extras.push(enem(+y,+d,kind,old+pdf,answer?old+answer:''))}
const efBase='https://www.marinha.mil.br/ciaga/sites/www.marinha.mil.br.ciaga/files/';
const efPage='https://www.marinha.mil.br/ciaga/efommadmissao';
const efRecent='https://www.marinha.mil.br/ciaga/node/2516';
const ef=[];
for(let y=2021;y<=2026;y++)for(const d of [1,2]){
 const color=y===2024?'AZUL':'BRANCA';
 ef.push({selection:'EFOMM',year:y,board:'Marinha · CIAGA',role:d===1?'Português, inglês e redação':'Matemática e física',booklet:'Dia '+d+' · '+color.toLowerCase(),title:'EFOMM '+y+' · Dia '+d,source_url:efBase+'Arquivos%20CIAGA/'+d+'%20DIA%20PROVA%20'+color+'%20'+(y-1)+'-'+y+'.pdf',answer_url:'',source_page:efPage,kind:'pdf',application:'Seleção '+(y-1)+'/'+y,estimated_minutes:240});
}
for(const d of [1,2])ef.push({selection:'EFOMM',year:2027,board:'Marinha · CIAGA',role:d===1?'Português, inglês e redação':'Matemática e física',booklet:'Dia '+d+' · amarela',title:'EFOMM 2027 · Dia '+d,source_url:efBase+'Processos%20Seletivos/'+d+'%C2%BA%20DIA%20-%20AMARELA_compressed.pdf',answer_url:efBase+'Processos%20Seletivos/Gabarito%20DEFINITIVO%20%20EFOMM%202027%20oficial.pdf',source_page:efRecent,kind:'pdf',application:'Seleção 2027',estimated_minutes:240});

const ti=[
 {
  "selection": "TI",
  "year": 2024,
  "board": "FUNATEC",
  "role": "Técnico de Informática",
  "title": "Técnico de Informática - Câmara de Itapecuru Mirim/MA",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-de-informatica-camara-de-itapecuru-mirim-ma-funatec-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-de-informatica-camara-de-itapecuru-mirim-ma-funatec-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "CEV/UECE",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - CREMEC",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-cremec-cev-uece-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-cremec-cev-uece-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "FUNDATEC",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - IFAP",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifap-fundatec-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifap-fundatec-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "COPESE",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFPI",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufpi-copese-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufpi-copese-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "IVIN",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - Pref. São Domingos do Capim/PA",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-prefeitura-sao-domingos-do-capim-pa-ivin-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-prefeitura-sao-domingos-do-capim-pa-ivin-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "Instituto Consulplan",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - Pref. Miracema/RJ",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-prefeitura-miracema-rj-instituto-consulplan-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-prefeitura-miracema-rj-instituto-consulplan-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "IFMT",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - IFMT",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifmt-ifmt-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifmt-ifmt-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "Fundação Aroeira",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - Pref. Piracanjuba/GO",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-prefeitura-piracanjuba-go-fundacao-aroeira-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-prefeitura-piracanjuba-go-fundacao-aroeira-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "ACCESS",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFAPE",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufape-access-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufape-access-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "IDCAP",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - Câmara de Vitória/ES",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-camara-de-vitoria-es-idcap-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-camara-de-vitoria-es-idcap-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "EPL Concursos",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - Fundação Hospitalar Santa Terezinha de Erechim/RS - FHSTE",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-fundacao-hospitalar-santa-terezinha-de-erechim-rs-fhste-epl-concursos-2024",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-fundacao-hospitalar-santa-terezinha-de-erechim-rs-fhste-epl-concursos-2024",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "UFGD",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFGD",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufgd-ufgd-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufgd-ufgd-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "UFRRJ",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFRRJ",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufrrj-ufrrj-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufrrj-ufrrj-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "Gestão de Concursos",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFVJM",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufvjm-gestao-de-concursos-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufvjm-gestao-de-concursos-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "SELECON",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - CRO/RO",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-cro-ro-selecon-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-cro-ro-selecon-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "IFMT",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - IFMT",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifmt-ifmt-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifmt-ifmt-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "Gestão de Concursos",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFSJ",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufsj-gestao-de-concursos-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufsj-gestao-de-concursos-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "UFAM",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFAM",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufam-ufam-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufam-ufam-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "PROGEPE/UFPR",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFPR",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufpr-progepe-ufpr-2023-98",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufpr-progepe-ufpr-2023-98",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "PROGEP",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFES",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufes-progep-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufes-progep-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "Avança SP",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - DAE -Santa Bárbara D'Oeste/SP",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-dae-santa-barbara-d-oeste-sp-avanca-sp-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-dae-santa-barbara-d-oeste-sp-avanca-sp-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "FUNDEP",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFJF - Campus Juiz de Fora/MG",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufjf-campus-juiz-de-fora-mg-fundep-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufjf-campus-juiz-de-fora-mg-fundep-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "COSEAC",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFF/RJ",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-uff-rj-coseac-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-uff-rj-coseac-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "IBFC",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFPB",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufpb-ibfc-2023",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufpb-ibfc-2023",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2022,
  "board": "DEC",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFMA",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufma-dec-2022",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufma-dec-2022",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2022,
  "board": "FUNDATEC",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - IF/RS",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-if-rs-fundatec-2022",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-if-rs-fundatec-2022",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2022,
  "board": "UFERSA/CPPS",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFERSA",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufersa-ufersa-cpps-2022",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufersa-ufersa-cpps-2022",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2022,
  "board": "IFSP",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - IFSP",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifsp-ifsp-2022",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ifsp-ifsp-2022",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2022,
  "board": "Colégio Pedro II",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - Colégio Pedro II",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-colegio-pedro-ii-colegio-pedro-ii-2022",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-colegio-pedro-ii-colegio-pedro-ii-2022",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2021,
  "board": "UFMG",
  "role": "Técnico em Tecnologia da Informação",
  "title": "Técnico em Tecnologia da Informação - UFMG",
  "source_url": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufmg-ufmg-2021",
  "answer_url": "",
  "source_page": "https://www.pciconcursos.com.br/provas/download/tecnico-em-tecnologia-da-informacao-ufmg-ufmg-2021",
  "kind": "page",
  "application": "Concurso",
  "estimated_minutes": 180
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "IFMG",
  "role": "Técnico de Tecnologia da Informação",
  "title": "Técnico de Tecnologia da Informação – IFMG",
  "source_url": "https://solucoes.ifmg.edu.br/recepta/visao/arquivos/5835_caderno_de_prova_tecnico_de_tecnologia_da_informacao.pdf",
  "answer_url": "https://solucoes.ifmg.edu.br/recepta/visao/arquivos/2356_gabarito_final_tecnico_de_tecnologia_da_informacao.pdf",
  "source_page": "https://solucoes.ifmg.edu.br/recepta/visao/arquivos/5835_caderno_de_prova_tecnico_de_tecnologia_da_informacao.pdf",
  "kind": "pdf",
  "application": "Concurso",
  "estimated_minutes": 240
 },
 {
  "selection": "TI",
  "year": 2024,
  "board": "IFES",
  "role": "Técnico de Tecnologia da Informação",
  "title": "Técnico de Tecnologia da Informação – IFES",
  "source_url": "https://ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2024/2024-02/cadernos/tecnico-tecnologia-informa%C3%A7%C3%A3o_26paginas.pdf",
  "answer_url": "",
  "source_page": "https://ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2024/2024-02/cadernos/tecnico-tecnologia-informa%C3%A7%C3%A3o_26paginas.pdf",
  "kind": "pdf",
  "application": "Concurso",
  "estimated_minutes": 240
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "VUNESP",
  "role": "Técnico de Tecnologia da Informação",
  "title": "Técnico de Tecnologia da Informação – UFABC",
  "source_url": "https://www.ufabc.edu.br/images/concursos_tas/2023/edital_35-2023/prova_tecnico_de_ti.pdf",
  "answer_url": "",
  "source_page": "https://www.ufabc.edu.br/images/concursos_tas/2023/edital_35-2023/prova_tecnico_de_ti.pdf",
  "kind": "pdf",
  "application": "Concurso",
  "estimated_minutes": 240
 },
 {
  "selection": "TI",
  "year": 2023,
  "board": "IFRN",
  "role": "Técnico de Tecnologia da Informação",
  "title": "Técnico de Tecnologia da Informação – IFRN",
  "source_url": "https://portal.ifrn.edu.br/documents/11447/TAE__CARGO_03_NM_TECNICO_DE_TECNOLOGIA_DA_INFORMACAO.pdf",
  "answer_url": "",
  "source_page": "https://portal.ifrn.edu.br/documents/11447/TAE__CARGO_03_NM_TECNICO_DE_TECNOLOGIA_DA_INFORMACAO.pdf",
  "kind": "pdf",
  "application": "Concurso",
  "estimated_minutes": 240
 }
];
ti.push({selection:'TI',year:2025,board:'IFMT',role:'Técnico em Tecnologia da Informação',title:'Técnico em Tecnologia da Informação – IFMT',source_url:'https://processoseletivo.ifmt.edu.br/media/filer_public/b7/1b/b71b6b9d-c4f5-4aca-be15-229e81a0f4bc/prova_tec_em_tecnologia_da_informacao_-_tae_-_ensino_medio_-_ed_01-2025.pdf',answer_url:'',source_page:'https://processoseletivo.ifmt.edu.br/media/filer_public/b7/1b/b71b6b9d-c4f5-4aca-be15-229e81a0f4bc/prova_tec_em_tecnologia_da_informacao_-_tae_-_ensino_medio_-_ed_01-2025.pdf',kind:'pdf',application:'Concurso',estimated_minutes:240});
ti.push({selection:'TI',year:2026,board:'IFPI',role:'Técnico em Tecnologia da Informação',title:'Técnico em Tecnologia da Informação – IFPI',source_url:'https://dev.concursos.ifpi.edu.br/certame/11/',answer_url:'',source_page:'https://dev.concursos.ifpi.edu.br/certame/11/',kind:'page',application:'Concurso',estimated_minutes:240});
export const catalog=[...regular,...extras,...ef,...ti].sort((a,b)=>b.year-a.year||a.selection.localeCompare(b.selection)||a.title.localeCompare(b.title));

