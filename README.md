# Roadmap Dev 2027

[![CI](https://github.com/luisfmartines/roadmap-dev-2027/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/luisfmartines/roadmap-dev-2027/actions/workflows/ci.yml)

Roadmap de estudos fullstack com TypeScript, do júnior ao pleno, em uma página interativa. São 14 partes, cada uma com tópicos por nível, recursos e um projeto prático.

![Abrindo e fechando tópicos no roadmap: os cartões expandem e as curvas acompanham](docs/screens/etapa-4.gif)

O site tem três páginas:

- **Roadmap** (`/`): as partes ligadas por curvas, com 106 tópicos que abrem no lugar. Dá para marcar o que já foi feito e destacar um nível.
- **Estude na Alura** (`/alura`): os cursos da Alura na ordem de estudo, com carga horária, status e certificações.
- **Trimestres 2027** (`/trimestres`): o plano do ano, com foco, entregável e progresso de cada trimestre.

O progresso e o tema ficam salvos no navegador. Não há login nem banco de dados.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) e React 19
- TypeScript estrito
- CSS Modules e variáveis CSS
- [Zod](https://zod.dev) para validar o conteúdo
- Vitest e Testing Library nos testes de unidade; Playwright e axe nos e2e

### Por que CSS puro, sem biblioteca de animação

As animações daqui são transições entre dois estados: aberto e fechado, claro e escuro, uma aba e outra. O CSS já faz isso, então uma biblioteca só acrescentaria JavaScript para o navegador baixar.

Durações e curvas de movimento são variáveis em [`app/globals.css`](app/globals.css) (`--dur-*`, `--ease-out`, `--ease-spring`). Isso mantém o ritmo igual em todo o site e permite atender `prefers-reduced-motion` em um só lugar.

O JavaScript entra só onde o CSS não alcança, como nas curvas do roadmap e no gesto de arrastar o painel no celular.

## Decisões técnicas

### Acordeão com `grid-template-rows`

O CSS não anima `height` até `auto` em todos os navegadores, e medir a altura em JavaScript exige recalcular sempre que o conteúdo muda. O [`Collapse`](components/Collapse.tsx) anima `grid-template-rows` de `0fr` a `1fr`, e o navegador descobre a altura sozinho.

Fechado, o conteúdo fica `inert`, fora do foco e dos leitores de tela. Ele também recebe `content-visibility: hidden`, para o navegador não calcular nem pintar as centenas de linhas escondidas.

### Curvas Bézier com `ResizeObserver` e `requestAnimationFrame`

As curvas ligam elementos que mudam de lugar quando um cartão abre. O trabalho é dividido em dois:

- [`lib/connectors.ts`](lib/connectors.ts) recebe retângulos e devolve os caminhos SVG. É uma função pura, testada sem navegador.
- [`lib/useConnectors.ts`](lib/useConnectors.ts) mede os elementos. O `ResizeObserver` avisa que algo mudou de tamanho, e o `requestAnimationFrame` junta os avisos do mesmo quadro em uma só medição.

Enquanto um cartão abre ou fecha, a medição se repete a cada quadro, e as curvas acompanham o movimento.

### Progresso com `useSyncExternalStore`

O progresso vive no `localStorage`, que não existe no servidor. Com `useSyncExternalStore`, [`lib/progress.ts`](lib/progress.ts) usa um estado vazio no servidor e na hidratação e só depois lê o que está salvo, sem erro de hidratação. Todos os componentes leem o mesmo estado, e abas abertas ao mesmo tempo ficam sincronizadas.

Os dados salvos passam pelo Zod: um campo corrompido volta ao padrão sem apagar o resto. Se o `localStorage` estiver bloqueado, o site funciona só em memória.

### Imagens OG no build

Os recursos mostram a imagem de prévia (`og:image`) do site de destino. Buscá-la no navegador esbarraria em CORS e deixaria a página lenta. Por isso [`scripts/fetch-og.ts`](scripts/fetch-og.ts) roda antes do build e grava as URLs em `content/og-cache.json`, que vai para o repositório.

Só são buscadas as entradas novas ou com mais de 30 dias. Uma falha de rede vira aviso e não derruba o build; sem imagem, o cartão mostra o favicon.

## Como rodar

Você precisa do Node.js 22 (22.22.2 ou mais recente).

```bash
git clone https://github.com/luisfmartines/roadmap-dev-2027.git
cd roadmap-dev-2027
npm install
npm run dev
```

O site abre em <http://localhost:3000>.

Para rodar os testes e2e, instale antes o Chromium do Playwright:

```bash
npx playwright install chromium
npm run e2e
```

Se a porta 3000 já estiver em uso, defina a variável `PORT` com outra antes do `npm run e2e`.

Fora da Vercel, defina `NEXT_PUBLIC_SITE_URL` no build com o endereço público do site. Ele é usado no sitemap, nas URLs canônicas e nas imagens de compartilhamento.

## Scripts

| Comando             | O que faz                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento                                                                                |
| `npm run build`     | Atualiza as imagens de prévia e gera o build de produção                                                   |
| `npm start`         | Serve o build                                                                                              |
| `npm run lint`      | ESLint                                                                                                     |
| `npm run typecheck` | Gera os tipos das rotas e roda o TypeScript                                                                |
| `npm test`          | Testes de unidade (`npm test -- --coverage` mostra a cobertura)                                            |
| `npm run e2e`       | Build e testes no Chromium                                                                                 |
| `npm run og`        | Atualiza só as imagens de prévia (`-- --force` refaz todas)                                                |
| `npm run links`     | Procura links quebrados no conteúdo; precisa do [lychee](https://lychee.cli.rs/installation/) ou do Docker |
| `npm run format`    | Prettier                                                                                                   |

O CI roda lint, tipos, testes, build e e2e em cada push e pull request na `main`. Outro workflow checa os links toda segunda-feira e nos PRs que mexem em `content/`; nos PRs, ele só avisa.

## Estrutura de pastas

```text
app/          rotas, layout, estilos globais, sitemap e imagem de compartilhamento
components/   componentes, cada um com seu CSS Module
content/      todo o texto e os dados do site
lib/          esquemas Zod, progresso, curvas, tema e hooks
scripts/      busca de imagens de prévia e checagem de links
tests/        testes de unidade (alguns ficam ao lado do código, em *.test.ts)
e2e/          testes do Playwright
docs/screens/ capturas de tela de cada etapa
```

## Como editar o conteúdo

O texto do site fica em `content/`, nunca dentro dos componentes:

| Arquivo             | Conteúdo                                        |
| ------------------- | ----------------------------------------------- |
| `parts.ts`          | Partes, tópicos, recursos e projetos do roadmap |
| `alura.ts`          | Carreiras e cursos da Alura                     |
| `quarters.ts`       | Plano por trimestre                             |
| `certifications.ts` | Certificações                                   |
| `site.ts`           | Título, abas e rótulos da interface             |
| `og-cache.json`     | Gerado pelo script; não edite à mão             |

Para acrescentar um tópico, inclua um item em `topics` na parte certa de [`content/parts.ts`](content/parts.ts):

```ts
{
  id: '07-novo-topico', // número da parte + slug, único no site
  code: '07.7', // parte + posição na lista (aqui, o sétimo)
  title: 'Título do tópico',
  side: 'left', // lado do cartão: 'left' ou 'right'
  level: 'jr', // 'jr', 'pleno' ou 'senior'
  summary: 'O que é e por que as vagas pedem.',
  tags: ['next.js'],
  resources: [doc('Next.js: documentação', 'https://nextjs.org/docs')],
}
```

Regras que mais pegam:

- cada parte tem de 4 a 8 tópicos, e o `code` segue a ordem da lista;
- um tópico tem até 3 recursos, e uma parte, de 2 a 4;
- links precisam ser `https`;
- o progresso salvo usa o `id` do tópico: se você mudar o `id`, quem já marcou aquele tópico perde a marcação.

As regras completas estão em [`lib/schema.ts`](lib/schema.ts). Se algo estiver errado, o build falha e a mensagem aponta o campo. Depois de editar, rode `npm test`.
