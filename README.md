# Roadmap Dev 2027

[![CI](https://github.com/luisfmartines/roadmap-dev-2027/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/luisfmartines/roadmap-dev-2027/actions/workflows/ci.yml)

Um plano de estudos para Engenheiro de IA em duas fases, entrar como júnior e crescer até pleno, em um site interativo. São 16 partes, 102 tópicos e 16 projetos práticos, com o progresso salvo no navegador.

**[Abrir o site](https://roadmap-dev-2027.vercel.app)** · [Funcionalidades](#funcionalidades) · [Decisões técnicas](#decisões-técnicas) · [Qualidade](#qualidade) · [Como rodar](#como-rodar)

![Abrindo e fechando tópicos no roadmap: os cartões expandem e as curvas acompanham](docs/screens/etapa-4.gif)

## Em resumo

- **O que é:** um site em Next.js 16 e React 19, com TypeScript estrito, publicado na Vercel. Não tem login nem banco de dados.
- **Interface feita à mão:** animações, curvas SVG, painel arrastável e ícones são próprios. As únicas dependências de produção são Next.js, React e Zod.
- **Acessibilidade testada:** as três páginas passam pelo axe (WCAG 2.2 AA) nos temas claro e escuro, e a navegação por teclado tem testes.
- **Testes:** 281 de unidade e componente e 85 cenários no navegador, todos rodando no CI a cada pull request.

## Funcionalidades

### Roadmap

[Abrir a página](https://roadmap-dev-2027.vercel.app/)

- A fase 1 tem 8 etapas em sequência: Python, FastAPI e SQL, Docker e nuvem, React, LLMs e RAG, agentes, evals e n8n. A fase 2 tem 6 módulos à escolha, de CI/CD a Kubernetes. Algoritmos e candidaturas correm em paralelo. Curvas ligam cada parte aos seus tópicos e ao projeto.
- Um aviso antes da etapa 02 lembra a trilha contínua de algoritmos: de 2 a 3 problemas por semana.
- Cada tópico abre no lugar, com resumo, tags, links com imagem de prévia e a lista "Onde estudar", com os cursos da Alura e gratuitos que cobrem o assunto.
- Cada projeto prático traz requisitos, stack e entregável.
- Tópicos e projetos podem ser marcados como feitos. O topo mostra o total da fase 1; a fase 2 e as contínuas têm contador próprio.
- Um selo ao lado de cada tópico diz se ele é de nível júnior ou pleno.
- O tópico aberto vai para a URL, então dá para compartilhar o link direto: [`/?topic=02-fastapi`](https://roadmap-dev-2027.vercel.app/?topic=02-fastapi).

### Cursos

[Abrir a página](https://roadmap-dev-2027.vercel.app/alura)

![Visualização Gratuitos da página Cursos, com os cards em grade, separados por parte](docs/screens/v4-gratuitos.png)

- São 101 cursos em uma lista só: 70 da Alura e 31 gratuitos, na ordem de estudo, separados por fase e por parte.
- Cada parte é um cartão que abre e fecha. Ao entrar, só o da parte atual já vem aberto.
- O "Próximo curso" mostra o que está em andamento ou, sem nenhum, o primeiro a fazer da fase 1, com o link do curso e o seletor de status.
- A barra de progresso conta os 63 cursos da fase 1, que somam 393 horas na Alura. A fase 2 mostra a própria carga.
- Cada curso pode estar a fazer, em andamento ou feito.
- O filtro "Todos · Alura · Gratuitos" fica na URL. "Gratuitos" abre uma grade de cards com quem oferece, o tipo e os tópicos que o curso ensina: [`/alura?origem=gratuitos`](https://roadmap-dev-2027.vercel.app/alura?origem=gratuitos).
- Uma tabela de certificações traz preço e prioridade.

### Etapas

[Abrir a página](https://roadmap-dev-2027.vercel.app/etapas)

![Página Etapas, com a linha do tempo das oito etapas da fase 1](docs/screens/etapa-6-etapas.png)

- Uma linha do tempo mostra as 8 etapas da fase 1, com entregável, critério para avançar e cursos. Não há datas: você avança quando o projeto da parte fica pronto.
- A primeira etapa com item pendente fica em destaque, e um marco depois da etapa 05 avisa a hora de começar as candidaturas.
- Os módulos da fase 2 aparecem como um cardápio, sem ordem obrigatória, e as partes 15 e 16 em uma faixa contínua.
- Entregável e critério vêm do projeto de cada parte; os cursos, da mesma lista da página Cursos.
- O progresso de cada etapa é calculado a partir do que foi marcado no roadmap.
- Os atalhos das partes levam ao ponto certo do roadmap.

### No celular e no tema escuro

<p>
  <img src="docs/screens/etapa-9-mobile-claro.png" alt="Roadmap no celular, tema claro" width="280">
  <img src="docs/screens/etapa-9-mobile-escuro.png" alt="Roadmap no celular, tema escuro" width="280">
</p>

- Em telas pequenas, o tópico abre em um painel que sobe da parte de baixo e fecha ao ser arrastado. No desktop, "Ver detalhes" abre um painel lateral.
- O tema segue o sistema na primeira visita e depois respeita a escolha salva.
- O site funciona pelo teclado e reduz as animações para quem pede isso no sistema.

## Stack

| Área      | Tecnologia                                               |
| --------- | -------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router) e React 19 |
| Linguagem | TypeScript estrito                                       |
| Estilos   | CSS Modules e variáveis CSS                              |
| Dados     | Arquivos TypeScript validados com [Zod](https://zod.dev) |
| Testes    | Vitest, Testing Library, Playwright e axe                |
| Entrega   | GitHub Actions no CI e Vercel na publicação              |

## Decisões técnicas

### Por que CSS puro, sem biblioteca de animação

As animações daqui são transições entre dois estados: aberto e fechado, claro e escuro, uma aba e outra. O CSS já faz isso, então uma biblioteca só acrescentaria JavaScript para o navegador baixar.

Durações e curvas de movimento são variáveis em [`app/globals.css`](app/globals.css) (`--dur-*`, `--ease-out`, `--ease-spring`). Isso mantém o ritmo igual em todo o site e permite atender `prefers-reduced-motion` em um só lugar.

O JavaScript entra só onde o CSS não alcança, como nas curvas do roadmap e no gesto de arrastar o painel no celular.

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

O dado salvo tem um `schemaVersion`. Quando as partes mudam, o progresso antigo é migrado na primeira leitura: os ids dos tópicos vão para a numeração nova, e o que saiu do roadmap é descartado. Na versão atual, os projetos começam do zero, porque são todos novos. Antes de gravar, o dado antigo é copiado para `roadmap:v1:antes-v4`; o resultado sai com `schemaVersion: 4`, para a migração não rodar de novo.

### Imagens OG no build

Os recursos mostram a imagem de prévia (`og:image`) do site de destino. Buscá-la no navegador esbarraria em CORS e deixaria a página lenta. Por isso [`scripts/fetch-og.ts`](scripts/fetch-og.ts) roda antes do build e grava as URLs em `content/og-cache.json`, que vai para o repositório.

Só são buscadas as entradas novas ou com mais de 30 dias. Uma falha de rede vira aviso e não derruba o build; sem imagem, o cartão mostra o favicon.

### Tema sem flash

Se o tema fosse aplicado só depois de o React carregar, quem usa o escuro veria a página clara por um instante. Um script curto no `<head>`, em [`lib/theme.ts`](lib/theme.ts), define o tema antes da primeira pintura. Um teste e2e bloqueia o JavaScript do Next.js e confere que a página já nasce escura.

### Painel com `<dialog>` nativo

O [`SidePanel`](components/SidePanel.tsx) usa `showModal()`, que deixa o resto da página inerte sem biblioteca de modal. O foco fica preso no painel e volta ao cartão de origem quando ele fecha. A regra que decide se o arraste fecha o painel é uma função pura, em [`lib/sheetDrag.ts`](lib/sheetDrag.ts).

## Qualidade

O CI roda lint, tipos, testes, build e e2e em cada push e pull request na `main`. Além dos fluxos principais, os testes verificam:

- **Acessibilidade:** nenhuma violação do axe nas três páginas, nos dois temas, e contraste das cores conferido a partir dos tokens do CSS.
- **Estabilidade do layout:** deslocamento acumulado (CLS) abaixo de 0,05 no celular, com a página rolada até o fim.
- **Situações difíceis:** `localStorage` bloqueado ou corrompido, JavaScript desligado e movimento reduzido.
- **SEO:** metadados, sitemap, robots e imagem de compartilhamento.
- **Conteúdo:** o Zod valida todos os dados, e um erro de preenchimento derruba o build.

Outro workflow procura links quebrados toda segunda-feira e nos PRs que mexem em `content/`; nos PRs, ele só avisa.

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
| `gratuitos.ts`      | Cursos e guias gratuitos, fora da Alura         |
| `stages.ts`         | Textos da aba Etapas                            |
| `certifications.ts` | Certificações                                   |
| `site.ts`           | Título, abas e rótulos da interface             |
| `og-cache.json`     | Gerado pelo script; não edite à mão             |

Para acrescentar um tópico, inclua um item em `topics` na parte certa de [`content/parts.ts`](content/parts.ts):

```ts
{
  id: '01-novo-topico', // número da parte + slug, único no site
  code: '01.9', // parte + posição na lista (aqui, o nono)
  title: 'Título do tópico',
  side: 'left', // lado do cartão: 'left' ou 'right'
  level: 'jr', // 'jr', 'pleno' ou 'senior'
  summary: 'O que é e por que as vagas pedem.',
  tags: ['python'],
  resources: [doc('FastAPI: documentação', 'https://fastapi.tiangolo.com')],
}
```

Regras que mais pegam:

- cada parte tem de 3 a 13 tópicos, e o `code` segue a ordem da lista;
- um tópico tem até 3 recursos, e uma parte, de 2 a 4;
- links precisam ser `https`;
- o progresso salvo usa o `id` do tópico: se você mudar o `id`, quem já marcou aquele tópico perde a marcação, a menos que a mudança entre na migração de [`lib/progress.ts`](lib/progress.ts).

As regras completas estão em [`lib/schema.ts`](lib/schema.ts). Se algo estiver errado, o build falha e a mensagem aponta o campo. Depois de editar, rode `npm test`.
