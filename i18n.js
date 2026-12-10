/* Idioma do site: português (Brasil) ou inglês (EUA).
   Traduz só a interface (menus, títulos, rótulos, avisos e o cronograma). O conteúdo mapeado dos processos
   (fluxos, regras, RACI, SIPOC, campos, textos do SAP e dos temas estruturantes) continua em português.
   Funciona por cima da página: guarda o texto original de cada trecho e troca pelo inglês quando o idioma é EN. */
(function(){
'use strict';
var L='pt'; try{ if(localStorage.getItem('pc-lang')==='en') L='en'; }catch(e){}
document.documentElement.lang=L==='en'?'en-US':'pt-BR';

/* datas: dd/mm(/aa) → mm/dd(/aa) */
function us(s){ return String(s).replace(/\b(\d{2})\/(\d{2})(\/\d{2,4})?\b/g,function(_,d,m,y){ return m+'/'+d+(y||''); }); }
function pl(n,one,many){ return n+' '+(+n===1?one:many); }

var D={
/* barra lateral e geral */
'Processos · AS-IS':'Processes · AS-IS','Processos AS-IS':'AS-IS processes','Processos':'Processes','Dados estruturantes':'Key design decisions',
'Visão geral':'Overview','Processos Cinpal':'Cinpal’s Processes','Todos os processos':'All processes','Ver todos →':'See all →','Filtrar por nome, área ou key user…':'Filter by name, area or key user…','Filtrar processos':'Filter processes','Nenhum processo com o filtro atual.':'No processes with the current filter.','Buscar processo, ator, campo…':'Search process, actor, field…','Buscar processo':'Search process',
'Filtrar por ano do mapeamento':'Filter by mapping year','Todos':'All','Acesso protegido pelo Cloudflare Access.':'Access protected by Cloudflare Access.',
'Sair do site':'Sign out','Meu perfil':'My profile','Perfil':'Profile','Usuário':'User',
'Fixar a barra lateral':'Pin the sidebar','Fixar a barra lateral aberta':'Pin the sidebar open','Soltar a barra lateral (recolher)':'Unpin the sidebar (collapse)','Soltar a barra lateral':'Unpin the sidebar',
'Modo claro ou escuro':'Light or dark mode','Modo claro':'Light mode','Modo escuro':'Dark mode','Mudar para o modo claro':'Switch to light mode','Mudar para o modo escuro':'Switch to dark mode',
'Idioma do site':'Site language','Processos Cinpal, início':'Cinpal’s Processes, home',
'Carregando os processos…':'Loading processes…','Carregando os temas estruturantes…':'Loading key design topics…','Carregando…':'Loading…',
'Nenhum processo encontrado. Tente outra palavra.':'No process found. Try another word.','Arquivos ainda não estão no site':'Files are not on the site yet',
'Mapeamento de 2025':'2025 mapping','Mapeamento de 2026':'2026 mapping','Mapeamento de 2025 (anterior ao projeto atual)':'2025 mapping (before the current project)',
'Mapeamento de 2026 (projeto atual)':'2026 mapping (current project)','Mapeamento completo':'Complete mapping',
'Não foi possível carregar os dados dos processos. Recarregue a página.':'Could not load the process data. Reload the page.',
'Não foi possível carregar os temas estruturantes. Recarregue a página.':'Could not load the key design topics. Reload the page.',
/* módulos e áreas */
'Qualidade':'Quality','Manutenção':'Maintenance','Produção':'Production','Compras':'Procurement','Vendas':'Sales',
'Finanças e Controladoria':'Finance and Controlling','Finanças e controladoria':'Finance and controlling','Finanças':'Finance',
'Riscos e Compliance':'Risk and Compliance','Tecnologia da Informação':'Information Technology','Tecnologia':'Technology','TI':'IT',
'Laboratório (TTU)':'Laboratory (TTU)','Lean e Performance':'Lean and Performance','Engenharia de Produto':'Product Engineering',
'Engenharia de Usinagem':'Machining Engineering','Engenharia de Forjaria':'Forging Engineering','Fundição':'Foundry','Tratamento Térmico':'Heat Treatment',
'Almoxarifado':'Warehouse','Central de Cadastro':'Master Data Center','Comex':'Foreign Trade','Expedição':'Shipping','Vendas Montadora':'OEM Sales',
'Vendas Reposição':'Aftermarket Sales','Controladoria':'Controlling','Contabilidade':'Accounting','Custos':'Costing','Fiscal':'Tax','Tesouraria':'Treasury',
'Controles Internos':'Internal Controls','Projetos':'Projects',
/* início */
'Fase Prepare · SAP S/4HANA':'Prepare phase · SAP S/4HANA',
'Os processos AS-IS das áreas da Cinpal, organizados por módulo do SAP. Cada processo abre separado, com o fluxo, as regras de negócio, o RACI, o SIPOC, os dados usados hoje e o que o padrão SAP oferece. É o retrato de como a Cinpal trabalha hoje, ponto de partida para os workshops do Explore.':
 'The AS-IS processes of Cinpal’s areas, organized by SAP module. Each process opens on its own page, with the flow, the business rules, the RACI, the SIPOC, the data used today and what the SAP standard offers. It is a snapshot of how Cinpal works today and the starting point for the Explore workshops.',
'processos AS-IS no site':'AS-IS processes on the site','fluxos desenhados no site':'flows drawn on the site',
'processos mapeados em 2026 (projeto atual)':'processes mapped in 2026 (current project)','processos mapeados em 2025 (a revisar)':'processes mapped in 2025 (to be reviewed)',
'Mostrar só 2026 →':'Show only 2026 →','Mostrar só 2025 →':'Show only 2025 →','Filtro ativo · mostrar todos':'Filter on · show all',
'Processos por módulo':'Processes by module','Gráfico de pizza: processos por módulo':'Pie chart: processes by module','Módulos':'Modules','Riscos':'Risk','Participação de cada módulo':'Share of each module','2026 (projeto atual)':'2026 (current project)','2025 (a revisar)':'2025 (to be reviewed)','Clique num módulo para abrir':'Click a module to open','processos':'processes','Gestão do projeto':'Project management','Filtrar por fase':'Filter by phase','Todas':'All',
'O AS-IS da Cinpal é o conjunto de todos os mapeamentos do site: os de 2025 (mapeamentos anteriores, versão AS-IS 2.0 quando havia) e os de 2026 (feitos no projeto atual para completar o que faltava). A bolinha amarela indica que falta alguma parte no mapeamento (fluxo, regras, RACI, SIPOC ou dados) e a vermelha, que faltam todas. Em QM e PM a sugestão SAP é do Head do módulo; nos demais, sugestão inicial pelo padrão SAP, a validar pelo Head de cada módulo.':
 'Cinpal’s AS-IS is the set of all mappings on the site: the 2025 ones (earlier mappings, AS-IS 2.0 version when available) and the 2026 ones (done in the current project to fill in what was missing). The yellow dot means some part of the mapping is missing (flow, rules, RACI, SIPOC or data) and the red one means all of them are missing. In QM and PM the SAP suggestion comes from the module Head; in the others it is an initial suggestion based on the SAP standard, to be validated by each module Head.',
/* contagem regressiva */
'Contagem regressiva para o go-live do SAP S/4HANA · 03/01/2028':'Countdown to the SAP S/4HANA go-live · 01/03/2028','Contagem regressiva para o go-live':'Countdown to the go-live',
'Go-live realizado em 03/01/2028':'Go-live completed on 01/03/2028','dias':'days','horas':'hours','minutos':'minutes','segundos':'seconds','Horário de Brasília':'Brasília time',
/* cronograma */
'Macrocronograma SAP':'SAP master schedule','Macrocronograma do projeto SAP':'SAP project master schedule',
'Início do projeto com a NTT em 16/11/2026 · go-live em 03/01/2028 · alinhamento do time de 04/12/2026. Datas de treinamento e fechamentos são aproximadas.':
 'Project start with NTT on 11/16/2026 · go-live on 01/03/2028 · team alignment of 12/04/2026. Training and closing dates are approximate.',
'Estamos aqui':'We are here','Próxima etapa:':'Next phase:','Hoje':'Today','Fase':'Phase',
'Nov':'Nov','Dez':'Dec','Jan':'Jan','Fev':'Feb','Mar':'Mar','Abr':'Apr','Mai':'May','Jun':'Jun','Jul':'Jul','Ago':'Aug','Set':'Sep','Out':'Oct',
'dom':'Sun','seg':'Mon','ter':'Tue','qua':'Wed','qui':'Thu','sex':'Fri','sáb':'Sat',
'Eventos ▾':'Events ▾','Eventos ▴':'Events ▴','Treinamento':'Training','1º fechamento':'1st closing','2º fechamento':'2nd closing','Go-live 03/01/28':'Go-live 01/03/28',
'Próximos eventos':'Upcoming events','Os eventos desta fase entram aqui a cada novo alinhamento do time.':'This phase’s events are added here at each new team alignment.',
'em andamento':'in progress','Em andamento':'In progress','hoje':'today','amanhã':'tomorrow','Pausa':'Break','Marco':'Milestone',
'Onboarding dos consultores NTT':'Onboarding of the NTT consultants','Frente da Prepare: integração do time da NTT à Cinpal':'Prepare workstream: bringing the NTT team into Cinpal',
'Soft skill: kickoff com os key users':'Soft skill: kickoff with the key users','Apresentação do pré-trabalho do Módulo 1 (3 h on-line)':'Presentation of the Module 1 pre-work (3 h online)',
'6 h presencial':'6 h on-site','3 h on-line':'3 h online','1 h on-line':'1 h online',
'Férias coletivas de key users e consultores':'Company-wide vacation for key users and consultants','Freezing do projeto vai até 15/01/2027':'Project freezing runs until 01/15/2027',
'Kick-off do projeto':'Project kick-off','Cialgas II, cerca de 170 pessoas':'Cialgas II, about 170 people','Fecha a fase Prepare':'Closes the Prepare phase',
'Início do Explore (workshops fit-to-standard)':'Explore starts (fit-to-standard workshops)',
'Envio das documentações':'Sending the documents','Leitura do diagnóstico da MV Consulting (28 relatórios)':'Reading the MV Consulting assessment (28 reports)',
'Em paralelo':'In parallel','Presencial':'On-site','Integração Cinpal (SSMA e Compliance)':'Cinpal induction (HSE and Compliance)','Contextualização do projeto':'Project context',
'Apresentação das ferramentas (SharePoint, Teams, Viva Engage e Planner)':'Tools overview (SharePoint, Teams, Viva Engage and Planner)',
'Fit cultural (valores Cinpal e Visão 2030), pela manhã':'Cultural fit (Cinpal values and Vision 2030), in the morning',
'Entendimento dos processos (time SAP, gerentes e ativadores), pela manhã':'Understanding the processes (SAP team, managers and enablers), in the morning',
'Integração time + NTT, à tarde: "Deixa eu te conhecer, além do crachá?"':'Team + NTT integration, in the afternoon: "Let me get to know you, beyond the badge"',
'Treinamento peça acabada':'Finished-part training','Visita às plantas 02 e 03 (manhã) e à Planta 01 (tarde)':'Visit to plants 02 and 03 (morning) and Plant 01 (afternoon)',
'Férias coletivas':'Company-wide vacation','Apresentação da governança (estrutura, papéis e responsabilidades, rituais e rotinas)':'Governance presentation (structure, roles and responsibilities, rituals and routines)',
'Datas do alinhamento do time de 04/12/2026. Os eventos somem da lista conforme passam.':'Dates from the team alignment of 12/04/2026. Events drop off the list as they pass.',
/* módulo */
'Início':'Start','Você está em':'You are here','Áreas':'Areas','Área':'Area','Recolher todas':'Collapse all','Abrir todas':'Expand all',
'Nenhum processo neste módulo com o filtro atual.':'No processes in this module with the current filter.',
/* processo */
'Baixar Excel':'Download Excel','Gerando…':'Generating…','Baixado ✓':'Downloaded ✓','Erro – tente de novo':'Error – try again','Não foi possível baixar aqui':'Could not download here',
'Não consegui carregar o gerador de Excel':'Could not load the Excel generator',
'Baixa uma planilha Excel com o fluxo, regras, RACI, SIPOC, dados e a sugestão SAP deste processo':'Downloads an Excel file with this process’s flow, rules, RACI, SIPOC, data and SAP suggestion (content in Portuguese)',
'Fluxo em imagem':'Flow as image','Atenção':'Attention','Versão atual (2026):':'Current version (2026):','Versão anterior (2025):':'Previous version (2025):','abrir':'open',
'Fluxo':'Flow','Regras':'Rules','Dados':'Data','No SAP':'In SAP',
'Fluxo: o passo a passo do processo como é feito hoje, com quem faz cada etapa (cada faixa é uma pessoa ou área).':'Flow: the step-by-step of the process as it is done today, with who does each step (each lane is a person or area).',
'Regras: o que o processo é, onde as informações ficam hoje e as regras de negócio (prazos, alçadas, critérios, desafios).':'Rules: what the process is, where the information is kept today and the business rules (deadlines, approval limits, criteria, challenges).',
'RACI: quem executa (R), quem aprova (A), quem é consultado (C) e quem só é informado (I) em cada etapa.':'RACI: who performs (R), who approves (A), who is consulted (C) and who is only informed (I) at each step.',
'SIPOC: quem fornece (S) o que entra (I), o processo (P), o que sai (O) e quem recebe (C).':'SIPOC: who supplies (S) what goes in (I), the process (P), what comes out (O) and who receives (C).',
'Dados: a lista dos prints das telas, planilhas e etiquetas usados hoje (clique no nome para abrir) e o que significa cada campo. É a base para saber o que vai precisar ser cadastrado ou migrado para o SAP.':'Data: the screenshots of the screens, spreadsheets and labels used today (click to open) and what each field means. It is the basis for knowing what will need to be created or migrated into SAP.',
'Dados: a lista dos prints das telas, planilhas e etiquetas usados hoje (clique para ampliar) e o que significa cada campo. É a base para saber o que vai precisar ser cadastrado ou migrado para o SAP.':'Data: the screenshots of the screens, spreadsheets and labels used today (click to enlarge) and what each field means. It is the basis for knowing what will need to be created or migrated into SAP.',
'No SAP: como o processo fica no S/4HANA pelo padrão (fit-to-standard), as possibilidades, os scope items e as transações que serão usadas.':'In SAP: how the process works in S/4HANA following the standard (fit-to-standard), the options, the scope items and the transactions that will be used.',
'Atividade':'Activity','Decisão':'Decision','Fim':'End','Faixas = quem executa · arraste para navegar':'Lanes = who performs · drag to navigate',
'Diminuir zoom':'Zoom out','Aumentar zoom':'Zoom in','Ajustar':'Fit','⛶ Tela cheia':'⛶ Full screen','✕ Sair da tela cheia':'✕ Exit full screen','Tela cheia':'Full screen','Sair da tela cheia':'Exit full screen','Tela cheia (Esc para sair)':'Full screen (Esc to exit)','Fluxos do processo':'Process flows','Também neste fluxo':'Also in this flow',
'Este processo ainda não tem fluxo desenhado.':'This process does not have a drawn flow yet.','Sem fluxo neste mapeamento.':'No flow in this mapping.',
'Imagem do fluxo colada no mapeamento da área (não veio o arquivo do Bizagi). Use o zoom e arraste para navegar.':'Flow image pasted into the area’s mapping (the Bizagi file was not provided). Use zoom and drag to navigate.',
'Onde fica hoje':'Where it is kept today','Head responsável':'Responsible Head','Key user':'Key user','Prazos (SLA)':'Deadlines (SLA)','Tempo médio':'Average time',
'Alçada de aprovação':'Approval limit','Critérios':'Criteria','Desafios e oportunidades':'Challenges and opportunities','Oportunidades':'Opportunities','Áreas envolvidas':'Areas involved',
'Política':'Policy','Procedimento':'Procedure','Instrução de setor':'Department instruction','Sistemas e registros':'Systems and records','O que é':'What it is','Conceito':'Concept',
'Subprocessos':'Subprocesses','Regras de negócio':'Business rules','Regras de negócio não preenchidas.':'Business rules not filled in.','Planilha de origem':'Source spreadsheet','PDFs no pacote':'PDFs in the package',
'executa ·':'performs ·','aprova ·':'approves ·','é consultado ·':'is consulted ·','é informado':'is informed','Responsável (executa)':'Responsible (performs)',
'RACI não preenchido.':'RACI not filled in.','Etapa':'Step','SIPOC não preenchido.':'SIPOC not filled in.',
'Fornecedores':'Suppliers','Entradas':'Inputs','Processo':'Process','Saídas':'Outputs','Clientes':'Customers',
'Prints do AS-IS':'AS-IS screenshots','Não foi possível carregar os prints agora. Recarregue a página.':'Could not load the screenshots right now. Reload the page.',
'O que significa cada campo':'What each field means','Campo':'Field','Descrição':'Description','Sem nome':'Unnamed',
'Nenhum dado levantado neste mapeamento.':'No data collected in this mapping.','A tradução dos campos (aba Tabelas AS IS) não foi preenchida.':'The field descriptions (AS IS Tables tab) were not filled in.',
'Fechar':'Close','Anterior':'Previous','Próximo':'Next','Abrir em nova aba':'Open in new tab',
'Resumo para este processo:':'Summary for this process:','Como ler esta aba':'How to read this tab',
'é um "pacote" de processo pronto do SAP Best Practices, com o passo a passo, a configuração e os testes já desenhados. Usar o scope item é o que chamamos de':'is a ready-made process "package" from SAP Best Practices, with the steps, the configuration and the tests already designed. Using the scope item is what we call',
': adaptar o processo ao padrão do SAP, em vez de adaptar o SAP ao processo.':': adapting the process to the SAP standard, instead of adapting SAP to the process.',
'(código de transação) é o atalho que abre uma tela no SAP. Digita-se o código no campo de comando (ex.:':'(transaction code) is the shortcut that opens a screen in SAP. You type the code in the command field (e.g.,',
'). No':'). In',
', a tela moderna do SAP que abre no navegador e no celular, a mesma função aparece como um':', SAP’s modern interface that opens in the browser and on the phone, the same function appears as an',
'. Na tabela, o nome do app está em inglês, como na biblioteca oficial da SAP; no sistema em português o título aparece traduzido. Quando está escrito "só no SAP GUI", a função é usada pela tela clássica.':'. In the table, the app name is in English, as in the official SAP library; in a Portuguese system the title appears translated. Where it says "SAP GUI only", the function is used through the classic screen.',
'é a opção que segue as best practices do SAP. As alternativas servem para casos específicos e devem ser discutidas no Explore.':'is the option that follows SAP best practices. The alternatives are for specific cases and should be discussed in Explore.',
'Padrão recomendado':'Recommended standard','Padrão recomendado (best practice)':'Recommended standard (best practice)','Alternativa':'Alternative','Possibilidades':'Options',
'Scope items do SAP Best Practices':'SAP Best Practices scope items','Transações (T-codes) e apps Fiori':'Transactions (T-codes) and Fiori apps','App Fiori':'Fiori app',
'Por que usar':'Why use it','só no SAP GUI':'SAP GUI only','Opção':'Option',
'Recomendação do Head do módulo pelo padrão SAP (best practices). É ponto de partida para o workshop de fit-to-standard e pode mudar no Explore. Versão do projeto:':'Recommendation from the module Head based on the SAP standard (best practices). It is the starting point for the fit-to-standard workshop and may change in Explore. Project version:',
'. Scope items alinhados ao SAP Best Practices on-premise/private cloud; a lista oficial da versão fica no SAP Signavio Process Navigator e os apps na SAP Fiori Apps Library, para confirmar no Explore.':'. Scope items aligned with SAP Best Practices on-premise/private cloud; the official list for the release is in SAP Signavio Process Navigator and the apps in the SAP Fiori Apps Library, to be confirmed in Explore.',
'Concluído':'Completed','Concluído em':'Completed on','Em andamento':'In progress','Não iniciado':'Not started','Mapeado em 2025':'Mapped in 2025','Mapeado em 2026':'Mapped in 2026',
'Falta no mapeamento':'Missing in the mapping','Ano do mapeamento':'Mapping year','Módulo SAP':'SAP module','Nada':'Nothing',
/* estruturantes */
'Projeto SAP S/4HANA':'SAP S/4HANA project','Pontos estruturantes':'Key design points','Temas estruturantes':'Key design topics','Decididos':'Decided',
'Mapa de dependências':'Dependency map','O que definir':'What to define','Recomendação padrão SAP':'SAP standard recommendation','Status da decisão':'Decision status',
'Em discussão':'Under discussion','Decidido':'Decided','Depende de':'Depends on','Impacto':'Impact','Sustenta':'Supports','Considerações finais':'Final remarks',
'Incluído depois':'Added later','Fases do projeto (SAP Activate)':'Project phases (SAP Activate)','Fases do projeto:':'Project phases:','Módulos':'Modules','Por quê':'Why','Onde':'Where','Quem':'Who','Como':'How','Entregável':'Deliverable','Evidência':'Evidence','Status':'Status','Observação':'Note','Não iniciada':'Not started','Compras e estoques':'Procurement and inventory','Finanças e controladoria':'Finance and controlling','Grupos':'Groups','Sim':'Yes','Não':'No','SIM':'YES','NÃO':'NO',
'Base':'Base','Estrutura':'Structure','Operação':'Operation','Resultado':'Result','Organização':'Organization','Governança':'Governance','Planejamento':'Planning',
'Melhoria e resultados':'Improvement and results','Ativos e dados':'Assets and data','Utilidades':'Utilities',
'O tema 11 (contorno tracejado) foi incluído depois da lista original de dez temas.':'Topic 11 (dashed outline) was added after the original list of ten topics.',
'Mapeamento feito em 2025, antes do projeto atual. Faz parte do AS-IS, mas pode estar desatualizado em relação a como a área trabalha hoje: revisar antes de usar nos workshops.':'Mapping done in 2025, before the current project. It is part of the AS-IS, but it may be out of date compared with how the area works today: review it before using it in the workshops.',
'Os demais módulos entram aqui conforme os temas forem definidos.':'The other modules will be added here as their topics are defined.',
'Os demais módulos entram conforme os temas forem definidos.':'The other modules will be added as their topics are defined.',
'Matriz de áreas envolvidas em cada ponto. Clique em uma linha para abrir a ficha.':'Matrix of the areas involved in each point. Click a row to open its card.',
'Matriz de áreas envolvidas em cada tema. Clique em uma linha para abrir a ficha.':'Matrix of the areas involved in each topic. Click a row to open its card.',
'A seta indica dependência: o ponto de origem precisa estar definido para sustentar o seguinte.':'The arrow shows a dependency: the source point must be defined to support the next one.',
'A seta indica dependência: o tema de origem precisa estar definido para sustentar o seguinte.':'The arrow shows a dependency: the source topic must be defined to support the next one.',
'As áreas envolvidas foram lidas a partir do texto de cada ponto e devem ser validadas com os responsáveis. O status da decisão fica salvo só neste navegador.':'The areas involved were read from the text of each point and must be validated with the owners. The decision status is saved only in this browser.',
'As áreas envolvidas foram lidas a partir do texto de cada tema e devem ser validadas com os responsáveis. O status da decisão fica salvo só neste navegador.':'The areas involved were read from the text of each topic and must be validated with the owners. The decision status is saved only in this browser.',
'As grandes decisões de cada módulo que precisam estar fechadas antes do desenho da solução: quem é dono do quê, quais regras valem para todas as plantas e qual é o padrão SAP recomendado, organizadas por módulo e pelas fases do projeto (SAP Activate). Clique em um ponto no mapa para ver o que definir, o impacto e as áreas envolvidas.':'The major decisions in each module that must be settled before the solution design: who owns what, which rules apply to every plant and which SAP standard is recommended, organized by module and by project phase (SAP Activate). Click a point on the map to see what to define, the impact and the areas involved.',
'As grandes decisões de cada módulo que precisam estar fechadas antes do desenho da solução: quem é dono do quê, quais regras valem para todas as plantas e qual é o padrão SAP recomendado, organizadas por módulo e pelas fases do projeto (SAP Activate). Clique em um tema no mapa para ver o que definir, o impacto e as áreas envolvidas.':'The major decisions in each module that must be settled before the solution design: who owns what, which rules apply to every plant and which SAP standard is recommended, organized by module and by project phase (SAP Activate). Click a topic on the map to see what to define, the impact and the areas involved.',
/* dados estruturantes: grupos, camadas, áreas e títulos das matrizes */
'Base de engenharia':'Engineering base','Execução':'Execution','Rastreabilidade':'Traceability','Dados mestres':'Master data','Estoques e armazém':'Inventory and warehouse','Transporte':'Transportation','Financeiro e fiscal':'Finance and tax','Integração':'Integration','Governança técnica':'Technical governance','Arquitetura e integração':'Architecture and integration','Segurança':'Security','Estratégia':'Strategy','Escopo':'Scope','Pessoas':'People','Testes':'Testing','Prontidão':'Readiness','Plano':'Plan','Dados e saldos':'Data and balances','Estabilização':'Stabilization','Encerramento':'Closing','Evolução':'Evolution','Armazém (EWM)':'Warehouse (EWM)','Inventário':'Inventory','Desenho':'Design','Direção':'Direction','Controle':'Control','Agenda':'Schedule','Preparação':'Preparation','Cenários críticos':'Critical scenarios','Aceite':'Acceptance','Carga':'Load','Entrada':'Go-live','Monitorar':'Monitor','Validar':'Validate','Encerrar':'Close','Suprimentos':'Procurement','Engenharia':'Engineering','Manutenção/Metrologia':'Maintenance/Metrology','Finanças/Controladoria':'Finance/Controlling','Comercial/Clientes':'Sales/Customers','TI/Dados':'IT/Data','Manutenção/PCM':'Maintenance/Maintenance planning','Patrimônio':'Fixed assets','Sustentabilidade':'Sustainability','Produção/PCP':'Production/Production planning','Engenharia de processos':'Process engineering','Engenharia de produto':'Product engineering','Ferramentaria/Manutenção':'Tooling/Maintenance','Suprimentos/Logística':'Procurement/Logistics','Almoxarifado/Logística':'Storeroom/Logistics','Controladoria/Custos':'Controlling/Costs','Comercial':'Sales','Comercial OEM':'OEM sales','Comercial Reposição':'Aftermarket sales','Financeiro':'Finance','Logística':'Logistics','Arquitetura de TI':'IT architecture','Segurança da informação':'Information security','Dados mestres/PQO':'Master data/PQO','Auditoria interna':'Internal audit','Implementadora':'Implementation partner','Áreas de negócio':'Business areas','Infraestrutura':'Infrastructure','PMO':'PMO','Diretoria/Sponsor':'Board/Sponsor','Qualidade/Manutenção':'Quality/Maintenance','Controladoria/Fiscal':'Controlling/Tax','Sponsor/Diretoria':'Sponsor/Board','RH':'HR','Donos de processo':'Process owners','Key Users':'Key users','Plantas':'Plants','Consultoria':'Consultancy','Finanças/Fiscal':'Finance/Tax','Sponsor':'Sponsor','TI/AMS':'IT/AMS','Todos os temas envolvem pelo menos duas áreas além da Qualidade':'Every topic involves at least two areas besides Quality','Quase todos os temas envolvem mais de três áreas além da manutenção':'Almost every topic involves more than three areas besides Maintenance','Os temas de produção envolvem engenharia, qualidade e suprimentos':'Production topics involve engineering, quality and procurement','Os temas de compras e estoques envolvem fiscal, logística e dados':'Procurement and inventory topics involve tax, logistics and data','Os temas financeiros envolvem quase todas as áreas da empresa':'Finance topics involve almost every area of the company','Os temas de vendas envolvem comercial, fiscal e expedição':'Sales topics involve sales, tax and shipping','Os temas de TI envolvem segurança, dados e as áreas de negócio':'IT topics involve security, data and the business areas','As decisões do Discover envolvem a diretoria e todas as áreas':'Discover decisions involve the board and every area','As atividades do Prepare envolvem PMO, RH e os donos de processo':'Prepare activities involve the PMO, HR and the process owners','As atividades do Realize envolvem Key Users, consultoria e TI':'Realize activities involve key users, the consultancy and IT','O cutover envolve todas as áreas e parceiros externos':'Cutover involves every area and external partners','O Hypercare envolve TI, Key Users e os donos de processo':'Hypercare involves IT, key users and the process owners','Concluída':'Done'
};
/* rótulo que muda conforme o lugar */
var CTX=[['.crumbs',{'Início':'Home'}]];

function t(x){ var k=String(x).trim(); return D[k]!=null?D[k]:k; }
var FALTA={'fluxo':'flow','regras de negócio':'business rules','RACI':'RACI','SIPOC':'SIPOC','dados':'data'};
/* [expressão, tradução, 'a' = só em atributos (título, rótulo de leitura)] */
var R=[
[/^(\d+) processos?$/,function(_,n){return pl(n,'process','processes');}],
[/^(\d+) processos? de (\d{4})$/,function(_,n,a){return pl(n,'process','processes')+' from '+a;}],
[/^(\d+) processos? · key user: (.+)$/,function(_,n,k){return pl(n,'process','processes')+' · key user: '+k;}],
[/^Ver todos os processos de (.+) →$/,function(_,x){return 'See all '+t(x)+' processes →';}],
[/^Falta: (.+)$/,function(_,x){return 'Missing: '+x.split(', ').map(function(s){return FALTA[s]||s;}).join(', ');}],
[/^(\d+) processos no site · clique numa fatia ou num módulo para abrir$/,function(_,n){return n+' processes on the site · click a slice or a module to open';}],
[/^(.+): (\d+) processos?$/,function(_,x,n){return t(x)+': '+pl(n,'process','processes');}],
[/^(.+): (\d+) \((\d+)%\)$/,function(_,x,n,p){return t(x)+': '+n+' ('+p+'%)';}],
[/^até (\d{2}\/\d{2}\/\d{2,4})$/,function(_,d){return 'until '+us(d);}],
[/^em (\d+) dias? \((\d{2}\/\d{2}\/\d{2,4})\)$/,function(_,n,d){return 'in '+pl(n,'day','days')+' ('+us(d)+')';}],
[/^em (\d+) dias?$/,function(_,n){return 'in '+pl(n,'day','days');}],
[/^(\d{2}\/\d{2}) a (\d{2}\/\d{2})$/,function(_,a,b){return us(a)+' to '+us(b);}],
[/^a (\d{2}\/\d{2})$/,function(_,a){return 'to '+us(a);}],
[/^(\d{2})\/(\d{2})$/,function(_,d,m){return m+'/'+d;}],
[/^(\d{2}\/\d{2}\/\d{2,4})$/,function(_,d){return us(d);}],
[/^(\d{2}\/\d{2}\/\d{2,4}) – (\d{2}\/\d{2}\/\d{2,4})$/,function(_,a,b){return us(a)+' – '+us(b);}],
[/^(.+): (\d{2}\/\d{2}\/\d{2,4}) a (\d{2}\/\d{2}\/\d{2,4})$/,function(_,x,a,b){return t(x)+': '+us(a)+' to '+us(b);}],
[/^Ver os próximos eventos da fase (.+)$/,function(_,x){return 'See the upcoming events of the '+t(x)+' phase';}],
[/^Próximos eventos da fase (.+)$/,function(_,x){return 'Upcoming events of the '+t(x)+' phase';}],
[/^Soft skill: Módulo (\d+) \+ Desafio (\d+)$/,function(_,a,b){return 'Soft skill: Module '+a+' + Challenge '+b;}],
[/^Soft skill: Mentoria (\d+)(?: \+ pré-trabalho do Módulo (\d+))?( \(3 h on-line\))?$/,function(_,a,b,c){return 'Soft skill: Mentoring '+a+(b?' + Module '+b+' pre-work':'')+(c?' (3 h online)':'');}],
[/^Ver as (\d+) atividades que faltam no onboarding$/,function(_,n){return 'See the '+n+' remaining onboarding activities';}],
[/^(\d+) fluxos? no Bizagi$/,function(_,n){return pl(n,'flow','flows')+' in Bizagi';}],
[/^(Janeiro|Fevereiro|Março|Abril|Maio|Junho|Julho|Agosto|Setembro|Outubro|Novembro|Dezembro) de (\d{4})$/,function(_,m,y){return ({Janeiro:'January',Fevereiro:'February','Março':'March',Abril:'April',Maio:'May',Junho:'June',Julho:'July',Agosto:'August',Setembro:'September',Outubro:'October',Novembro:'November',Dezembro:'December'})[m]+' '+y;}],
[/^Plano de ação \(5W1H\) · (\d+) aç(ão|ões)$/,function(_,n){return 'Action plan (5W1H) · '+pl(n,'action','actions');}],
[/^(\d+) de (\d+) temas de (.+) na fase (.+)$/,function(_,a,b,m,f){return a+' of '+b+' '+t(m)+' topics in the '+f+' phase';}],
[/^(.+) e (.+) concentram (\d+)% dos processos\.$/,function(_,a,b,n){return t(a)+' and '+t(b)+' account for '+n+'% of the processes.';}],
[/^(.+) concentra todos os processos\.$/,function(_,a){return t(a)+' holds all the processes.';}],
[/^(\d+) ainda são mapeamentos de 2025, a revisar\.$/,function(_,n){return n+' are still 2025 mappings, to be reviewed.';}],
[/^(\d+) têm alguma parte faltando no mapeamento\.$/,function(_,n){return n+' have some part missing in the mapping.';}],
[/^(\d+) incompletos?$/,function(_,n){return n+' incomplete';}],
[/^(\d+) de (\d{4})$/,function(_,a,y){return a+' from '+y;}],
[/^processos de (\d{4})$/,function(_,y){return 'processes from '+y;}],
[/^(.+): (\d+) processos, (\d+)%$/,function(_,x,n,p){return t(x)+': '+pl(n,'process','processes')+', '+p+'%';}],
[/^(.+): (\d+) processos \((\d+)%\)$/,function(_,x,n,p){return t(x)+': '+pl(n,'process','processes')+' ('+p+'%)';}],
[/^key user (.+)$/,function(_,k){return 'key user '+k;}],
[/^Fluxo (.+)$/,function(_,x){return 'Flow '+x;},'a'],
[/^(\d+) imagens? · telas de sistema, planilhas e etiquetas usadas hoje · clique para ampliar$/,function(_,n){return pl(n,'image','images')+' · system screens, spreadsheets and labels used today · click to enlarge';}],
[/^(\d+) (?:arquivos ou registros usados|arquivo ou registro usado) hoje, com (\d+) campos?\. É a base para planejar a carga de dados no SAP\.$/,function(_,a,b){return pl(a,'file or record','files or records')+' used today, with '+pl(b,'field','fields')+'. It is the basis for planning the data load into SAP.';}],
[/^(\d+) campos? · (.+)$/,function(_,n,x){return pl(n,'field','fields')+' · '+x;}],
[/^Ampliar print (\d+): (.+)$/,function(_,n,x){return 'Enlarge screenshot '+n+': '+x;},'a'],
[/^Sugestão inicial pelo padrão SAP \(best practices\), a validar pelo Head de (.+) e pela consultoria no Explore\. Versão do projeto:$/,function(_,m){return 'Initial suggestion based on the SAP standard (best practices), to be validated by the '+m+' Head and the consultancy in Explore. Project version:';}],
[/^Conectado desde (\d{2}\/\d{2}\/\d{4}),? (\d{2}:\d{2})\.$/,function(_,d,h){return 'Signed in since '+us(d)+', '+h+'.';}],
[/^Mapa dos (pontos|temas) estruturantes de (.+) e suas dependências$/,function(_,u,m){return 'Map of the '+m+' key design '+(u==='pontos'?'points':'topics')+' and their dependencies';}],
[/^(Ponto|Tema) (\d+): (.+)$/,function(_,u,n,x){return (u==='Ponto'?'Point ':'Topic ')+n+': '+x;},'a'],
[/^(\d+) (pontos|temas)$/,function(_,n,u){return n+' '+(u==='pontos'?(n==1?'point':'points'):(n==1?'topic':'topics'));}]
];
var REV={}; Object.keys(D).forEach(function(k){ if(D[k]!==k) REV[D[k]]=k; });

function norm(s){ return s.replace(/\s+/g,' ').trim(); }
function tr0(k,attr){
  if(D[k]!=null) return D[k];
  for(var i=0;i<R.length;i++){ var r=R[i]; if(r[2]==='a'&&!attr) continue; var m=k.match(r[0]); if(m) return r[1].apply(null,m); }
  return null;
}
function tr(s,ctx,attr){
  var k=norm(s); if(!k||!(/[A-Za-zÀ-ú]/.test(k)||/^\d{2}\/\d{2}(\/\d{2,4})?( – \d{2}\/\d{2}\/\d{2,4})?$/.test(k))) return null;
  var v=ctx&&ctx[k]!=null?ctx[k]:tr0(k,attr);
  if(v==null&&k.indexOf(' · ')>0){ /* listas com " · ": traduz cada parte */
    var ps=k.split(' · '), hit=false, ok=true;
    v=ps.map(function(p){ var x=tr0(p,attr); if(x!=null){ hit=true; return x; } if(!/^[A-Z0-9][A-Z0-9/&\- ]*$/.test(p)) ok=false; return p; }).join(' · ');
    if(!hit||!ok) v=null;
  }
  if(v==null) return null;
  return s.match(/^\s*/)[0]+v+s.match(/\s*$/)[0];
}
var SKIP='script,style,textarea,code,[data-noi18n]';
function ctxOf(el){ for(var i=0;i<CTX.length;i++) if(el.closest(CTX[i][0])) return CTX[i][1]; return null; }
function doText(n){
  var p=n.parentNode; if(!p||p.nodeType!==1||p.closest(SKIP)) return;
  var cur=n.nodeValue;
  if(n.__v!==cur){ var b=norm(cur); n.__pt=REV[b]!=null?cur.replace(b,REV[b]):cur; }
  var out=L==='en'?(tr(n.__pt,ctxOf(p))||n.__pt):n.__pt;
  n.__v=out; if(cur!==out) n.nodeValue=out;
}
var A=['title','aria-label','placeholder'];
function doAttrs(el){
  if(!el.hasAttribute) return;
  for(var i=0;i<A.length;i++){ var a=A[i]; if(!el.hasAttribute(a)) continue;
    var cur=el.getAttribute(a), st=el.__a||(el.__a={});
    if(st[a+'~']!==cur){ st[a]=REV[cur]!=null?REV[cur]:cur; }
    var out=L==='en'?(tr(st[a],null,true)||st[a]):st[a];
    st[a+'~']=out; if(cur!==out) el.setAttribute(a,out);
  }
}
function walk(root){
  if(!root) return;
  if(root.nodeType===3){ doText(root); return; }
  if(root.nodeType!==1&&root.nodeType!==9) return;
  if(root.nodeType===1){ if(root.matches(SKIP)) return; doAttrs(root); }
  var w=document.createTreeWalker(root,5,{acceptNode:function(n){ return n.nodeType===1&&n.matches(SKIP)?2:1; }}), n;
  while((n=w.nextNode())){ if(n.nodeType===3) doText(n); else doAttrs(n); }
}
var busy=false;
var mo=new MutationObserver(function(recs){
  if(L!=='en'||busy) return; busy=true;
  try{ for(var i=0;i<recs.length;i++){ var r=recs[i];
    if(r.type==='childList'){ for(var j=0;j<r.addedNodes.length;j++) walk(r.addedNodes[j]); }
    else if(r.type==='characterData') doText(r.target);
    else if(r.type==='attributes') doAttrs(r.target);
  } mo.takeRecords(); }finally{ busy=false; }
});
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:A});

function sync(){ document.querySelectorAll('[data-lang]').forEach(function(b){ b.setAttribute('aria-pressed',String(b.dataset.lang===L)); }); }
function setLang(l){
  L=l==='en'?'en':'pt'; try{ localStorage.setItem('pc-lang',L); }catch(e){}
  document.documentElement.lang=L==='en'?'en-US':'pt-BR';
  sync(); location.reload(); /* recarrega para trocar também o conteúdo dos processos */
}
window.pcLang=function(){ return L; };
window.pcSetLang=setLang;
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-lang]'); if(b&&b.dataset.lang!==L) setLang(b.dataset.lang); });
document.addEventListener('DOMContentLoaded',function(){ sync(); if(L==='en'){ busy=true; try{ walk(document.documentElement); }finally{ busy=false; mo.takeRecords(); } } });
})();
