# FOCUS 2027
Preparação integrada para ENEM, EFOMM e concursos de TI.
- frontend/: HTML, CSS, JS (Vercel, raiz frontend).
- api/: Express (Railway, raiz /api), Supabase Auth e PostgREST com token do usuário.
- supabase/migrations/: esquema PostgreSQL, políticas RLS e bucket privado.
## Configuração
Instale na API `npm install`; defina SUPABASE_URL, SUPABASE_ANON_KEY (publicável, não service_role) e FRONTEND_ORIGIN; execute npm start. A Vercel reescreve /api/* para o domínio Railway. A migração deve ser aplicada em um projeto exclusivo FOCUS. Para desenvolvimento sem Vercel, configure frontend/config.js com a URL da API e permita a origem local.
## Dados e limitações iniciais
As fontes oficiais são referências, não corpus já importado. Somente importe PDFs autorizados. Questões e regiões do PDF são cadastradas e validadas manualmente com fonte oficial. Não há OCR automático nem promessa de cobertura completa; não há respostas inventadas. A seleção mista é probabilística e redistribui quando faltam questões. Recuperações agrupadas; 85% em pelo menos 10 questões distintas para reavaliar. O cronograma e editais são ajustáveis; as sugestões não impõem sobrecarga. Sem dados, métricas permanecem vazias ou zero. O frontend não inclui credenciais privadas.

## Acervo de referência (19/12/2026)
O catálogo versionado em `frontend/catalog.js` reúne links de cadernos reais de ENEM (1998–2026), EFOMM (ingresso 2021–2027) e concursos de TI. Os registros mantêm URL da fonte, ano, seleção, banca e gabarito quando há correspondência identificada; links de página de download são distinguidos de PDFs diretos. A interface não duplica cadernos de cores diferentes da mesma aplicação. A lista pessoal continua no Supabase, com autenticação. As durações são estimativas para planejamento; não representam o tempo oficial de todas as edições. Não foi verificado o conteúdo binário de cada arquivo nem indexado o conteúdo de cada questão. Arquivos sem licença verificada não são copiados.

## Agenda, importação e simulados (1.1)
- Plano-base com 260 dias úteis entre 04/01/2027 e 31/12/2027 (780h), gerado deterministicamente a partir da trilha existente. O limite diário menor que 3h reduz a carga exibida; o conteúdo permanece na mesma ordem.
- A indexação ocorre no navegador: PDF.js extrai posições de texto, detecta candidatos a início de questão e mantém regiões normalizadas. O recorte é renderizado a partir do documento privado, com prévia ajustável; não cria cópias de cada imagem. Classificação por palavras-chave é sugestão, não garantia. Questões multicola e multipágina exigem conferência. Documentos digitalizados sem texto exigem recorte manual; OCR automático ainda não implementado.
- A associação do gabarito aceita pares numerados fornecidos a partir do gabarito correspondente. Conflitos são ignorados. Rascunhos não podem ser corrigidos automaticamente. A API importa lotes sem sobrescrever registros existentes. Upload autorizado no bucket privado.
- Questões usam o índice pessoal do Supabase; referências ainda não indexadas são explicitamente separadas. Filtros de ano dependem das provas reais, não do ano do estudo. Não foi feita cópia em massa de provas externas nem validado o conteúdo binário de todos os links.
- Cada simulado tem sugestão determinística de caderno real, substituível. Ao iniciar, vincula uma prova da conta e salva respostas no JSON de preferências; o gabarito é exibido após finalizar. Simulado interno usa somente questões validadas disponíveis, não promete cobertura completa. Pode resolver na fonte e registrar resultado manualmente.
- Não há alteração de schema na versão 1.1. Testes: `node --test tests/core.test.mjs`. Casos originais sintéticos cobrem agenda, catálogo, recorte de uma/duas colunas, continuação e chave conflitante; nenhum PDF de prova de terceiros foi copiado.
