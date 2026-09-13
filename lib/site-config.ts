export const siteConfig = {
  name: 'Jorge Tavares',
  url: 'https://jorgetavares.dev',
  description: 'Sistemas digitais que conectam web, automação e inteligência artificial. Projetos autorais e experimentos interativos de Jorge Tavares.',
  contact: { email: 'ejorgeotavares@gmail.com', github: '', linkedin: '' },
}

export const navigation = [
  { label: 'Início', href: '/#home' },
  { label: 'Projetos', href: '/#work' },
  { label: 'Labs', href: '/#labs' },
  { label: 'Sobre', href: '/#about' },
  { label: 'Contato', href: '/#contact' },
]

export const labs = [
  { slug: 'lead-qualification', number: '01', name: 'Qualificação de leads', category: 'IA + AUTOMAÇÃO', description: 'De uma mensagem aberta a uma oportunidade estruturada. Experimente um fluxo de qualificação comercial.', short: 'O contexto certo, antes da primeira conversa.', steps: ['Entrada', 'Validação', 'Análise', 'Qualificação', 'Saída'], tech: ['Next.js', 'API REST', 'Structured outputs'] },
  { slug: 'support-triage', number: '02', name: 'Triagem de suporte', category: 'IA + OPERAÇÕES', description: 'Classifique solicitações, identifique prioridades e encaminhe cada ticket para a equipe certa.', short: 'Cada solicitação no lugar certo.', steps: ['Ticket', 'Classificação', 'Prioridade', 'Encaminhamento'], tech: ['TypeScript', 'Classificação', 'API REST'] },
  { slug: 'automation-visualizer', number: '03', name: 'Automação em movimento', category: 'WORKFLOWS + DADOS', description: 'Acompanhe uma execução de ponta a ponta. Inspecione etapas, simule uma falha e veja a resposta estruturada.', short: 'Da entrada à resposta. Sem caixas-pretas.', steps: ['Webhook', 'Validate', 'Transform', 'AI', 'Database', 'Response'], tech: ['Webhooks', 'Workflow design', 'JSON'] },
] as const

export type LabSlug = (typeof labs)[number]['slug']

export const projects = [
  { number: '01', title: 'Da mensagem à oportunidade.', description: 'Um fluxo que transforma pedidos abertos em leads estruturados, com contexto para a próxima ação.', category: 'QUALIFICAÇÃO INTELIGENTE', slug: 'lead-qualification', tech: ['Next.js', 'TypeScript', 'API REST'], status: 'Protótipo funcional' },
  { number: '02', title: 'O caminho entre os sistemas.', description: 'Uma visão transparente de como dados são recebidos, transformados e encaminhados por uma automação.', category: 'ORQUESTRAÇÃO DE WORKFLOWS', slug: 'automation-visualizer', tech: ['Webhooks', 'JSON', 'Automação'], status: 'Protótipo funcional' },
]

export const capabilities = [
  { title: 'Web', items: ['Next.js e TypeScript', 'Interfaces de produto', 'Landing pages', 'Aplicações responsivas'] },
  { title: 'Automação', items: ['n8n e webhooks', 'Integração de APIs', 'Desenho de workflows', 'Processos conectados'] },
  { title: 'Inteligência artificial', items: ['Saídas estruturadas', 'Classificação de dados', 'Workflows com IA', 'Agentes e integrações'] },
  { title: 'Backend & dados', items: ['PostgreSQL e Supabase', 'APIs REST', 'Validação de dados', 'Integrações server-side'] },
]

export const infrastructure = [
  { layer: 'WEB', host: 'jorgetavares.dev', provider: 'Next.js / Vercel', status: 'FRONTEND ATIVO', connected: true },
  { layer: 'AUTOMAÇÃO', host: 'n8n.jorgetavares.dev', provider: 'Workflows / APIs', status: 'CONEXÃO PLANEJADA', connected: false },
  { layer: 'DADOS', host: 'Supabase', provider: 'PostgreSQL', status: 'CONEXÃO PLANEJADA', connected: false },
]

export const courses = [
  { group: 'FIAP', courses: [
    { title: 'Prompt Engineering', hours: 80, status: 'completed', subtitle: undefined },
    { title: 'Marketing em Plataformas de Social Media', hours: 60, status: 'completed', subtitle: undefined },
    { title: 'Trilha em andamento', hours: 280, status: 'planned', subtitle: 'Agentic AI · Chatbots · Business Intelligence · User Experience · Customer Experience Management · Leadership Communication' }
  ]},
  { group: 'GitHub / DataCamp', courses: [
    { title: 'GitHub Foundations', hours: 9, status: 'completed', subtitle: 'DataCamp, em colaboração com GitHub' }
  ]}
]
