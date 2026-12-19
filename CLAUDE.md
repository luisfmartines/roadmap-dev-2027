@AGENTS.md

# Roadmap Dev 2027

Stack: Next.js App Router + TypeScript estrito + CSS Modules + CSS variables.
Sem Tailwind, sem Framer Motion, sem biblioteca de ícones (SVG inline próprios).

## Regras

- Conteúdo só em `content/*.ts`, validado por `lib/schema.ts` (Zod). Nunca texto fixo dentro de componente.
- Animações: usar SOMENTE os tokens de `app/globals.css` (`--ease-out`, `--ease-spring`, `--dur-*`). Acordeão = `grid-template-rows` 0fr→1fr; nunca animar `height` via JS.
- Curvas SVG: `lib/connectors.ts` é função pura e testada; recalcular com `ResizeObserver` + `requestAnimationFrame`.
- Todo componente interativo: `<button>`, teclado (Enter/Espaço), `aria-expanded`, foco visível e `prefers-reduced-motion`.
- `localStorage` sempre com `try/catch` e chave versionada `"roadmap:v1"`.
- Todo texto em português do Brasil.
- Não instale bibliotecas além das citadas no prompt sem me perguntar.
- Antes de dizer que terminou: `npm run lint && npm run typecheck && npm test && npm run build`.
- Commits em Conventional Commits, em português.
