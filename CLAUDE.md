@AGENTS.md

# Roadmap Dev 2027

Stack: Next.js App Router + TypeScript estrito + CSS Modules + CSS variables.
Sem Tailwind, sem Framer Motion, sem biblioteca de ícones (SVG inline próprios).

## Partes do roadmap (v2)

14 partes, de 00 a 13, nesta ordem (quarter entre parênteses):

- 00 · Base de engenharia (Q1)
- 01 · React + TypeScript (Q1), com Next.js como tópico, não como parte
- 02 · Node.js + TypeScript (Q1): Express e NestJS
- 03 · Bancos de dados (Q1)
- 04 · Testes automatizados (Q1)
- 05 · Docker, CI/CD e Kubernetes (Q2)
- 06 · AWS + infraestrutura como código (Q2)
- 07 · Arquitetura distribuída (Q2)
- 08 · Java + Spring Boot (Q3)
- 09 · Python backend (Q3)
- 10 · IA aplicada: LLMs e RAG (Q3)
- 11 · Agentes de IA (Q4)
- 12 · Algoritmos e system design (contínua)
- 13 · Engenharia de software e carreira (contínua)

O prefixo do `id` e o `code` de cada tópico seguem o número da parte (ex.: `08-streams-lambdas`, `08.2`). Ao renumerar uma parte, atualize também `content/alura.ts` (`partNumber`) e `content/quarters.ts` (`partNumbers`).

### Trilha contínua de algoritmos

`continuousTrack`, exportado de `content/parts.ts` e validado por `continuousTrackSchema` em `lib/content.ts`: 2 a 3 problemas por semana da parte 02 (`fromPart`) à 12 (`toPart`), começando por arrays e hash maps e terminando em grafos e programação dinâmica. Os tópicos de algoritmos ficam na parte 12, mas são praticados em paralelo desde a 02; o system design fica para o fim. Na aba Roadmap, um aviso discreto aparece antes da parte `fromPart`, com o link "Ver tópicos" (abre o primeiro tópico da parte `toPart` via `?topic=`) e o link externo para a lista de problemas.

## Regras

- Conteúdo só em `content/*.ts`, validado por `lib/schema.ts` (Zod). Nunca texto fixo dentro de componente.
- Animações: usar SOMENTE os tokens de `app/globals.css` (`--ease-out`, `--ease-spring`, `--dur-*`). Acordeão = `grid-template-rows` 0fr→1fr; nunca animar `height` via JS.
- Curvas SVG: `lib/connectors.ts` é função pura e testada; recalcular com `ResizeObserver` + `requestAnimationFrame`.
- Todo componente interativo: `<button>`, teclado (Enter/Espaço), `aria-expanded`, foco visível e `prefers-reduced-motion`.
- `localStorage` sempre com `try/catch` e chave versionada `"roadmap:v1"`. O formato do dado tem `schemaVersion` (hoje 2); ao mudar `id` de tópico ou número de parte, inclua a troca na migração de `lib/progress.ts` e no teste dela.
- Todo texto em português do Brasil.
- Não instale bibliotecas além das citadas no prompt sem me perguntar.
- Antes de dizer que terminou: `npm run lint && npm run typecheck && npm test && npm run build`.
- Commits em Conventional Commits, em português.
