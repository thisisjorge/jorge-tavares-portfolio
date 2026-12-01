import type { Locale } from '@/lib/i18n'

export const site = {
  name: 'Jorge Tavares',
  url: 'https://jorgetavares.dev',
  contact: { email: 'ejorgeotavares@gmail.com', github: 'https://github.com/thisisjorge', linkedin: 'https://www.linkedin.com/in/jorgevolitavares/' },
}

const sharedTech = { lead: ['Next.js', 'API REST', 'Structured outputs'], support: ['TypeScript', 'Classification', 'API REST'], workflow: ['Webhooks', 'Workflow design', 'JSON'] }

const pt = {
  meta: { title: 'Jorge Tavares | Engenheiro de Software — Web, Automação e IA', description: 'Engenheiro de Software especializado em aplicações web (Next.js, TypeScript), automação de workflows (n8n, APIs), IA aplicada e PostgreSQL. Veja projetos e Labs.', ogTitle: 'Jorge Tavares | Engenheiro de Software — Web, Automação e IA', ogDescription: 'Construo aplicações web e automações que conectam ferramentas, dados e IA. Da interface que você usa ao processo que acontece por trás.', labsTitle: 'Labs | Experimentos interativos' },
  navigation: [{ label: 'Início', hash: 'home' }, { label: 'Projetos', hash: 'work' }, { label: 'Labs', hash: 'labs' }, { label: 'Sobre', hash: 'about' }, { label: 'Contato', hash: 'contact' }],
  header: { home: 'Jorge Tavares, início', primary: 'Navegação principal', mobile: 'Navegação móvel', open: 'Abrir menu', close: 'Fechar menu', menu: 'Menu', commands: 'Abrir comandos, Control ou Command K', dialogTitle: 'Navegar pelo portfólio', dialogDescription: 'Procure uma página ou use as setas e Enter.', search: 'Buscar página', placeholder: 'Para onde vamos?', pages: 'Páginas', empty: 'Nenhuma página encontrada.', closeCommands: 'Fechar comandos', cvAts: 'Baixar CV ATS', cvVisual: 'Baixar CV visual' },
  hero: { eyebrow: 'Software Engineer | Automation & AI | Backend & Cloud', title: 'Interfaces claras.', accent: 'Sistemas conectados.', description: 'Construo software que conecta produto, automação, IA, APIs e dados. Trabalho da interface ao backend e das integrações à infraestrutura em cloud.', projects: 'Ver projetos', lab: 'Executar um Lab', asideLabel: 'Experimentos em destaque', notebook: 'Caderno de construção', notebookText: 'Sistemas que você pode colocar à prova.', featured: ['Mensagem em lead', 'Ticket em prioridade', 'Ideia em fluxo'], stack: 'TypeScript · Python · PostgreSQL · Docker · Cloud', selected: 'Trabalho selecionado' },
  work: { kicker: '01 / Trabalho selecionado', note: 'Sistemas em produção', title: 'Do projeto à produção.', description: 'Sistemas full-stack, aplicações com IA e produtos digitais publicados.', imageLabel: 'Explorar case do PRISMA OS, abre em nova aba', imageAlt: 'Visão do dia do PRISMA OS no desktop, com atendimentos, agenda e alertas.', category: 'Sistema web / gestão de clínicas e IA', context: 'O contexto', contextText: 'Centralizar atendimento, agenda, histórico de clientes e oportunidades de venda em uma única operação.', delivery: 'A entrega', deliveryText: 'Monorepo Next.js e NestJS com PostgreSQL, filas BullMQ/Redis, Socket.IO, Vercel AI SDK e n8n.', stack: 'Stack', visit: 'Explorar case', newTab: ' (abre em nova aba)' },
  labsSection: { kicker: '02 / Laboratório aberto', note: 'Experimentos interativos', title: 'Sistemas abertos', accent: 'à experimentação.', description: 'Use um exemplo, execute o fluxo e inspecione a resposta. Cada Lab conecta esta interface a uma automação real.', open: 'Abrir experimento', disclaimer: 'Use apenas dados fictícios. Os exemplos estão disponíveis dentro de cada Lab.' },
  capabilitiesSection: { kicker: '03 / Como construo', title: 'Entre a interface e os dados.', description: 'Trabalho nas conexões que fazem um sistema funcionar de ponta a ponta.' },
  about: { kicker: '04 / Por trás dos sistemas', title: 'Gosto de entender', accent: 'como as partes se conectam.', paragraphs: ['Meu trabalho reúne desenvolvimento web, automação e IA aplicada. Construo interfaces e conecto ferramentas para transformar processos manuais em sistemas digitais.', 'Este portfólio também faz parte desse trabalho: uma aplicação Next.js com Labs que executam workflows e retornam dados estruturados.'], cvAts: 'Baixar CV ATS', cvVisual: 'Baixar CV visual', cvNote: 'ATS para processos seletivos. Visual para uma leitura rápida.', diagramNote: 'Modelo interativo das camadas de um sistema. Esta simulação é visual; as execuções reais estão nos Labs.', education: 'Formação', study: 'O estudo continua.', details: 'Cursos e formação complementar' },
  contact: { kicker: '05 / Contato', title: 'O que vamos construir?', invitation: 'Tem um projeto, uma integração para resolver ou uma oportunidade de trabalho?', note: 'Web, automação e IA aplicada.' },
  footer: { note: 'Construindo e conectando.', top: 'Voltar ao topo' },
  system: { caption: 'ARQUITETURA EM MOVIMENTO', connections: ['requisição', 'contexto', 'persistência'], descriptions: ['Uma interface clara. O ponto de entrada de cada interação.', 'Contratos definidos. Entradas validadas no servidor.', 'Etapas coordenadas. Cada evento move o processo adiante.', 'Contexto transformado em decisões e saídas estruturadas.', 'Informações organizadas. Uma base para a próxima ação.'], nodeTitles: ['Frontend', 'API', 'Automação', 'Inteligência', 'Dados'], complete: 'Fluxo simulado. Tudo conectado.', run: 'Simular fluxo', running: 'Executando', runLabel: 'Simular fluxo do sistema' },
  labPage: { missing: 'Lab não encontrado', back: 'Voltar aos Labs', interactive: 'Experimento interativo', privacy: 'Use dados fictícios para testar este Lab. Nenhuma informação pessoal ou confidencial deve ser enviada.', others: 'Outros experimentos', all: 'Todos os Labs' },
  labs: [
    { slug: 'lead-qualification', number: '01', name: 'Qualificação de leads', category: 'IA + AUTOMAÇÃO', description: 'De uma mensagem aberta a uma oportunidade estruturada. Experimente um fluxo de qualificação comercial.', steps: ['Entrada', 'Validação', 'Análise', 'Qualificação', 'Saída'], tech: sharedTech.lead },
    { slug: 'support-triage', number: '02', name: 'Triagem de suporte', category: 'IA + OPERAÇÕES', description: 'Classifique solicitações, identifique prioridades e encaminhe cada ticket para a equipe certa.', steps: ['Ticket', 'Classificação', 'Prioridade', 'Encaminhamento'], tech: sharedTech.support },
    { slug: 'automation-visualizer', number: '03', name: 'Automation Visualizer', category: 'WORKFLOWS + DADOS', description: 'Acompanhe uma execução de ponta a ponta. Inspecione etapas, simule uma falha e veja a resposta estruturada.', steps: ['Webhook', 'Validate', 'Transform', 'AI', 'Database', 'Response'], tech: sharedTech.workflow },
  ],
  project: { title: 'PRISMA OS', tech: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Vercel AI SDK'], link: 'https://l3velup.dev/projetos/prisma-os' },
  capabilities: [{ title: 'Web', items: ['Next.js e TypeScript', 'Interfaces de produto', 'Landing pages', 'Aplicações responsivas'] }, { title: 'Automação', items: ['n8n e webhooks', 'Integração de APIs', 'Desenho de workflows', 'Processos conectados'] }, { title: 'Inteligência artificial', items: ['Saídas estruturadas', 'Classificação de dados', 'Workflows com IA', 'Agentes e integrações'] }, { title: 'Backend & dados', items: ['PostgreSQL e Supabase', 'APIs REST', 'Validação de dados', 'Integrações server-side'] }],
  courses: [
    { group: 'FORMAÇÃO ACADÊMICA', courses: [
      { title: 'Análise e Desenvolvimento de Sistemas', subtitle: 'Universidade Tiradentes - Unit (Conclusão: 2026.2)' },
    ] },
    { group: 'CERTIFICAÇÕES — 2026', courses: [
      { title: 'AI Engineer for Developers Associate', subtitle: 'DataCamp · Certificação formal · Setembro de 2026 · Credential ID: AIEDA0013477543008' },
      { title: 'Micro1 Certified Talent — AI Interview Certification', subtitle: 'micro1 · Setembro de 2026' },
    ] },
    { group: 'DATACAMP — BACKEND, CLOUD & DEVOPS — 2026', courses: [
      { title: 'Intermediate Docker', subtitle: 'DataCamp' },
      { title: 'Introduction to Kubernetes', subtitle: 'DataCamp' },
      { title: 'DevOps Concepts', subtitle: 'DataCamp' },
      { title: 'Introduction to FastAPI', subtitle: 'DataCamp' },
      { title: 'Creating PostgreSQL Databases', subtitle: 'DataCamp' },
      { title: 'CI/CD for Machine Learning', subtitle: 'DataCamp' },
      { title: 'AWS Cloud Technology and Services', subtitle: 'DataCamp' },
      { title: 'Azure API Management', subtitle: 'DataCamp' },
    ] },
    { group: 'FIAP - Courses 2026', courses: [
      { title: 'Marketing em Plataformas de Social Media', subtitle: '60h' },
      { title: 'Prompt Engineering', subtitle: '80h' },
      { title: 'Agentes Autônomos / Agentic AI', subtitle: '40h' },
      { title: 'Customer Experience Management (CX)', subtitle: '40h' },
      { title: 'Leadership Communication', subtitle: '40h' },
      { title: 'Chatbots', subtitle: '60h' },
      { title: 'Business Intelligence (BI)', subtitle: '40h' },
      { title: 'User Experience (UX)', subtitle: '60h' },
    ] },
    { group: 'FORMAÇÃO COMPLEMENTAR', courses: [
      { title: 'GitHub Foundations', subtitle: 'DataCamp, em colaboração com GitHub (9h)' },
      { title: 'Aprenda IA com Google Cloud', subtitle: 'Capacita+ / Guinness World Records' },
      { title: 'Serviços Administrativos', subtitle: 'SENAC (1200h)' },
      { title: 'Auxiliar Administrativo', subtitle: 'Brastec (40h)' },
    ] },
  ],
} as const

const en = {
  meta: { title: 'Jorge Tavares | Software Engineer — Web, Automation & AI', description: 'Software Engineer building web apps (Next.js, TypeScript), workflow automation (n8n, APIs), applied AI and PostgreSQL systems. Explore projects and Labs.', ogTitle: 'Jorge Tavares | Software Engineer — Web, Automation & AI', ogDescription: 'I build web applications and automations that connect tools, data and AI, from the interface to the systems behind it.', labsTitle: 'Labs | Interactive experiments' },
  navigation: [{ label: 'Home', hash: 'home' }, { label: 'Work', hash: 'work' }, { label: 'Labs', hash: 'labs' }, { label: 'About', hash: 'about' }, { label: 'Contact', hash: 'contact' }],
  header: { home: 'Jorge Tavares, home', primary: 'Primary navigation', mobile: 'Mobile navigation', open: 'Open menu', close: 'Close menu', menu: 'Menu', commands: 'Open commands, Control or Command K', dialogTitle: 'Navigate the portfolio', dialogDescription: 'Search for a page or use the arrow keys and Enter.', search: 'Search pages', placeholder: 'Where should we go?', pages: 'Pages', empty: 'No pages found.', closeCommands: 'Close commands', cvAts: 'Download ATS resume', cvVisual: 'Download visual resume' },
  hero: { eyebrow: 'Software Engineer | Automation & AI | Backend & Cloud', title: 'Clear interfaces.', accent: 'Connected systems.', description: 'I build software that connects products, automation, AI, APIs, and data. I work across the interface, backend, integrations, and cloud infrastructure.', projects: 'View projects', lab: 'Run a Lab', asideLabel: 'Featured experiments', notebook: 'Build notebook', notebookText: 'Systems you can put to the test.', featured: ['Message to lead', 'Ticket to priority', 'Idea to workflow'], stack: 'TypeScript · Python · PostgreSQL · Docker · Cloud', selected: 'Selected work' },
  work: { kicker: '01 / Selected work', note: 'Systems in production', title: 'From project to production.', description: 'Published full-stack systems, AI applications, and digital products.', imageLabel: 'Explore PRISMA OS case study, opens in a new tab', imageAlt: 'PRISMA OS desktop daily overview showing appointments, calendar and alerts.', category: 'Web system / clinic operations & AI', context: 'Context', contextText: 'Bring conversations, appointments, client history, and sales opportunities together into a single operation.', delivery: 'Delivery', deliveryText: 'Next.js and NestJS monorepo with PostgreSQL, BullMQ/Redis, Socket.IO, Vercel AI SDK, and custom n8n nodes.', stack: 'Stack', visit: 'Explore case study', newTab: ' (opens in a new tab)' },
  labsSection: { kicker: '02 / Open lab', note: 'Interactive experiments', title: 'Systems open', accent: 'for experimentation.', description: 'Use an example, run the workflow and inspect the response. Each Lab connects this interface to a live automation.', open: 'Open experiment', disclaimer: 'Use fictional data only. Examples are available inside each Lab.' },
  capabilitiesSection: { kicker: '03 / How I build', title: 'Between the interface and the data.', description: 'I work on the connections that make a system operate from end to end.' },
  about: { kicker: '04 / Behind the systems', title: 'I like to understand', accent: 'how the parts connect.', paragraphs: ['My work combines web development, workflow automation and applied AI. I build interfaces and connect tools to turn manual processes into digital systems.', 'This portfolio is part of that work: a Next.js application with Labs that run workflows and return structured data.'], cvAts: 'Download ATS resume', cvVisual: 'Download visual resume', cvNote: 'ATS version for applications. Visual version for a quick read.', diagramNote: 'Interactive model of a system\'s layers. This simulation is visual; live executions are available in the Labs.', education: 'Education', study: 'Learning continues.', details: 'Courses and additional training' },
  contact: { kicker: '05 / Contact', title: 'What shall we build?', invitation: 'Have a project, an integration to solve or a job opportunity?', note: 'Web, automation and applied AI.' },
  footer: { note: 'Building and connecting.', top: 'Back to top' },
  system: { caption: 'ARCHITECTURE IN MOTION', connections: ['request', 'context', 'persistence'], descriptions: ['A clear interface. The entry point for each interaction.', 'Defined contracts. Inputs validated on the server.', 'Coordinated steps. Each event moves the process forward.', 'Context transformed into decisions and structured outputs.', 'Organized information. A foundation for the next action.'], nodeTitles: ['Frontend', 'API', 'Automation', 'Intelligence', 'Data'], complete: 'Workflow simulated. Everything connected.', run: 'Simulate workflow', running: 'Running', runLabel: 'Simulate system workflow' },
  labPage: { missing: 'Lab not found', back: 'Back to Labs', interactive: 'Interactive experiment', privacy: 'Use fictional data to test this Lab. Do not submit personal or confidential information.', others: 'Other experiments', all: 'All Labs' },
  labs: [
    { slug: 'lead-qualification', number: '01', name: 'Lead qualification', category: 'AI + AUTOMATION', description: 'Turn an open message into a structured opportunity. Try a commercial qualification workflow.', steps: ['Input', 'Validation', 'Analysis', 'Qualification', 'Output'], tech: sharedTech.lead },
    { slug: 'support-triage', number: '02', name: 'Support triage', category: 'AI + OPERATIONS', description: 'Classify requests, identify priorities and route each ticket to the right team.', steps: ['Ticket', 'Classification', 'Priority', 'Routing'], tech: sharedTech.support },
    { slug: 'automation-visualizer', number: '03', name: 'Automation Visualizer', category: 'WORKFLOWS + DATA', description: 'Follow an execution from end to end. Inspect its steps, simulate a failure and review the structured response.', steps: ['Webhook', 'Validate', 'Transform', 'AI', 'Database', 'Response'], tech: sharedTech.workflow },
  ],
  project: { title: 'PRISMA OS', tech: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Vercel AI SDK'], link: 'https://l3velup.dev/projetos/prisma-os' },
  capabilities: [{ title: 'Web', items: ['Next.js and TypeScript', 'Product interfaces', 'Landing pages', 'Responsive applications'] }, { title: 'Automation', items: ['n8n and webhooks', 'API integrations', 'Workflow design', 'Connected processes'] }, { title: 'Artificial intelligence', items: ['Structured outputs', 'Data classification', 'AI workflows', 'Agents and integrations'] }, { title: 'Backend & data', items: ['PostgreSQL and Supabase', 'REST APIs', 'Data validation', 'Server-side integrations'] }],
  courses: [
    { group: 'ACADEMIC EDUCATION', courses: [
      { title: 'Systems Analysis and Development', subtitle: 'Universidade Tiradentes - Unit (Expected completion: 2026.2)' },
    ] },
    { group: 'CERTIFICATIONS — 2026', courses: [
      { title: 'AI Engineer for Developers Associate', subtitle: 'DataCamp · Formal certification · September 2026 · Credential ID: AIEDA0013477543008' },
      { title: 'Micro1 Certified Talent — AI Interview Certification', subtitle: 'micro1 · September 2026' },
    ] },
    { group: 'DATACAMP — BACKEND, CLOUD & DEVOPS — 2026', courses: [
      { title: 'Intermediate Docker', subtitle: 'DataCamp' },
      { title: 'Introduction to Kubernetes', subtitle: 'DataCamp' },
      { title: 'DevOps Concepts', subtitle: 'DataCamp' },
      { title: 'Introduction to FastAPI', subtitle: 'DataCamp' },
      { title: 'Creating PostgreSQL Databases', subtitle: 'DataCamp' },
      { title: 'CI/CD for Machine Learning', subtitle: 'DataCamp' },
      { title: 'AWS Cloud Technology and Services', subtitle: 'DataCamp' },
      { title: 'Azure API Management', subtitle: 'DataCamp' },
    ] },
    { group: 'FIAP - COURSES 2026', courses: [
      { title: 'Marketing on Social Media Platforms', subtitle: '60h' },
      { title: 'Prompt Engineering', subtitle: '80h' },
      { title: 'Autonomous Agents / Agentic AI', subtitle: '40h' },
      { title: 'Customer Experience Management (CX)', subtitle: '40h' },
      { title: 'Leadership Communication', subtitle: '40h' },
      { title: 'Chatbots', subtitle: '60h' },
      { title: 'Business Intelligence (BI)', subtitle: '40h' },
      { title: 'User Experience (UX)', subtitle: '60h' },
    ] },
    { group: 'ADDITIONAL TRAINING', courses: [
      { title: 'GitHub Foundations', subtitle: 'DataCamp, in collaboration with GitHub (9h)' },
      { title: 'Learn AI with Google Cloud', subtitle: 'Capacita+ / Guinness World Records' },
      { title: 'Professional Training in Administrative Services', subtitle: 'SENAC (1,200h)' },
      { title: 'Administrative Assistant', subtitle: 'Brastec (40h)' },
    ] },
  ],
} as const

export const localizedContent = { pt, en } as const
export type LabSlug = (typeof pt.labs)[number]['slug']
export function getContent(locale: Locale) { return localizedContent[locale] }
