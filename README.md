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
