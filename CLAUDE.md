@AGENTS.md

# Roadmap Dev 2027

Stack: Next.js App Router + TypeScript estrito + CSS Modules + CSS variables.
Sem Tailwind, sem Framer Motion, sem biblioteca de ícones (SVG inline próprios).

## Objetivo

O roadmap leva a uma vaga de **Engenheiro de IA** em duas fases: entrar como **júnior** (fase 1) e crescer até **pleno** (fase 2). Os textos vêm de `docs/conteudo-v4.md`, a fonte única: copie de lá, sem reescrever.

## Partes do roadmap (v4)

16 partes, de 01 a 16, com 102 tópicos (69 jr, 33 pleno, nenhum sênior), nesta ordem:

Fase 1 · Entrar como júnior (`phase: 1`, `label: 'Etapa'`, 62 tópicos)

- 01 · Python, testes, Git e Linux
- 02 · FastAPI, SQL e Postgres
- 03 · Docker e deploy na nuvem
- 04 · React e TypeScript
- 05 · LLMs e RAG
- 06 · Agentes, tool calling e MCP
- 07 · Evals
- 08 · Automação com n8n

Fase 2 · Crescer até pleno (`phase: 2`, `label: 'Módulo'`, 33 tópicos)

- 09 · Código, banco e CI/CD
- 10 · Segurança e observabilidade
- 11 · AWS, Terraform, filas e Azure
- 12 · Arquitetura e system design
- 13 · ML básico e fine-tuning
- 14 · Kubernetes

Contínuas (`phase: 'continua'`, `label: 'Trilha'`, 7 tópicos)

- 15 · Algoritmos e teste técnico
- 16 · Portfólio e candidaturas

`phase` diz como a parte é estudada: `1` são as etapas obrigatórias, em sequência; `2` são módulos à escolha, conforme a necessidade; `'continua'` são as trilhas que correm em paralelo. Substitui o antigo `stage`. O schema exige o `label` da fase e só aceita as prioridades `escolha` e `por último` na fase 2.

O progresso do topo (contador e barra) conta só a fase 1. A fase 2 e as contínuas têm contador próprio, no título de cada uma na aba Roadmap (`PhaseHeading`). Não há filtro de nível: os selos Jr e Pleno ficam só ao lado de cada tópico.

O prefixo do `id` e o `code` de cada tópico seguem o número da parte (ex.: `06-tool-calling`, `06.1`). Ao renumerar uma parte, atualize também `content/alura.ts` e `content/gratuitos.ts` (`partNumber` e `topics`) e `content/stages.ts` (`after` dos marcos).

O último item de `requirements` de cada projeto é o critério de conclusão e começa com "Pronto quando: ". `repository` diz onde o projeto vive.

O nível `senior` continua no schema.

### Aba Etapas

`content/stages.ts` guarda só os textos (`stagePlan`): título de cada fase, marcos, textos da fase 2 e das contínuas e a "Regra para avançar" (4 itens). As partes de cada bloco saem do `phase` em `content/parts.ts`.

- Fase 1: uma linha por etapa, de 01 a 08, montada por `buildStages` (`lib/stages.ts`). O entregável é o título do projeto e o "Avance quando" é o "Pronto quando: " dele. Os marcos citam a etapa anterior em `after`.
- Fase 2 (cardápio, sem ordem) e contínuas: faixas com links para o Roadmap.
- O destaque "Agora" é a primeira etapa da fase 1 com item pendente e nunca aponta para a fase 2.
- Nada de data, semana, mês ou hora de estudo nessa aba. `/trimestres` redireciona para `/etapas`.

### Aba Cursos (rota `/alura`)

- `content/cursos.ts` é a lista única do plano, com Alura e gratuitos juntos, e a única que as telas leem (por `lib/content.ts`). A ordem é a de `plan`. Os dados de cada curso ficam em `content/alura.ts` e `content/gratuitos.ts`. Não rode o Prettier nesses três arquivos: `plan` tem uma linha por parte e cada curso ocupa uma linha.
- Todos os cursos têm o mesmo peso e o mesmo card (`CourseCard`), por fase e por parte. Não crie rótulos como "apoio". A linha de baixo mostra `origin` e, só quando `hours` não é null, a carga.
- Cada parte é um cartão que abre e fecha (`Collapse`), com vários abertos ao mesmo tempo. Ao carregar, só abre o da parte atual, mais o pedido em `#parte-NN` (link "Ver cursos" do roadmap). Quando a parte atual muda, o cartão dela abre; nenhum fecha sozinho. "Gratuitos" continua em grade, aberta.
- `currentCourse` (`lib/courses.ts`) decide o "Próximo curso" (`NextCourse`) e a parte atual: o primeiro Em andamento, em qualquer fase; senão, o primeiro A fazer da fase 1. Não calcule um dos dois por outro caminho.
- A barra de progresso conta `coursesByPhase(1)`; as horas vêm de `hoursByPhase` e são só da Alura. Nenhum número escrito à mão.
- O filtro de origem fica em `?origem=alura` ou `?origem=gratuitos` (`lib/useUrlOrigin.ts`). "Gratuitos" troca a lista pela grade de `FreeCourseCard`.
- `progress.courses` guarda o status de todos os cursos, inclusive gratuitos, e descarta na leitura os ids que saíram de `courses`.
- "Onde estudar", em cada tópico, usa `coursesByTopic`, com o `CourseCard` compacto. Todo tópico precisa de pelo menos um curso. Ao mudar o `id` de um tópico, atualize o campo `topics` em `alura.ts` e `gratuitos.ts`.

### Trilha contínua de algoritmos

`continuousTrack`, exportado de `content/parts.ts` e validado por `continuousTrackSchema` em `lib/content.ts`: 2 a 3 problemas por semana, em Python, da etapa 02 (`fromPart`) à 08 (`toPart`). Os tópicos ficam na parte 15 (`topicsPart`). Na aba Roadmap, um aviso discreto aparece antes da parte `fromPart`, com o link "Ver tópicos" (abre o primeiro tópico da parte `topicsPart` via `?topic=`) e o link externo para a lista de problemas.

## Regras

- Conteúdo só em `content/*.ts`, validado por `lib/schema.ts` (Zod). Nunca texto fixo dentro de componente.
- Animações: usar SOMENTE os tokens de `app/globals.css` (`--ease-out`, `--ease-spring`, `--dur-*`). Acordeão = `grid-template-rows` 0fr→1fr; nunca animar `height` via JS.
- Curvas SVG: `lib/connectors.ts` é função pura e testada; recalcular com `ResizeObserver` + `requestAnimationFrame`.
- Todo componente interativo: `<button>`, teclado (Enter/Espaço), `aria-expanded`, foco visível e `prefers-reduced-motion`.
- `localStorage` sempre com `try/catch` e chave versionada `"roadmap:v1"`. O formato do dado tem `schemaVersion` (hoje 4); ao mudar `id` de tópico ou número de parte, inclua a troca na migração de `lib/progress.ts` e no teste dela. Antes de gravar uma migração, o dado antigo é copiado (hoje em `"roadmap:v1:antes-v4"`).
- Todo texto em português do Brasil.
- Não instale bibliotecas além das citadas no prompt sem me perguntar.
- Antes de dizer que terminou: `npm run lint && npm run typecheck && npm test && npm run build`.
- Commits em Conventional Commits, em português.
