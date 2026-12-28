@AGENTS.md

# Roadmap Dev 2027

Stack: Next.js App Router + TypeScript estrito + CSS Modules + CSS variables.
Sem Tailwind, sem Framer Motion, sem biblioteca de ícones (SVG inline próprios).

## Objetivo

O roadmap leva a uma vaga de **Engenheiro de IA Júnior**. Os textos vêm de `conteudo-v3.md`, a fonte única: copie de lá, sem reescrever.

## Partes do roadmap (v3)

12 partes, de 00 a 11, com 80 tópicos (67 jr, 13 pleno, nenhum sênior), nesta ordem (`stage` entre parênteses):

- 00 · Base de engenharia (1)
- 01 · Python (1)
- 02 · SQL e PostgreSQL (1)
- 03 · APIs com FastAPI (1)
- 04 · LLMs na prática (2)
- 05 · RAG: respostas com base em documentos (2)
- 06 · Docker, CI e deploy na AWS (2)
- 07 · React e TypeScript para produtos de IA (3)
- 08 · Agentes, tool calling e MCP (3)
- 09 · Evals, observabilidade e segurança (4)
- 10 · Algoritmos e teste técnico (continua)
- 11 · Portfólio, inglês e candidaturas (continua)

`stage` é a etapa do plano em que a parte é estudada: `1`, `2`, `3` ou `4`, em sequência, ou `'continua'` para as partes que correm em paralelo do começo ao fim. Substitui o antigo `quarter` das partes: etapa é ordem de estudo, não trimestre do calendário.

O prefixo do `id` e o `code` de cada tópico seguem o número da parte (ex.: `08-tool-calling`, `08.1`). Ao renumerar uma parte, atualize também `content/alura.ts` (`partNumber`) e `content/stages.ts` (`partNumbers`).

O último item de `requirements` de cada projeto é o critério de conclusão e começa com "Pronto quando: ".

Nível sem nenhum tópico não aparece no filtro nem no contador do topo. O nível `senior` continua no schema.

### Aba Etapas

`content/stages.ts` tem as 4 etapas (partes 00 a 09, cada uma em exatamente uma etapa) e `continuousStage`, a faixa das partes 10 e 11. A etapa em destaque é a primeira com item pendente. Nada de data, mês ou hora de estudo nessa aba. `/trimestres` redireciona para `/etapas`.

### Aba Estude na Alura

- `content/alura.ts`: cada curso tem `track` (`principal` ou `apoio`) e `topics` (ids dos tópicos que cobre). Totais, barras e "Próximo curso" contam só os principais (`mainCourses`, em `lib/alura.ts`); os de apoio ficam no bloco recolhido "Só se travar no tópico".
- `hours: null` aparece como "carga não informada" e fica fora das somas.
- `content/gratuitos.ts`: materiais fora da Alura, no bloco "Grátis, fora da Alura". O EF SET fica só nas certificações.
- "Onde estudar", em cada tópico, sai do campo `topics` dos dois arquivos (`studyByTopic`). Todo tópico precisa de pelo menos um curso ou material. Ao mudar o `id` de um tópico, atualize também esses campos.

### Trilha contínua de algoritmos

`continuousTrack`, exportado de `content/parts.ts` e validado por `continuousTrackSchema` em `lib/content.ts`: 2 a 3 problemas por semana, em Python, da parte 02 (`fromPart`) à 09 (`toPart`). Os tópicos ficam na parte 10 (`topicsPart`). Na aba Roadmap, um aviso discreto aparece antes da parte `fromPart`, com o link "Ver tópicos" (abre o primeiro tópico da parte `topicsPart` via `?topic=`) e o link externo para a lista de problemas.

## Regras

- Conteúdo só em `content/*.ts`, validado por `lib/schema.ts` (Zod). Nunca texto fixo dentro de componente.
- Animações: usar SOMENTE os tokens de `app/globals.css` (`--ease-out`, `--ease-spring`, `--dur-*`). Acordeão = `grid-template-rows` 0fr→1fr; nunca animar `height` via JS.
- Curvas SVG: `lib/connectors.ts` é função pura e testada; recalcular com `ResizeObserver` + `requestAnimationFrame`.
- Todo componente interativo: `<button>`, teclado (Enter/Espaço), `aria-expanded`, foco visível e `prefers-reduced-motion`.
- `localStorage` sempre com `try/catch` e chave versionada `"roadmap:v1"`. O formato do dado tem `schemaVersion` (hoje 3); ao mudar `id` de tópico ou número de parte, inclua a troca na migração de `lib/progress.ts` e no teste dela. Antes de gravar uma migração, o dado antigo é copiado (hoje em `"roadmap:v1:antes-v3"`).
- Todo texto em português do Brasil.
- Não instale bibliotecas além das citadas no prompt sem me perguntar.
- Antes de dizer que terminou: `npm run lint && npm run typecheck && npm test && npm run build`.
- Commits em Conventional Commits, em português.
