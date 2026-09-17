# QA final dos Labs — 17/09/2026

Repositório: `C:\Users\Usuario\.gemini\antigravity-ide\scratch\jorge-tavares-portfolio`.
Branch: `codex/portfolio-editorial-frontend`. Base: alterações aprovadas existentes no recebimento de `CODEX_CONTINUE.md`.

Esta continuação alterou somente `app/globals.css`, além deste relatório. As alterações anteriores, os arquivos não rastreados e os scripts existentes foram preservados. Não houve publicação.

## Causa reproduzida e correção

As 27 transições exigidas foram executadas por cliques reais antes da correção e repetidas após ela, em 1920×1080, 1440×900 e 390×844. Em todas, a página de destino terminou com `scrollY = 0`, sem hash. A navbar não mudou de altura: 70 px no desktop e 64 px no celular. Não se reproduziu falha de restauração de scroll nesses percursos.

A diferença comprovada estava na altura natural do cabeçalho mobile: títulos e descrições quebravam em quantidades diferentes de linhas. Em 390 px, o título do Lab 03 acrescentava 38,72 px ao cabeçalho; em 360 px, a descrição do Lab 01 também acrescentava uma linha. As páginas usam o mesmo template.

Foram definidas reservas iguais para o título e a descrição dentro do cabeçalho mobile, com espaçamento menor. Nenhum código de navegação, foco ou scroll foi alterado.

Posições em relação ao topo da viewport, após a navegação em 390×844:

| Elemento | Antes: Lab 01 / 02 / 03 | Depois: Lab 01 / 02 / 03 |
|---|---|---|
| `scrollY` | 0 / 0 / 0 | 0 / 0 / 0 |
| `main.top` | 72 / 72 / 72 | 72 / 72 / 72 |
| breadcrumb | 102 / 102 / 102 | 88 / 88 / 88 |
| cabeçalho | 146 / 146 / 146 | 132 / 132 / 132 |
| workspace | 440,91 / 440,91 / 479,63 | 403,23 / 403,23 / 403,23 |

Exemplos de trocas no teste anterior: Lab 01→02 partiu de `scrollY=2074` e chegou a `0`; Lab 02→03, de `1724` para `0`; Lab 03→01, de `2275` para `0`. Após a correção, todas continuam chegando a `0`; as alturas menores mudam apenas a posição de partida dos links no rodapé. Os valores completos constam nos JSONs de navegação.

No desktop, as posições já eram iguais e foram preservadas: em 1440×900, cabeçalho em 122 px e workspace em 187,88 px; em 1920×1080, cabeçalho em 122 px e workspace em 195,27 px.

## Ajustes de apresentação

- Pipeline mobile em grade, com última etapa dos Labs 01/02 ocupando a linha inteira para evitar a quebra de “Encaminhamento” dentro da palavra.
- Pipeline do Lab 03: 481→345 px em 390×844, mantendo ícones, títulos, estados e lógica originais. Três colunas entre 540 e 759 px.
- Formulários com margens internas adequadas à tela; controles continuam com fonte de 16 px e ações com área de toque de pelo menos 44 px. O espaço do botão Cancelar é reservado.
- Resultado mobile: 840→548,59 px em 390×844, com altura estável entre espera, carregamento e resposta. Conteúdo longo possui rolagem interna.
- Resultado desktop: `overflow: hidden` passou a `auto`, permitindo ler respostas longas sem aumentar a altura do painel nem recortar definitivamente o conteúdo. Os resumos curtos mantêm a composição anterior.
- Nenhum handler, estado funcional, campo, payload, contrato ou componente TSX foi modificado nesta continuação.

## Verificação

Viewports: 360×800, 375×812, 390×844, 412×915, 430×932, 768×1024, 1366×768, 1440×900, 1600×900 e 1920×1080.

Também foram realizadas 435 medições durante redimensionamento de 430 a 1438 px, em passos de 7 px: 145 larguras por Lab, além dos pontos de 768, 1024 e 1440 px. Nenhum overflow horizontal foi encontrado. As posições do workspace coincidiram entre os três Labs em cada largura amostrada.

Os percursos HOME→01→02→03→01, 03→02→01→03 e 01→03→02 foram testados no desenvolvimento e no build local de produção.

Regressão dos três Labs com respostas controladas no navegador: validação vazia, exemplos, preenchimento, carregamento, sucesso, JSON, cópia, erro HTTP 503, cancelamento e abertura do contrato da API. Lab 03 também teve simulação de falha e títulos dinâmicos verificados. Os fixtures não foram inseridos no código da aplicação e não chamaram serviços externos.

Dez requisições foram comparadas antes/depois: caminhos, métodos, corpos e cabeçalhos `Content-Type`/`Accept` iguais. As origens locais diferiram apenas pela porta de teste.

Em 390×844, a transição preenchido→carregando→resultado manteve `scrollY` e a geometria do workspace: Lab 01 em 965 px; Lab 02 em 686 px; Lab 03 em 363 px. Respostas extensas foram verificadas nos dez tamanhos sem recorte inacessível. No teste de teclado, PageDown rolou o conteúdo interno de 0 a 424 px.

Menu mobile testado com toque: foco no primeiro link ao abrir; Escape fecha e devolve foco ao botão. Contrato da API abre e fecha por toque. Capturas desktop/mobile foram inspecionadas visualmente.

Axe, regras WCAG A/AA selecionadas, nos resultados dos três Labs: zero violações detectadas. Zero erros JavaScript de página nos percursos e estados testados. Essa automação não equivale a uma certificação integral de acessibilidade. Observações locais de layout shift foram registradas no JSON; não são Core Web Vitals de produção.

## Lab 03 no desktop

| Viewport | Altura do documento | Situação |
|---|---:|---|
| 1920×1080 | 1080 px | Cabe integralmente |
| 1600×900 | 900 px | Cabe integralmente |
| 1440×900 | 900 px | Cabe integralmente |
| 1366×768 | 868 px | Rolagem vertical de 100 px, aceita no escopo |

O workspace mantém 577 px de altura e o painel de resultado 376 px nos quatro tamanhos. Os títulos dinâmicos testados permaneceram legíveis. A versão mobile admite rolagem vertical.

## Checks e preservação

- Typecheck: PASS, `pnpm exec tsc --noEmit --incremental false`, saída 0; o build final também executou TypeScript com sucesso.
- Build: PASS, `pnpm build`, 12 páginas geradas.
- Lint: indisponível. `pnpm lint` retorna `Command "lint" not found`; não existe script nem configuração de lint no projeto. Não foi adicionada dependência para alterar esse escopo.
- `git diff --check`: PASS, sem erros de whitespace.
- 48 arquivos protegidos foram comparados ao snapshot original; 47 permanecem idênticos. A única diferença é a apresentação de `lab-result.tsx` já recebida no handoff. Esse arquivo, `lab-workspace.tsx` e a página das rotas permanecem idênticos ao snapshot desta continuação.
- Saúde do n8n não foi revalidada nesta rodada. Os 504 registrados na rodada anterior não foram corrigidos nem mascarados.

N8N NOT MODIFIED

BACKEND NOT MODIFIED

SUPABASE NOT MODIFIED

PAYLOADS NOT MODIFIED

SCHEMAS NOT MODIFIED

WEBHOOKS NOT MODIFIED

## Evidências locais

Arquivos em `C:\Users\Usuario\Documents\New project\output\portfolio-editorial-qa`:

- `handoff-before-navigation.json`: reprodução antes da correção.
- `production-final-navigation.json`: medidas finais e 27 transições no build de produção.
- `final-mobile-review.json`: estados, respostas extensas e 435 medições intermediárias.
- `final-behavior.json` e `final-contract-comparison.json`: regressão e comparação de requisições.
- `workflow-dynamic.json`: nomes dinâmicos em cinco viewports.
- `final-touch-keyboard.json`: toque, foco e teclado.
- `production-final-*-390.png` e `production-final-*-1440.png`: capturas finais.
- `handoff-snapshot/`: cópias dos quatro arquivos relevantes antes desta continuação.

## Ocorrência operacional corrigida

Um comando de typecheck foi executado por engano em `Documents\New project`, fazendo o pnpm gerar metadados e substituir duas dependências locais. Os artefatos criados foram removidos; TypeScript 5.9.3, `@types/node` 24.13.2 e os atalhos do compilador foram restaurados a partir das versões e integridades do `package-lock.json` existente. `package.json`, `package-lock.json` e o código desse outro projeto não foram alterados. A verificação válida do portfólio foi executada no diretório correto.
