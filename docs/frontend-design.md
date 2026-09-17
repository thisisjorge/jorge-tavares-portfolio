# Frontend editorial do portfólio

Checkpoint: `83524c5`. Branch: `codex/portfolio-editorial-frontend`.

Leitura: portfólio pessoal de engenharia para recrutadores e clientes, com linguagem editorial técnica. ENERGY 2 / RHYTHM 3 / MOTION 1.

## Auditoria e decisões

- Home publicada: navegação e descrições de projetos em 12px, texto do hero em 14px, anotações em 6–8px. Aumentar a escala para leitura confortável.
- A Clínica Lapidar aparecia depois de duas demonstrações. Priorizar o website publicado, com captura real e escopo documentado.
- Hero e Sobre repetiam título e texto. Apresentar Jorge no hero e reservar Sobre para foco de atuação e currículos.
- Os três Labs já possuem formulários e resultados. Manter componentes, contratos e callbacks; melhorar a camada de apresentação.
- Formação complementar fica em details/summary, preservando todos os cursos sem competir com os projetos.
- Grafite para o caderno técnico, branco quente para o case e lilás pontual relacionado à referência L3VEL UP.
- Manter Geist: legibilidade em interfaces e continuidade com o projeto. Monoespaçada restrita a índices, código e metadados úteis.
- Título grande e alinhado à esquerda estabelece autoria. Índice lateral leva diretamente aos Labs reais.
- Espaços e linhas finas separam conteúdos; cards ficam restritos a agrupamentos funcionais.
- O diagrama continua interativo, agora no contexto da seção Sobre, sem alterar seu comportamento.
- Setas comunicam destinos externos ou navegação. Ícones existentes representam ações concretas.
- Movimento restrito a feedback; rolagem também respeita reduced motion.
- Textos de 16–18px, informações de apoio com pelo menos 12px e controles de 44px.

## Preservação

Read-only: `app/api/**`, `lib/labs/**`, `infra/**`, `lib/site-config.ts`, ambientes, dependências, lockfiles, configuração Next/deploy, scripts de integração, `components/labs/use-lab-execution.ts`, `lab-form.tsx`, `lab-result.tsx` e lógica de dados.

No workspace do Lab, somente markup/ARIA/estilo da textarea pode mudar. Nenhuma mudança a estados, callbacks, validação, payloads ou parsing.

Baseline real local: build aprovado; três requests de Labs retornaram HTTP 504 antes das alterações. Os estados de sucesso serão verificados separadamente com fixtures no navegador, sem representar esses testes como funcionamento do serviço real.

Pesquisa de componentes: reutilizar Dialog e Field existentes e elementos semânticos nativos. A referência L3VEL UP informa apenas cor, respiro e hierarquia; não copiar sua composição.

Não publicar nem alterar infraestrutura nesta implementação.
