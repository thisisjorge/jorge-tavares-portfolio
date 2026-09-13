export const siteConfig = {
  name: 'Jorge Tavares',
  url: 'https://jorgetavares.dev',
  description: 'Sistemas digitais que conectam web, automação e inteligência artificial. Projetos autorais e experimentos interativos de Jorge Tavares.',
  contact: { email: 'ejorgeotavares@gmail.com', github: 'https://github.com/thisisjorge', linkedin: 'https://www.linkedin.com/in/jorgevolitavares/' },
}

export const navigation = [
  { label: 'Início', href: '/#home' },
  { label: 'Projetos', href: '/#work' },
  { label: 'Labs', href: '/#labs' },
  { label: 'Sobre', href: '/#about' },
  { label: 'Contato', href: '/#contact' },
]

export const labs = [
  { slug: 'lead-qualification', number: '01', name: 'Qualificação de leads', category: 'IA + AUTOMAÇÃO', description: 'De uma mensagem aberta a uma oportunidade estruturada. Experimente um fluxo de qualificação comercial.', short: 'O contexto certo, antes da primeira conversa.', steps: ['Entrada', 'Validação', 'Análise', 'Qualificação', 'Saída'], tech: ['Next.js', 'API REST', 'Structured outputs'], status: 'LIVE · n8n' },
  { slug: 'support-triage', number: '02', name: 'Triagem de suporte', category: 'IA + OPERAÇÕES', description: 'Classifique solicitações, identifique prioridades e encaminhe cada ticket para a equipe certa.', short: 'Cada solicitação no lugar certo.', steps: ['Ticket', 'Classificação', 'Prioridade', 'Encaminhamento'], tech: ['TypeScript', 'Classificação', 'API REST'], status: 'LIVE · n8n' },
  { slug: 'automation-visualizer', number: '03', name: 'Automação em movimento', category: 'WORKFLOWS + DADOS', description: 'Acompanhe uma execução de ponta a ponta. Inspecione etapas, simule uma falha e veja a resposta estruturada.', short: 'Da entrada à resposta. Sem caixas-pretas.', steps: ['Webhook', 'Validate', 'Transform', 'AI', 'Database', 'Response'], tech: ['Webhooks', 'Workflow design', 'JSON'], status: 'DEMO / MOCK' },
] as const

export type LabSlug = (typeof labs)[number]['slug']

export const projects = [
  { number: '01', title: 'Da mensagem à oportunidade.', description: 'Um fluxo que transforma pedidos abertos em leads estruturados, com contexto para a próxima ação.', category: 'QUALIFICAÇÃO INTELIGENTE', slug: 'lead-qualification', tech: ['Next.js', 'TypeScript', 'API REST'], status: 'LIVE · n8n' },
  { number: '02', title: 'O caminho entre os sistemas.', description: 'Uma visão transparente de como dados são recebidos, transformados e encaminhados por uma automação.', category: 'ORQUESTRAÇÃO DE WORKFLOWS', slug: 'automation-visualizer', tech: ['Webhooks', 'JSON', 'Automação'], status: 'LIVE · n8n' },
  { number: '03', title: 'Clínica Lapidar', description: 'Website institucional publicado para clínica de estética, com experiência responsiva, domínio próprio, integração com WhatsApp e Google Maps.', category: 'PROJETO REAL', slug: 'clinica-lapidar', tech: ['Next.js', 'React', 'TailwindCSS'], status: 'PUBLICADO', link: 'https://clinicalapidarestetica.com.br/' },
]

export const capabilities = [
  { title: 'Web', items: ['Next.js e TypeScript', 'Interfaces de produto', 'Landing pages', 'Aplicações responsivas'] },
  { title: 'Automação', items: ['n8n e webhooks', 'Integração de APIs', 'Desenho de workflows', 'Processos conectados'] },
  { title: 'Inteligência artificial', items: ['Saídas estruturadas', 'Classificação de dados', 'Workflows com IA', 'Agentes e integrações'] },
  { title: 'Backend & dados', items: ['PostgreSQL e Supabase', 'APIs REST', 'Validação de dados', 'Integrações server-side'] },
]

export const infrastructure = [
  { layer: 'WEB', host: 'jorgetavares.dev', provider: 'Next.js / Vercel', status: 'FRONTEND ATIVO', connected: true },
  { layer: 'AUTOMAÇÃO', host: 'n8n.jorgetavares.dev', provider: 'Workflows / APIs', status: 'CONEXÃO ATIVA', connected: true },
  { layer: 'DADOS', host: 'Supabase', provider: 'PostgreSQL', status: 'CONEXÃO ATIVA', connected: true },
]

export const courses = [
  { group: 'FORMAÇÃO ACADÊMICA', courses: [
    { title: 'Análise e Desenvolvimento de Sistemas', subtitle: 'Universidade Tiradentes — Unit (Conclusão: 2026.2)' }
  ]},
  { group: 'FIAP — Nano Courses 2026', courses: [
    { title: 'Marketing em Plataformas de Social Media', subtitle: '60h' },
    { title: 'Prompt Engineering', subtitle: '80h' },
    { title: 'Agentes Autônomos / Agentic AI', subtitle: '40h' },
    { title: 'Customer Experience Management (CX)', subtitle: '40h' },
    { title: 'Leadership Communication', subtitle: '40h' },
    { title: 'Chatbots', subtitle: '60h' },
    { title: 'Business Intelligence (BI)', subtitle: '40h' },
    { title: 'User Experience (UX)', subtitle: '60h' }
  ]},
  { group: 'FORMAÇÃO COMPLEMENTAR', courses: [
    { title: 'GitHub Foundations', subtitle: 'DataCamp, em colaboração com GitHub (9h)' },
    { title: 'Aprenda IA com Google Cloud', subtitle: 'Capacita+ / Guinness World Records' },
    { title: 'Serviços Administrativos', subtitle: 'SENAC (1200h)' },
    { title: 'Auxiliar Administrativo', subtitle: 'Brastec (40h)' }
  ]}
]
