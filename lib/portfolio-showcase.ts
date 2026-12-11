import type { Locale } from '@/lib/i18n'

export type PortfolioCategory = '3d' | 'landing' | 'systems'
export type PortfolioFilter = 'all' | PortfolioCategory

export interface PortfolioArchitecture {
  overview: string
  frontendDecisions: readonly string[]
  apiAndData: string
  performance: string
  visibilityNote: string
}

export interface PortfolioProject {
  id: string
  title: string
  subtitle: string
  primaryCategory: PortfolioCategory
  categories: readonly PortfolioCategory[]
  summary: string
  image: string
  imageAlt: string
  liveUrl: string
  domain: string
  repoUrl?: string
  badges: readonly string[]
  architecture: PortfolioArchitecture
}

export interface StackPillar {
  number: string
  title: string
  description: string
  tags: readonly string[]
}

export interface PortfolioCopy {
  meta: {
    title: string
    description: string
  }
  breadcrumb: string
  hero: {
    eyebrow: string
    title: string
    accent: string
    description: string
    ctaContact: string
    ctaCvAts: string
    ctaCvVisual: string
    stats: readonly { value: string; label: string }[]
  }
  filters: {
    label: string
    all: string
    '3d': string
    landing: string
    systems: string
  }
  card: {
    liveCta: string
    codeCta: string
    architectureCta: string
    openNewTab: string
    publicRepo: string
    privateCase: string
  }
  modal: {
    eyebrow: string
    overviewLabel: string
    frontendLabel: string
    apiLabel: string
    performanceLabel: string
    openLive: string
    openRepo: string
    close: string
  }
  stackSection: {
    kicker: string
    note: string
    title: string
    accent: string
    description: string
    pillars: readonly StackPillar[]
  }
  closing: {
    kicker: string
    title: string
    description: string
    primaryCta: string
    secondaryCta: string
  }
  projects: readonly PortfolioProject[]
}

const pt: PortfolioCopy = {
  meta: {
    title: 'Portfólio Frontend — 3D, Landing Pages & Web Apps',
    description:
      'Curadoria de 9 projetos em produção de Jorge Tavares: experiências WebGL/Three.js, landing pages de alta conversão e sistemas web em TypeScript, React e Next.js.',
  },
  breadcrumb: 'Voltar para o início',
  hero: {
    eyebrow: 'ENGENHARIA FRONTEND · UI INTERATIVA · PERFORMANCE',
    title: 'Interfaces rápidas,',
    accent: 'arquitetura limpa em produção.',
    description:
      'Curadoria dos meus 9 melhores projetos publicados — de experiências 3D em WebGL e animações fluidas a landing pages de alta conversão e sistemas web com TypeScript, consumo de APIs REST e responsividade mobile-first.',
    ctaContact: 'Entrar em contato',
    ctaCvAts: 'Baixar CV ATS',
    ctaCvVisual: 'CV Visual',
    stats: [
      { value: '09', label: 'Projetos em produção' },
      { value: '3D + UI', label: 'WebGL, Motion & Design Systems' },
      { value: '100%', label: 'Mobile-first & TypeScript' },
    ],
  },
  filters: {
    label: 'Filtrar projetos por categoria',
    all: 'Todos',
    '3d': '3D & Interativo',
    landing: 'Landing Pages',
    systems: 'Sistemas & Web Apps',
  },
  card: {
    liveCta: 'Ver Projeto Ao Vivo',
    codeCta: 'Código no GitHub',
    architectureCta: 'Arquitetura',
    openNewTab: 'abre em nova aba',
    publicRepo: 'Open Source',
    privateCase: 'Case Comercial',
  },
  modal: {
    eyebrow: 'RAIO-X DE ARQUITETURA FRONTEND',
    overviewLabel: 'Visão geral técnica',
    frontendLabel: 'Decisões de UI & Frontend',
    apiLabel: 'APIs REST, Dados & Estado',
    performanceLabel: 'Performance & Responsividade',
    openLive: 'Abrir projeto ao vivo',
    openRepo: 'Abrir repositório no GitHub',
    close: 'Fechar',
  },
  stackSection: {
    kicker: '02 / STACK & ARQUITETURA FRONTEND',
    note: 'Fundamentos sólidos + ecossistema moderno',
    title: 'Construído para escalar',
    accent: 'com clareza e velocidade.',
    description:
      'Base forte em TypeScript, fundamentos web e componentização modular — com facilidade de adaptação entre React/Next.js e ecossistemas enterprise como Angular.',
    pillars: [
      {
        number: '01',
        title: 'TypeScript & Contratos Tipados',
        description:
          'Tipagem estrita de ponta a ponta, validação de payloads com Zod e interfaces previsíveis entre UI, estado e APIs.',
        tags: ['TypeScript', 'Zod', 'Strict Mode', 'DTOs'],
      },
      {
        number: '02',
        title: 'HTML5 Semântico & CSS3 Moderno',
        description:
          'Layouts responsivos mobile-first com Grid, Flexbox, design tokens em CSS custom properties, Tailwind v4 e acessibilidade validada (WCAG / Axe-core).',
        tags: ['HTML5', 'CSS3', 'Tailwind v4', 'WCAG / A11y'],
      },
      {
        number: '03',
        title: 'Componentização & Ecossistemas',
        description:
          'Arquitetura limpa de componentes reutilizáveis em React e Next.js, com separação clara de responsabilidades e adaptação rápida para Angular.',
        tags: ['React 19', 'Next.js', 'Design Systems', 'Angular-ready'],
      },
      {
        number: '04',
        title: 'Consumo de APIs REST & Tempo Real',
        description:
          'Integração resiliente com APIs REST (TanStack Query, fetch tipado, estados de erro/retry), webhooks, WebSockets (Socket.IO) e WebRTC P2P.',
        tags: ['REST APIs', 'TanStack Query', 'Socket.IO', 'WebRTC'],
      },
      {
        number: '05',
        title: 'Git, GitHub & Qualidade',
        description:
          'Versionamento organizado, testes automatizados com Vitest e Playwright, previews contínuos e deploys determinísticos em Vercel e Cloudflare.',
        tags: ['Git & GitHub', 'Playwright', 'Vitest', 'CI/CD'],
      },
      {
        number: '06',
        title: 'Performance & Core Web Vitals',
        description:
          'Otimização real de LCP, CLS e INP: assets WebP, carregamento progressivo, zero-overhead em LPs puras e adaptabilidade de GPU em WebGL.',
        tags: ['Core Web Vitals', 'WebGL2', 'Code Splitting', 'SEO / JSON-LD'],
      },
    ],
  },
  closing: {
    kicker: '03 / PRÓXIMO PASSO',
    title: 'Vamos conversar sobre uma vaga ou projeto?',
    description:
      'Disponível para atuar como Desenvolvedor Frontend em times de produto focados em TypeScript, APIs REST e interfaces de alto nível.',
    primaryCta: 'Falar por e-mail',
    secondaryCta: 'Ver Labs interativos',
  },
  projects: [
    {
      id: 'l3vel-up-3d',
      title: 'L3VEL UP · Suíte 3D & WebGL',
      subtitle: '12 rotas interativas · Three.js & GLSL',
      primaryCategory: '3d',
      categories: ['3d'],
      summary:
        'Vitrine 3D com modelos .glb reais, shaders GLSL e 4× MSAA em Next.js 15 e TypeScript, com adaptação automática de GPU e FPS Watchdog para mobile.',
      image: '/l3vel-up-3d-desktop.webp',
      imageAlt: 'Vitrine Web 3D da L3VEL UP com monólito cromado em Three.js e interface Liquid Glass',
      liveUrl: 'https://l3vel-up.vercel.app/',
      domain: 'l3vel-up.vercel.app',
      badges: ['Next.js 15', 'TypeScript', 'Three.js', 'WebGL2 / GLSL', 'Tailwind v4'],
      architecture: {
        overview:
          'Suíte interativa com 12 rotas independentes (9 experiências WebGL/3D como showroom automotivo /apex com Ferrari/Porsche/BMW .glb, superbike /cloud-pass, 26k partículas em /saltmere + 3 LPs comerciais).',
        frontendDecisions: [
          'Detecção automática de tier de GPU (gpuTier.ts) + FPS Watchdog em tempo real que reduz DPR e sombras dinamicamente em dispositivos móveis.',
          'Anti-aliasing por hardware WebGL2 MSAA (samples: 4) em render targets HDR com ACES Filmic tone mapping.',
          'Navegação fluida com Lenis Smooth Scroll, lazy loading de modelos Draco/GLTF e UI responsiva sobre canvas 100dvh.',
        ],
        apiAndData:
          'Carregamento assíncrono otimizado de assets binários .glb com DRACOLoader, estado de configuração de cena em tempo real (pintura clearcoat, faróis, modos de câmera) e formulários interativos.',
        performance:
          'Escalonamento automático entre desktop high-tier (DPR 2, 4× MSAA, Reflector) e mobile/low-tier (DPR 1.25, desativação de passes pesados) para manter 60fps estáveis.',
        visibilityNote:
          'Repositório privado comercial da L3VEL UP. Todas as 12 rotas estão acessíveis ao vivo para inspeção no navegador.',
      },
    },
    {
      id: 'grana',
      title: 'Grana · Finanças Pessoais',
      subtitle: 'Fintech · Mascote SVG 60fps & Open Finance',
      primaryCategory: '3d',
      categories: ['3d', 'systems'],
      summary:
        'App financeiro em React 19 e TypeScript com mascote SVG animado (eye-tracking a 60fps), consumo de APIs REST de Open Finance, Supabase e biometria WebAuthn.',
      image: '/grana-desktop.webp',
      imageAlt: 'Dashboard do Grana Finanças Pessoais com cartões, saldo previsto e assistente com mascote animado',
      liveUrl: 'https://grana.jorgetavares.dev/',
      domain: 'grana.jorgetavares.dev',
      badges: ['React 19', 'TypeScript', 'GSAP / Motion', 'Open Finance', 'Supabase'],
      architecture: {
        overview:
          'Aplicação web de controle financeiro pessoal em BRL que une micro-interações autorais (mascote SVG reativo com eye-tracking e estados de humor) a uma camada completa de dados e segurança fintech.',
        frontendDecisions: [
          'Mascote vetorial SVG animado a 60fps com GSAP e Framer Motion, reagindo ao cursor e aos eventos financeiros do usuário.',
          'Quick Entry em linguagem natural e simulador de impacto de compras parceladas com feedback visual imediato.',
          'Bloqueio nativo por PIN numérico e biometria de plataforma (Face ID / Touch ID) via WebAuthn W3C.',
        ],
        apiAndData:
          'Consumo de APIs REST via Supabase (23 migrações PostgreSQL), sincronização bancária Open Finance (Pluggy Connect SDK), Web Push (VAPID) e modo demonstração 100% funcional em memória.',
        performance:
          'Build enxuto em Vite + Cloudflare, fontes variáveis otimizadas e interface mobile-first desenhada para uso diário com uma mão.',
        visibilityNote:
          'Repositório privado de produto próprio. Demo interativa completa disponível ao vivo sem necessidade de cadastro.',
      },
    },
    {
      id: 'party-games-hub',
      title: 'Party Games Hub',
      subtitle: '7 jogos multiplayer WebRTC P2P',
      primaryCategory: '3d',
      categories: ['3d'],
      summary:
        'Fliperama multiplayer com 7 jogos em tempo real no navegador usando WebRTC P2P, estado autoritativo no host, lógica determinística e UI responsiva.',
      image: '/party-games-hub-desktop.webp',
      imageAlt: 'Interface do Party Games Hub exibindo catálogo de jogos multiplayer no navegador',
      liveUrl: 'https://party-games-hub-jorge.pages.dev/',
      domain: 'party-games-hub-jorge.pages.dev',
      repoUrl: 'https://github.com/thisisjorge/party-games-hub',
      badges: ['JavaScript ES6+', 'WebRTC P2P', 'PeerJS', 'Cloudflare Pages', 'Playwright'],
      architecture: {
        overview:
          'Hub de 7 jogos multiplayer em tempo real (WordBomb, Termo Battle, Riftle, Jungle Gap e mais) rodando 100% no cliente sem backend dedicado de jogo.',
        frontendDecisions: [
          'Arquitetura host-authoritative: o navegador do host valida jogadas e sincroniza o estado determinístico para todos os pares conectados.',
          'UI responsiva de baixa latência adaptada para sessões rápidas tanto em desktop quanto em smartphones.',
          'Cobertura de fluxos críticos de sala e partidas com Playwright.',
        ],
        apiAndData:
          'Sinalização e troca de mensagens em tempo real via DataChannels WebRTC (PeerJS), reconexão resiliente e contratos de eventos tipados entre host e jogadores.',
        performance:
          'Servido na borda via Cloudflare Pages com carregamento instantâneo e zero custo de servidor para salas simultâneas.',
        visibilityNote:
          'Projeto Open Source — código completo disponível para inspeção direta no GitHub.',
      },
    },
    {
      id: 'l3velup-dev',
      title: 'L3VEL UP · Institucional & Produto',
      subtitle: 'Vitrine B2B · Next.js & Acessibilidade',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Site comercial flagship em Next.js, TypeScript e Tailwind v4 com animações Framer Motion, validação tipada com Zod e auditoria automatizada WCAG/Axe-core.',
      image: '/l3vel-up-published.webp',
      imageAlt: 'Página inicial da L3VEL UP apresentando tecnologia, IA e operações conectadas',
      liveUrl: 'https://l3velup.dev/',
      domain: 'l3velup.dev',
      badges: ['Next.js', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'Playwright / A11y'],
      architecture: {
        overview:
          'Site institucional e vitrine comercial da L3VEL UP focado em posicionamento técnico, conversão B2B e apresentação interativa do ecossistema de produtos.',
        frontendDecisions: [
          'Sistema visual editorial com micro-interações calibradas em Framer Motion respeitando prefers-reduced-motion.',
          'Formulários e contratos de contato validados com Zod para zero submissões inválidas.',
          'Testes automatizados de regressão visual e acessibilidade (Playwright + @axe-core/playwright).',
        ],
        apiAndData:
          'Roteamento híbrido App Router com geração estática para páginas de conversão e endpoints REST tipados para captação de leads.',
        performance:
          'Imagens otimizadas, fontes locais sem layout shift e métricas sólidas de Core Web Vitals em conexões móveis.',
        visibilityNote:
          'Repositório privado comercial da agência L3VEL UP. Site em produção aberto para inspeção.',
      },
    },
    {
      id: 'jwfit',
      title: 'JW FIT · Consultoria Online',
      subtitle: 'Landing Page + Gerador de Anamnese PDF',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Vitrine de alta conversão em Next.js 15, TypeScript, Tailwind v4 e Framer Motion, com geração de anamnese em PDF no client-side (jsPDF) e SEO com JSON-LD.',
      image: '/jwfit-desktop.webp',
      imageAlt: 'Landing page comercial da JW FIT Consultoria Online com tipografia de impacto e planos de treino',
      liveUrl: 'https://jwfit.vercel.app/',
      domain: 'jwfit.vercel.app',
      badges: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'jsPDF', 'JSON-LD'],
      architecture: {
        overview:
          'Landing page comercial para consultoria esportiva que combina narrativa visual de alta conversão com ferramenta prática de anamnese exportável em PDF direto no navegador.',
        frontendDecisions: [
          'Geração de documento de anamnese em PDF 100% client-side com jsPDF, eliminando dependência de servidor para entrega imediata ao personal.',
          'Animações de entrada e transições de planos em Framer Motion com hierarquia tipográfica mobile-first.',
          'SEO técnico completo com OpenGraph dinâmico e dados estruturados JSON-LD (Schema.org).',
        ],
        apiAndData:
          'Fluxo de qualificação estruturado no frontend com validação de campos, cálculo de perfil e encaminhamento formatado para atendimento.',
        performance:
          'Renderização estática via Next.js 15 App Router, zero bloqueio de renderização e carregamento rápido em 4G.',
        visibilityNote:
          'Repositório privado de cliente. Aplicação publicada em produção na Vercel.',
      },
    },
    {
      id: 'clinica-lapidar',
      title: 'Clínica Lapidar Estética',
      subtitle: 'Site Comercial em Produção (.com.br)',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Aplicação comercial em React, TypeScript e Vite com biblioteca de componentes acessíveis Radix UI, TanStack Query, React Hook Form + Zod e testes em Vitest.',
      image: '/clinic-published.jpg',
      imageAlt: 'Site em produção da Clínica Lapidar Estética em Aracaju apresentando procedimentos faciais e corporais',
      liveUrl: 'https://clinicalapidarestetica.com.br/',
      domain: 'clinicalapidarestetica.com.br',
      badges: ['React', 'TypeScript', 'Vite', 'Radix UI', 'TanStack Query', 'Zod'],
      architecture: {
        overview:
          'Presença digital oficial em produção para clínica estética em Aracaju, estruturada como SPA modular com catálogo de procedimentos e jornada focada em agendamento.',
        frontendDecisions: [
          'Design system consistente construído sobre primitivos acessíveis Radix UI + Tailwind CSS + CVA.',
          'Formulários multi-etapa gerenciados com React Hook Form + validação de schema em Zod.',
          'Testes unitários de componentes e regras de interface com Vitest.',
        ],
        apiAndData:
          'Gerenciamento de requisições assíncronas e cache de estado com TanStack Query, com tratamento limpo de estados de carregamento e erro.',
        performance:
          'Bundle otimizado com Vite + SWC, imagens responsivas e navegação instantânea entre procedimentos no mobile.',
        visibilityNote:
          'Repositório privado de cliente em operação comercial no domínio clinicalapidarestetica.com.br.',
      },
    },
    {
      id: 'dr-eryck-guimaraes',
      title: 'Dr. Eryck Guimarães · Harmonização',
      subtitle: 'HTML5, CSS3 & Vanilla JS · Zero Overhead',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Landing page médica editorial construída em HTML5 semântico, CSS3 moderno e JavaScript puro — zero overhead de framework para carregamento instantâneo e SEO.',
      image: '/dr-eryck-desktop.webp',
      imageAlt: 'Landing page do Dr. Eryck Guimarães com estética editorial de harmonização facial e reologia',
      liveUrl: 'https://dr-eryck-guimaraes.vercel.app/',
      domain: 'dr-eryck-guimaraes.vercel.app',
      badges: ['HTML5 Semântico', 'CSS3 Moderno', 'Vanilla JS', 'Core Web Vitals', 'SEO'],
      architecture: {
        overview:
          'Landing page oficial de autoridade clínica e Workshop de Reologia desenhada sem abstrações desnecessárias, provando domínio sólido dos fundamentos nativos da web.',
        frontendDecisions: [
          'Arquitetura 100% nativa (HTML5 + CSS3 + Vanilla JS) com zero runtime de framework e payload mínimo.',
          'Tipografia editorial, paleta de luxo discreto e ritmo de leitura calibrado para conversão em tráfego pago mobile.',
          'Webmanifest, sitemap, robots.txt e metadados OpenGraph configurados manualmente.',
        ],
        apiAndData:
          'Interações nativas leves (IntersectionObserver, navegação suave e links dinâmicos de agendamento) sem dependências externas pesadas.',
        performance:
          'First Contentful Paint e LCP ultrarrápidos mesmo em redes móveis lentas, com estabilidade visual (CLS ~ 0).',
        visibilityNote:
          'Repositório privado de cliente. Página publicada ao vivo para inspeção de código-fonte e Lighthouse.',
      },
    },
    {
      id: 'prisma-os',
      title: 'PRISMA OS',
      subtitle: 'Plataforma Full-Stack · Clínicas & IA',
      primaryCategory: 'systems',
      categories: ['systems'],
      summary:
        'Sistema operacional para clínicas em monorepo Next.js + NestJS + TypeScript, integrando APIs REST, tempo real via Socket.IO, filas BullMQ e atendimento com IA.',
      image: '/prisma-os-desktop.webp',
      imageAlt: 'Painel operacional do PRISMA OS exibindo inbox omnichannel, agenda e indicadores de clínica',
      liveUrl: 'https://l3velup.dev/projetos/prisma-os',
      domain: 'l3velup.dev/projetos/prisma-os',
      badges: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Socket.IO', 'Vercel AI SDK'],
      architecture: {
        overview:
          'Plataforma SaaS multi-módulo que centraliza inbox omnichannel com apoio de IA, agenda, CRM de pacientes, retornos automáticos e baixa de estoque por procedimento.',
        frontendDecisions: [
          'Interface operacional densa e responsiva (desktop + mobile) com foco em velocidade de triagem para recepcionistas e gestores.',
          'Atualizações em tempo real na caixa de entrada e agenda sem refresh manual via eventos Socket.IO.',
          'Testes E2E e acessibilidade integrados com Playwright e Axe-core.',
        ],
        apiAndData:
          'Backend NestJS expondo APIs REST tipadas e WebSockets, autenticação Better Auth, PostgreSQL e workers assíncronos em BullMQ/Redis + Vercel AI SDK.',
        performance:
          'Separação clara de camadas entre frontend, API e filas em background, mantendo a interface responsiva mesmo sob alto volume de mensagens.',
        visibilityNote:
          'Produto proprietário privado da L3VEL UP. Case detalhado e telas interativas disponíveis no link ao vivo.',
      },
    },
    {
      id: 'hidratese',
      title: 'Hidrate SE',
      subtitle: 'Civic Tech · PWA Full-Stack & Mapa',
      primaryCategory: 'systems',
      categories: ['systems'],
      summary:
        'PWA de utilidade pública em Next.js 16 e TypeScript que consome APIs REST de clima/UV em tempo real, com mapa colaborativo Leaflet, Drizzle ORM e Neon PostgreSQL.',
      image: '/hidratese-desktop.webp',
      imageAlt: 'Painel ao vivo do Hidrate SE mostrando sensação térmica em Aracaju, índice UV e radar de falta de água',
      liveUrl: 'https://hidratese.vercel.app/',
      domain: 'hidratese.vercel.app',
      badges: ['Next.js 16', 'TypeScript', 'REST APIs', 'Leaflet', 'Drizzle ORM', 'PWA'],
      architecture: {
        overview:
          'Central digital para Aracaju/SE em ondas de calor extremo e interrupções de abastecimento, combinando telemetria meteorológica ao vivo e colaboração comunitária por bairro.',
        frontendDecisions: [
          'Mapa interativo construído com React Leaflet e marcadores geolocalizados de pontos gratuitos de água.',
          'Experiência PWA mobile-first com tracker de hidratação, alertas visuais claros e widgets embeddables.',
          'Painel administrativo dedicado para moderação de relatos comunitários.',
        ],
        apiAndData:
          'Consumo de APIs REST externas de sensação térmica e índice UV + endpoints internos validados com Zod persistidos em Neon Serverless PostgreSQL via Drizzle ORM.',
        performance:
          'Server Components no Next.js 16 para entrega inicial rápida e carregamento sob demanda do módulo de mapa client-side.',
        visibilityNote:
          'Repositório privado em operação pública contínua em hidratese.vercel.app.',
      },
    },
  ],
}

const en: PortfolioCopy = {
  meta: {
    title: 'Frontend Portfolio — 3D, Landing Pages & Web Apps',
    description:
      'Curated showcase of 9 production projects by Jorge Tavares: WebGL/Three.js experiences, high-conversion landing pages, and TypeScript/React/Next.js web applications.',
  },
  breadcrumb: 'Back to home',
  hero: {
    eyebrow: 'FRONTEND ENGINEERING · INTERACTIVE UI · PERFORMANCE',
    title: 'Fast interfaces,',
    accent: 'clean architecture in production.',
    description:
      'A curated showcase of my 9 strongest live projects — spanning 3D WebGL experiences and fluid motion, high-conversion landing pages, and production web apps built with TypeScript, REST APIs, and mobile-first UI.',
    ctaContact: 'Get in touch',
    ctaCvAts: 'Download ATS CV',
    ctaCvVisual: 'Visual CV',
    stats: [
      { value: '09', label: 'Live production projects' },
      { value: '3D + UI', label: 'WebGL, Motion & Design Systems' },
      { value: '100%', label: 'Mobile-first & TypeScript' },
    ],
  },
  filters: {
    label: 'Filter projects by category',
    all: 'All',
    '3d': '3D & Interactive',
    landing: 'Landing Pages',
    systems: 'Systems & Web Apps',
  },
  card: {
    liveCta: 'View Live Project',
    codeCta: 'GitHub Code',
    architectureCta: 'Architecture',
    openNewTab: 'opens in a new tab',
    publicRepo: 'Open Source',
    privateCase: 'Client / Product',
  },
  modal: {
    eyebrow: 'FRONTEND ARCHITECTURE BREAKDOWN',
    overviewLabel: 'Technical overview',
    frontendLabel: 'UI & Frontend decisions',
    apiLabel: 'REST APIs, Data & State',
    performanceLabel: 'Performance & Responsiveness',
    openLive: 'Open live project',
    openRepo: 'Open GitHub repository',
    close: 'Close',
  },
  stackSection: {
    kicker: '02 / FRONTEND STACK & ARCHITECTURE',
    note: 'Strong web fundamentals + modern ecosystem',
    title: 'Engineered to scale',
    accent: 'with clarity and speed.',
    description:
      'Solid foundations in TypeScript, semantic web standards, and modular component architecture — built primarily in React/Next.js and readily adaptable to enterprise frameworks like Angular.',
    pillars: [
      {
        number: '01',
        title: 'TypeScript & Typed Contracts',
        description:
          'Strict end-to-end typing, runtime payload validation with Zod, and predictable contracts between UI, state, and backend APIs.',
        tags: ['TypeScript', 'Zod', 'Strict Mode', 'DTOs'],
      },
      {
        number: '02',
        title: 'Semantic HTML5 & Modern CSS3',
        description:
          'Mobile-first responsive layouts with CSS Grid, Flexbox, custom properties, Tailwind v4, and automated accessibility checks (WCAG / Axe-core).',
        tags: ['HTML5', 'CSS3', 'Tailwind v4', 'WCAG / A11y'],
      },
      {
        number: '03',
        title: 'Component Architecture & Frameworks',
        description:
          'Reusable, maintainable UI components in React and Next.js with clean separation of concerns and smooth adaptability to Angular teams.',
        tags: ['React 19', 'Next.js', 'Design Systems', 'Angular-ready'],
      },
      {
        number: '04',
        title: 'REST APIs & Real-Time Data',
        description:
          'Resilient REST integration (TanStack Query, typed fetch, loading/error boundaries), webhooks, Socket.IO real-time events, and WebRTC P2P.',
        tags: ['REST APIs', 'TanStack Query', 'Socket.IO', 'WebRTC'],
      },
      {
        number: '05',
        title: 'Git, GitHub & Quality Assurance',
        description:
          'Clean branching and PR workflows, automated testing with Vitest and Playwright, preview deployments, and CI/CD on Vercel and Cloudflare.',
        tags: ['Git & GitHub', 'Playwright', 'Vitest', 'CI/CD'],
      },
      {
        number: '06',
        title: 'Performance & Core Web Vitals',
        description:
          'Measured LCP, CLS, and INP optimization: WebP assets, code splitting, zero-overhead static pages, and adaptive GPU tiers for WebGL.',
        tags: ['Core Web Vitals', 'WebGL2', 'Code Splitting', 'SEO / JSON-LD'],
      },
    ],
  },
  closing: {
    kicker: '03 / NEXT STEP',
    title: 'Looking for a Frontend Engineer?',
    description:
      'Open to frontend roles building TypeScript web apps, REST API integrations, design systems, and high-craft user interfaces.',
    primaryCta: 'Email me',
    secondaryCta: 'Explore interactive Labs',
  },
  projects: [
    {
      id: 'l3vel-up-3d',
      title: 'L3VEL UP · 3D & WebGL Suite',
      subtitle: '12 interactive routes · Three.js & GLSL',
      primaryCategory: '3d',
      categories: ['3d'],
      summary:
        'Flagship 3D showcase with real .glb models, custom GLSL shaders, and 4× MSAA in Next.js 15 & TypeScript, featuring adaptive GPU tiering and a mobile FPS Watchdog.',
      image: '/l3vel-up-3d-desktop.webp',
      imageAlt: 'L3VEL UP 3D WebGL showcase featuring an extruded chrome monolith and Liquid Glass UI',
      liveUrl: 'https://l3vel-up.vercel.app/',
      domain: 'l3vel-up.vercel.app',
      badges: ['Next.js 15', 'TypeScript', 'Three.js', 'WebGL2 / GLSL', 'Tailwind v4'],
      architecture: {
        overview:
          'Interactive 12-route suite combining 9 WebGL/3D demos (real .glb supercars in /apex, Ninja H2R wind tunnel in /cloud-pass, 26k GPU particles in /saltmere) and 3 commercial landing pages.',
        frontendDecisions: [
          'Automatic GPU tier detection (gpuTier.ts) + real-time FPS Watchdog dynamically scaling DPR and shadow resolution on mobile devices.',
          'Hardware WebGL2 MSAA (samples: 4) on offscreen HDR render targets with ACES Filmic tone mapping.',
          'Smooth scroll orchestration with Lenis, Draco/GLTF lazy loading, and responsive UI layered over 100dvh WebGL canvases.',
        ],
        apiAndData:
          'Asynchronous binary .glb loading via DRACOLoader, real-time scene state controls (clearcoat paint, headlight beams, camera modes), and interactive forms.',
        performance:
          'Automatic scaling between high-tier desktops (DPR 2, 4× MSAA, Reflector) and mobile/low-tier GPUs (DPR 1.25, lightweight passes) to maintain smooth frame rates.',
        visibilityNote:
          'Private commercial repository for L3VEL UP. All 12 interactive routes are live for inspection.',
      },
    },
    {
      id: 'grana',
      title: 'Grana · Personal Finance',
      subtitle: 'Fintech · 60fps SVG Mascot & Open Finance',
      primaryCategory: '3d',
      categories: ['3d', 'systems'],
      summary:
        'React 19 & TypeScript fintech app featuring a 60fps animated SVG mascot with eye-tracking, Pluggy Open Finance REST APIs, Supabase persistence, and WebAuthn biometrics.',
      image: '/grana-desktop.webp',
      imageAlt: 'Grana Personal Finance dashboard showing credit cards, projected balance, and animated mascot assistant',
      liveUrl: 'https://grana.jorgetavares.dev/',
      domain: 'grana.jorgetavares.dev',
      badges: ['React 19', 'TypeScript', 'GSAP / Motion', 'Open Finance', 'Supabase'],
      architecture: {
        overview:
          'Personal finance web application pairing bespoke UI craft (60fps reactive SVG mascot with eye-tracking and mood states) with real fintech data flows and biometric security.',
        frontendDecisions: [
          'Vector SVG mascot animated at 60fps with GSAP and Framer Motion, reacting to cursor movement and financial events.',
          'Natural-language Quick Entry and installment impact simulator with instant visual feedback.',
          'Platform biometric lock (Face ID / Touch ID / PIN) implemented via W3C WebAuthn.',
        ],
        apiAndData:
          'REST API integration via Supabase (23 PostgreSQL migrations), Open Finance bank sync (Pluggy Connect SDK), Web Push (VAPID), and a full in-memory demo mode.',
        performance:
          'Lean Vite + Cloudflare build, variable fonts, and mobile-first layout engineered for daily one-handed use.',
        visibilityNote:
          'Private product repository. Full interactive demo is live with no sign-up required.',
      },
    },
    {
      id: 'party-games-hub',
      title: 'Party Games Hub',
      subtitle: '7 WebRTC P2P multiplayer games',
      primaryCategory: '3d',
      categories: ['3d'],
      summary:
        'Browser multiplayer arcade with 7 real-time games powered by WebRTC P2P networking, host-authoritative deterministic state, and responsive mobile/desktop UI.',
      image: '/party-games-hub-desktop.webp',
      imageAlt: 'Party Games Hub interface displaying browser multiplayer games catalog',
      liveUrl: 'https://party-games-hub-jorge.pages.dev/',
      domain: 'party-games-hub-jorge.pages.dev',
      repoUrl: 'https://github.com/thisisjorge/party-games-hub',
      badges: ['JavaScript ES6+', 'WebRTC P2P', 'PeerJS', 'Cloudflare Pages', 'Playwright'],
      architecture: {
        overview:
          'Collection of 7 real-time browser party games (WordBomb, Termo Battle, Riftle, Jungle Gap, and more) running 100% client-side with zero dedicated game backend.',
        frontendDecisions: [
          'Host-authoritative architecture: the host browser validates moves and broadcasts deterministic state updates to all connected peers.',
          'Low-latency responsive UI tailored for quick group sessions across desktop and mobile screens.',
          'Critical lobby and match flows verified with Playwright.',
        ],
        apiAndData:
          'Real-time signaling and state replication over WebRTC DataChannels (PeerJS) with resilient reconnection and typed event payloads.',
        performance:
          'Edge-hosted on Cloudflare Pages with instant cold starts and zero server infrastructure cost per room.',
        visibilityNote:
          'Open Source project — full source code is available directly on GitHub.',
      },
    },
    {
      id: 'l3velup-dev',
      title: 'L3VEL UP · Brand & Product Showcase',
      subtitle: 'B2B Flagship · Next.js & Accessibility',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Flagship B2B website built with Next.js, TypeScript, and Tailwind v4 featuring Framer Motion choreography, Zod validation, and automated WCAG/Axe-core accessibility tests.',
      image: '/l3vel-up-published.webp',
      imageAlt: 'L3VEL UP homepage showcasing technology, AI, and connected operations',
      liveUrl: 'https://l3velup.dev/',
      domain: 'l3velup.dev',
      badges: ['Next.js', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'Playwright / A11y'],
      architecture: {
        overview:
          'Commercial agency and product showcase designed for technical credibility, B2B conversion, and interactive product case studies.',
        frontendDecisions: [
          'Editorial visual system with restrained Framer Motion choreography respecting prefers-reduced-motion.',
          'Lead capture forms validated with Zod schemas for strict runtime safety.',
          'Automated E2E and WCAG accessibility audits using Playwright + @axe-core/playwright.',
        ],
        apiAndData:
          'Next.js App Router static generation for marketing pages paired with typed REST endpoints for lead submission.',
        performance:
          'Optimized images, zero-shift font loading, and strong Core Web Vitals on mobile connections.',
        visibilityNote:
          'Private agency repository for L3VEL UP. Live production site is open for inspection.',
      },
    },
    {
      id: 'jwfit',
      title: 'JW FIT · Online Coaching',
      subtitle: 'Landing Page + Client-Side PDF Anamnesis',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'High-conversion showcase in Next.js 15, TypeScript, Tailwind v4, and Framer Motion with client-side PDF anamnesis generation (jsPDF) and structured JSON-LD SEO.',
      image: '/jwfit-desktop.webp',
      imageAlt: 'JW FIT commercial landing page featuring bold typography and coaching plans',
      liveUrl: 'https://jwfit.vercel.app/',
      domain: 'jwfit.vercel.app',
      badges: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'jsPDF', 'JSON-LD'],
      architecture: {
        overview:
          'Commercial fitness coaching landing page pairing high-conversion storytelling with a practical client-side PDF assessment generator.',
        frontendDecisions: [
          '100% client-side PDF anamnesis generation using jsPDF, removing server overhead while delivering structured athlete profiles immediately.',
          'Framer Motion reveal choreography and mobile-first typographic hierarchy tailored for paid social traffic.',
          'Technical SEO with dynamic OpenGraph imagery and Schema.org JSON-LD markup.',
        ],
        apiAndData:
          'Structured qualification flow on the client with field validation, profile formatting, and direct handoff to onboarding.',
        performance:
          'Static App Router rendering on Vercel with fast mobile load times and zero render-blocking scripts.',
        visibilityNote:
          'Private client repository. Live production site available on Vercel.',
      },
    },
    {
      id: 'clinica-lapidar',
      title: 'Clínica Lapidar Estética',
      subtitle: 'Production Commercial Site (.com.br)',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Production commercial web app in React, TypeScript, and Vite featuring accessible Radix UI components, TanStack Query, React Hook Form + Zod, and Vitest unit tests.',
      image: '/clinic-published.jpg',
      imageAlt: 'Clínica Lapidar Estética live website showcasing facial and body treatments',
      liveUrl: 'https://clinicalapidarestetica.com.br/',
      domain: 'clinicalapidarestetica.com.br',
      badges: ['React', 'TypeScript', 'Vite', 'Radix UI', 'TanStack Query', 'Zod'],
      architecture: {
        overview:
          'Official production website for an aesthetics clinic on a custom .com.br domain, engineered as a modular SPA with treatment catalog and booking conversion flow.',
        frontendDecisions: [
          'Accessible component library built on Radix UI primitives, Tailwind CSS, and class-variance-authority.',
          'Multi-step forms powered by React Hook Form with declarative Zod validation.',
          'Automated UI and logic unit tests with Vitest.',
        ],
        apiAndData:
          'Asynchronous state management and caching via TanStack Query with clean loading and error states.',
        performance:
          'Fast Vite + SWC production bundle, responsive media, and instant client-side navigation on mobile.',
        visibilityNote:
          'Private client repository currently running in commercial production.',
      },
    },
    {
      id: 'dr-eryck-guimaraes',
      title: 'Dr. Eryck Guimarães · Aesthetics',
      subtitle: 'HTML5, CSS3 & Vanilla JS · Zero Overhead',
      primaryCategory: 'landing',
      categories: ['landing'],
      summary:
        'Editorial medical landing page crafted in pure semantic HTML5, modern CSS3, and Vanilla JS — zero framework overhead for near-instant load times and SEO.',
      image: '/dr-eryck-desktop.webp',
      imageAlt: 'Dr. Eryck Guimarães editorial landing page for facial harmonization and rheology workshop',
      liveUrl: 'https://dr-eryck-guimaraes.vercel.app/',
      domain: 'dr-eryck-guimaraes.vercel.app',
      badges: ['Semantic HTML5', 'Modern CSS3', 'Vanilla JS', 'Core Web Vitals', 'SEO'],
      architecture: {
        overview:
          'Authority landing page for facial harmonization and clinical rheology workshops built directly on native web standards without unnecessary runtime bloat.',
        frontendDecisions: [
          '100% native stack (HTML5 + CSS3 + Vanilla JS) demonstrating mastery of core web fundamentals.',
          'Editorial typography, luxury visual restraint, and mobile-first conversion rhythm for paid acquisition.',
          'Hand-crafted sitemap, robots.txt, webmanifest, and OpenGraph metadata.',
        ],
        apiAndData:
          'Lightweight native browser APIs (IntersectionObserver, smooth navigation, dynamic booking links) with minimal bundle footprint.',
        performance:
          'Near-instant FCP/LCP even on constrained mobile networks with near-zero cumulative layout shift.',
        visibilityNote:
          'Private client repository. Live page open for direct source and Lighthouse inspection.',
      },
    },
    {
      id: 'prisma-os',
      title: 'PRISMA OS',
      subtitle: 'Full-Stack Platform · Clinics & AI',
      primaryCategory: 'systems',
      categories: ['systems'],
      summary:
        'Clinic operations platform in a Next.js + NestJS + TypeScript monorepo combining typed REST APIs, Socket.IO real-time updates, BullMQ queues, and Vercel AI SDK.',
      image: '/prisma-os-desktop.webp',
      imageAlt: 'PRISMA OS desktop operations view showing omnichannel inbox, schedule, and alerts',
      liveUrl: 'https://l3velup.dev/projetos/prisma-os',
      domain: 'l3velup.dev/projetos/prisma-os',
      badges: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Socket.IO', 'Vercel AI SDK'],
      architecture: {
        overview:
          'Multi-module SaaS unifying AI-assisted omnichannel inbox, scheduling, patient CRM, automated follow-ups, and procedure-based inventory deduction.',
        frontendDecisions: [
          'Information-dense responsive operational UI (desktop + mobile) optimized for rapid front-desk triage.',
          'Real-time inbox and schedule updates via Socket.IO without full page reloads.',
          'End-to-end and accessibility verification with Playwright and Axe-core.',
        ],
        apiAndData:
          'NestJS backend exposing typed REST APIs and WebSockets, Better Auth sessions, PostgreSQL storage, and BullMQ/Redis background workers + Vercel AI SDK.',
        performance:
          'Decoupled frontend, API, and background worker tiers keep the UI responsive under concurrent message load.',
        visibilityNote:
          'Private proprietary product by L3VEL UP. Detailed case study and screens available via the live link.',
      },
    },
    {
      id: 'hidratese',
      title: 'Hidrate SE',
      subtitle: 'Civic Tech · Full-Stack PWA & Map',
      primaryCategory: 'systems',
      categories: ['systems'],
      summary:
        'Public-utility PWA in Next.js 16 & TypeScript consuming live weather/UV REST APIs, paired with an interactive Leaflet map, Drizzle ORM, and Neon PostgreSQL.',
      image: '/hidratese-desktop.webp',
      imageAlt: 'Hidrate SE live dashboard displaying feels-like temperature, UV index, and water outage radar',
      liveUrl: 'https://hidratese.vercel.app/',
      domain: 'hidratese.vercel.app',
      badges: ['Next.js 16', 'TypeScript', 'REST APIs', 'Leaflet', 'Drizzle ORM', 'PWA'],
      architecture: {
        overview:
          'Civic hub for Aracaju/SE tracking extreme heatwaves and water outages by combining live meteorological APIs with neighborhood crowdsourcing.',
        frontendDecisions: [
          'Interactive map powered by React Leaflet with geolocated free drinking-water stations.',
          'Mobile-first PWA experience with hydration tracker, clear alert hierarchy, and embeddable widgets.',
          'Dedicated admin moderation view for verifying community reports.',
        ],
        apiAndData:
          'External weather/UV REST API consumption plus Zod-validated internal endpoints backed by Neon Serverless PostgreSQL and Drizzle ORM.',
        performance:
          'Next.js 16 Server Components for fast initial paint paired with client-side dynamic loading for map bundles.',
        visibilityNote:
          'Private repository running live as a public civic utility at hidratese.vercel.app.',
      },
    },
  ],
}

export function getPortfolioCopy(locale: Locale): PortfolioCopy {
  return locale === 'pt' ? pt : en
}
