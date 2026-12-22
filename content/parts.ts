import type { ContinuousTrack, Part, Resource } from '@/lib/schema';

/** Documentação oficial e gratuita. */
function doc(label: string, url: string): Resource {
  return { label, url, kind: 'doc', price: 'Grátis' };
}

/** Conteúdo da assinatura Alura. Só URLs conferidas (ver content/alura.ts). */
function alura(label: string, url: string): Resource {
  return { label, url, kind: 'alura', price: 'Alura · incluso' };
}

const deliverable = 'Repositório + deploy + README com diagrama';

export const parts: Part[] = [
  {
    number: '00',
    slug: 'base-de-engenharia',
    title: 'BASE DE ENGENHARIA',
    summary:
      'Hábitos e ferramentas que toda vaga pressupõe: versionamento, TypeScript estrito, validação e leitura de documentação em inglês.',
    tone: 'navy',
    quarter: 'Q1',
    priority: 'crítico',
    resources: [
      {
        label: 'roadmap.sh: trilhas para desenvolvedores',
        url: 'https://roadmap.sh',
        kind: 'tool',
        price: 'Grátis',
      },
      doc(
        'TypeScript: documentação oficial',
        'https://www.typescriptlang.org/docs/',
      ),
      alura(
        'Alura: Typescript: construção de uma API com tipagem segura',
        'https://www.alura.com.br/curso-online-typescript-construcao-api-tipagem-segura',
      ),
      {
        label: 'Full Stack Open (Universidade de Helsinque)',
        url: 'https://fullstackopen.com/',
        kind: 'course',
        price: 'Grátis',
      },
    ],
    topics: [
      {
        id: '00-git-pull-requests',
        code: '00.1',
        title: 'Git flow e Pull Requests',
        side: 'left',
        level: 'jr',
        summary:
          'Trabalhar em branches, abrir Pull Requests pequenos e responder a revisões de código. É o fluxo de entrega de qualquer time, e a vaga júnior espera que você já chegue sabendo resolver conflito e fazer rebase.',
        tags: ['git', 'github', 'code review'],
        resources: [
          doc('Git: documentação oficial', 'https://git-scm.com/doc'),
          doc(
            'GitHub: Pull Requests',
            'https://docs.github.com/en/pull-requests',
          ),
        ],
      },
      {
        id: '00-conventional-commits',
        code: '00.2',
        title: 'Conventional Commits',
        side: 'left',
        level: 'jr',
        summary:
          'Convenção de mensagens de commit com tipo, escopo e descrição (feat, fix, chore…). Times adotam porque deixa o histórico legível e permite gerar versão e changelog automaticamente.',
        tags: ['git', 'padronização', 'changelog'],
        resources: [
          doc(
            'Conventional Commits 1.0.0',
            'https://www.conventionalcommits.org/en/v1.0.0/',
          ),
        ],
      },
      {
        id: '00-logica-big-o',
        code: '00.3',
        title: 'Lógica e complexidade (Big-O)',
        side: 'left',
        level: 'jr',
        summary:
          'Resolver problemas com estruturas de dados básicas e estimar como tempo e memória crescem com a entrada. Cai em teste técnico de quase todo processo júnior e evita código que trava quando o volume de dados aumenta.',
        tags: ['algoritmos', 'estruturas de dados', 'entrevista'],
        resources: [],
      },
      {
        id: '00-terminal-linux',
        code: '00.4',
        title: 'Terminal e Linux',
        side: 'left',
        level: 'jr',
        summary:
          'Navegar no sistema de arquivos, ver processos, permissões, variáveis de ambiente e escrever scripts simples em shell. Servidores, containers e pipelines de CI rodam Linux, então a vaga espera autonomia no terminal.',
        tags: ['linux', 'bash', 'shell'],
        resources: [
          doc(
            'GNU Bash: manual oficial',
            'https://www.gnu.org/software/bash/manual/',
          ),
        ],
      },
      {
        id: '00-typescript-estrito',
        code: '00.5',
        title: 'TypeScript estrito (generics, narrowing)',
        side: 'right',
        level: 'jr',
        summary:
          'Usar o modo strict, tipos genéricos e narrowing para que o compilador pegue erros antes de rodar. É a linguagem padrão das vagas de front e back em JavaScript, e saber tipar sem recorrer a any é o que diferencia o candidato.',
        tags: ['typescript', 'tipos', 'generics'],
        resources: [
          doc(
            'TypeScript Handbook: Generics',
            'https://www.typescriptlang.org/docs/handbook/2/generics.html',
          ),
          doc(
            'TypeScript Handbook: Narrowing',
            'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
          ),
        ],
      },
      {
        id: '00-zod-validacao',
        code: '00.6',
        title: 'Zod e validação',
        side: 'right',
        level: 'jr',
        summary:
          'Validar dados que vêm de fora (formulários, APIs, variáveis de ambiente) e derivar o tipo TypeScript do mesmo schema. Vagas cobram porque o tipo estático não protege nada em tempo de execução.',
        tags: ['zod', 'validação', 'typescript'],
        resources: [doc('Zod: documentação oficial', 'https://zod.dev')],
      },
      {
        id: '00-desenvolvimento-com-ia',
        code: '00.7',
        title: 'Desenvolvimento com IA (Claude Code, Copilot, spec-driven)',
        side: 'right',
        level: 'pleno',
        summary:
          'Usar agentes e assistentes de código a partir de uma especificação clara, revisando e testando tudo o que eles geram. Do júnior se espera usar a ferramenta sem aceitar código que não entende; no pleno, a cobrança é escrever a spec, dividir o trabalho e garantir qualidade com testes e revisão.',
        tags: ['ia', 'produtividade', 'spec-driven'],
        resources: [
          doc(
            'GitHub Copilot: documentação oficial',
            'https://docs.github.com/en/copilot',
          ),
        ],
      },
      {
        id: '00-documentacao-ingles',
        code: '00.8',
        title: 'Documentação técnica em inglês',
        side: 'right',
        level: 'jr',
        summary:
          'Ler documentação oficial e escrever README, descrição de PR e issue em inglês claro. A maior parte do material técnico só existe em inglês, e vagas internacionais e remotas testam isso na entrevista.',
        tags: ['inglês', 'documentação', 'readme'],
        resources: [
          doc(
            'Google: cursos de escrita técnica',
            'https://developers.google.com/tech-writing',
          ),
        ],
      },
    ],
    project: {
      title: 'Toolkit TS',
      summary:
        'Biblioteca de utilitários genéricos em TypeScript estrito: datas em pt-BR, validação de CPF e CEP com Zod e formatação de moeda. Publicada no npm, com todo o trabalho feito por Pull Requests e changelog gerado a partir dos commits.',
      requirements: [
        'tsconfig com "strict": true e nenhum any no código',
        'Validação de CPF e CEP com schemas Zod e tipos derivados por z.infer',
        'Cobertura de testes ≥ 80%',
        'Pacote publicado no npm com versão semântica',
        'Changelog gerado automaticamente a partir de Conventional Commits',
        'Toda mudança entra por Pull Request com CI verde',
      ],
      stack: ['TypeScript', 'Zod', 'Vitest', 'GitHub Actions', 'npm'],
      deliverable,
    },
  },
  {
    number: '01',
    slug: 'react-typescript',
    title: 'REACT + TYPESCRIPT',
    summary:
      'A biblioteca de interface mais pedida nas vagas de front-end, do componente simples à arquitetura de aplicações grandes.',
    tone: 'blue',
    quarter: 'Q1',
    priority: 'alto',
    resources: [
      doc('React: documentação oficial', 'https://react.dev'),
      alura(
        'Alura: React 19: JSX, componentes, form action e useState',
        'https://www.alura.com.br/curso-online-react-19-jsx-componentes-form-action-usestate',
      ),
    ],
    topics: [
      {
        id: '01-componentes-hooks-estado',
        code: '01.1',
        title: 'Componentes, hooks e estado',
        side: 'left',
        level: 'jr',
        summary:
          'Dividir a interface em componentes, passar dados por props, guardar estado local e usar hooks como useState, useEffect e hooks customizados dentro das regras do React (componentes puros, hooks só no topo). É a base de qualquer tela em React e o primeiro assunto do teste técnico de front-end, e efeitos mal escritos geram bugs de renderização e loops difíceis de achar.',
        tags: ['react', 'componentes', 'hooks', 'estado'],
        resources: [
          doc('React: aprenda React', 'https://react.dev/learn'),
          doc(
            'React: referência de hooks',
            'https://react.dev/reference/react/hooks',
          ),
          doc('React: regras do React', 'https://react.dev/reference/rules'),
        ],
      },
      {
        id: '01-estado-global',
        code: '01.2',
        title: 'Estado global (Context, Zustand, Redux Toolkit)',
        side: 'left',
        level: 'jr',
        summary:
          'Compartilhar estado entre telas sem passar props por vários níveis. Muitas bases de código usam Redux Toolkit ou Zustand, e a vaga espera que você saiba quando um Context basta.',
        tags: ['react', 'estado', 'redux', 'zustand'],
        resources: [
          doc(
            'React: passando dados com Context',
            'https://react.dev/learn/passing-data-deeply-with-context',
          ),
          doc(
            'Redux Toolkit: documentação oficial',
            'https://redux-toolkit.js.org',
          ),
        ],
      },
      {
        id: '01-react-query',
        code: '01.3',
        title: 'Dados do servidor com React Query',
        side: 'left',
        level: 'jr',
        summary:
          'Buscar, guardar em cache e invalidar dados da API com TanStack Query, tratando carregamento e erro. Substitui o par useEffect + useState para chamadas HTTP e virou padrão em projetos novos.',
        tags: ['react', 'tanstack query', 'cache', 'api'],
        resources: [
          doc(
            'TanStack Query: documentação oficial',
            'https://tanstack.com/query/latest',
          ),
        ],
      },
      {
        id: '01-nextjs-app-router',
        code: '01.4',
        title: 'Next.js: App Router, Server Components e deploy na Vercel',
        side: 'left',
        level: 'pleno',
        summary:
          'O essencial de Next.js que as vagas de React pedem: rotas e layouts com App Router, Server Components, busca de dados no servidor e deploy na Vercel com preview por Pull Request. Aparece em menos de 10% das vagas, por isso é um tópico dentro de React e não uma parte própria. O júnior segue a estrutura que o projeto já tem; do pleno se espera decidir o que roda no servidor e o que vai para o cliente.',
        tags: ['next.js', 'app router', 'server components', 'vercel'],
        resources: [
          doc('Next.js: documentação oficial', 'https://nextjs.org/docs'),
        ],
      },
      {
        id: '01-formularios-validacao',
        code: '01.5',
        title: 'Formulários e validação',
        side: 'right',
        level: 'jr',
        summary:
          'Formulários controlados, mensagens de erro acessíveis e validação com schema no cliente. Quase todo produto tem cadastro, login e checkout, então isso aparece em toda vaga de front.',
        tags: ['react', 'formulários', 'validação'],
        resources: [
          doc(
            'React Hook Form: documentação oficial',
            'https://react-hook-form.com',
          ),
        ],
      },
      {
        id: '01-performance-web-vitals',
        code: '01.6',
        title: 'Performance e Core Web Vitals',
        side: 'right',
        level: 'pleno',
        summary:
          'Medir e melhorar LCP, INP e CLS, reduzir bundle e evitar renderizações desnecessárias. O júnior apenas não deve piorar a performance; do pleno se espera diagnosticar com DevTools e Lighthouse e propor a correção.',
        tags: ['performance', 'web vitals', 'lighthouse'],
        resources: [
          doc('web.dev: Web Vitals', 'https://web.dev/articles/vitals'),
        ],
      },
      {
        id: '01-acessibilidade-wcag',
        code: '01.7',
        title: 'Acessibilidade (WCAG)',
        side: 'right',
        level: 'jr',
        summary:
          'HTML semântico, navegação por teclado, contraste e atributos ARIA conforme as diretrizes WCAG. Empresas cobram por exigência legal e porque erros de acessibilidade são fáceis de achar em revisão de código.',
        tags: ['acessibilidade', 'wcag', 'aria'],
        resources: [
          doc(
            'W3C: visão geral da WCAG',
            'https://www.w3.org/WAI/standards-guidelines/wcag/',
          ),
          doc(
            'MDN: acessibilidade',
            'https://developer.mozilla.org/en-US/docs/Web/Accessibility',
          ),
        ],
      },
      {
        id: '01-arquitetura-front',
        code: '01.8',
        title: 'Arquitetura de front: design system e microfrontends',
        side: 'right',
        level: 'senior',
        summary:
          'Organizar uma biblioteca de componentes compartilhada e dividir aplicações grandes entre vários times. Enquanto júnior e pleno consomem o design system, do sênior se espera desenhá-lo, versioná-lo e decidir quando microfrontends compensam o custo.',
        tags: ['arquitetura', 'design system', 'microfrontends'],
        resources: [],
      },
    ],
    project: {
      title: 'Dashboard de finanças pessoais',
      summary:
        'App de controle de gastos em Next.js (App Router) com categorias, filtros e gráficos, consumindo uma API mock em json-server com React Query e publicado na Vercel. A interface usa um design system próprio e acessível.',
      requirements: [
        'Feito em Next.js com App Router e deploy na Vercel',
        'CRUD de gastos com categorias e filtros por período',
        'Dados da API mock (json-server) carregados e invalidados com React Query',
        'Componentes do design system documentados e reutilizados em todas as telas',
        'Nenhum erro do axe nas telas principais',
        'Lighthouse ≥ 90 em performance e acessibilidade',
      ],
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'TanStack Query',
        'json-server',
        'Vitest',
        'Vercel',
      ],
      deliverable,
    },
  },
  {
    number: '02',
    slug: 'node-typescript',
    title: 'NODE.JS + TYPESCRIPT',
    summary:
      'Backend em TypeScript com Node: Express, a base mais pedida nas vagas, e NestJS para organizar projetos grandes, com APIs seguras, documentadas e observáveis.',
    tone: 'green',
    quarter: 'Q1',
    priority: 'crítico',
    resources: [
      alura(
        'Alura: API REST com NestJS e TypeScript',
        'https://www.alura.com.br/curso-online-nestjs-api-rest-typescript',
      ),
      doc('Express: documentação oficial', 'https://expressjs.com/'),
      doc('NestJS: documentação oficial', 'https://docs.nestjs.com'),
      doc('OWASP Top 10', 'https://owasp.org/www-project-top-ten/'),
    ],
    topics: [
      {
        id: '02-node-event-loop',
        code: '02.1',
        title: 'Node, event loop e código assíncrono',
        side: 'left',
        level: 'jr',
        summary:
          'Como o Node executa código numa única thread com event loop, e como usar Promises e async/await sem bloquear o processo. Aparece em entrevista e explica por que um loop pesado derruba a API inteira.',
        tags: ['node', 'event loop', 'async'],
        resources: [
          doc(
            'Node.js: event loop, timers e process.nextTick',
            'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
          ),
        ],
      },
      {
        id: '02-design-apis-rest',
        code: '02.2',
        title: 'Design de APIs REST: versionamento, paginação e idempotência',
        side: 'left',
        level: 'pleno',
        summary:
          'Desenhar rotas, códigos de status, paginação, versionamento e operações idempotentes. O júnior implementa endpoints que já foram definidos; o pleno decide o contrato e garante que ele evolua sem quebrar clientes.',
        tags: ['rest', 'http', 'api design'],
        resources: [
          doc(
            'RFC 9110: semântica do HTTP',
            'https://www.rfc-editor.org/rfc/rfc9110',
          ),
          doc(
            'NestJS: versionamento',
            'https://docs.nestjs.com/techniques/versioning',
          ),
        ],
      },
      {
        id: '02-express-nestjs',
        code: '02.3',
        title: 'Express e NestJS: rotas, módulos e injeção de dependência',
        side: 'left',
        level: 'jr',
        summary:
          'Criar rotas e middlewares com Express e, em projetos maiores, organizar o código em módulos do NestJS, com o container de injeção de dependência montando os serviços. Express é a base mais pedida nas vagas de Node; o NestJS aparece em poucas vagas, mas organiza projetos grandes e deixa o código testável com mocks.',
        tags: ['express', 'nestjs', 'injeção de dependência'],
        resources: [
          doc('Express: documentação oficial', 'https://expressjs.com/'),
          doc('NestJS: módulos', 'https://docs.nestjs.com/modules'),
          doc('NestJS: providers', 'https://docs.nestjs.com/providers'),
        ],
      },
      {
        id: '02-dtos-validacao',
        code: '02.4',
        title: 'DTOs e validação',
        side: 'left',
        level: 'jr',
        summary:
          'Definir o formato de entrada e saída de cada rota e rejeitar dados inválidos antes de chegar na regra de negócio. Vagas cobram porque é a primeira barreira contra bugs e ataques por entrada maliciosa.',
        tags: ['nestjs', 'dto', 'validação'],
        resources: [
          doc(
            'NestJS: validação',
            'https://docs.nestjs.com/techniques/validation',
          ),
        ],
      },
      {
        id: '02-autenticacao-autorizacao',
        code: '02.5',
        title: 'Autenticação e autorização: JWT, OAuth2/OIDC e RBAC',
        side: 'right',
        level: 'pleno',
        summary:
          'Identificar o usuário com JWT ou provedores OAuth2/OIDC e controlar o que cada papel pode fazer. Do júnior se espera proteger rotas com uma estratégia pronta; do pleno, escolher o fluxo certo, lidar com refresh token e revogação e modelar as permissões.',
        tags: ['auth', 'jwt', 'oauth2', 'rbac'],
        resources: [
          doc(
            'NestJS: autenticação',
            'https://docs.nestjs.com/security/authentication',
          ),
          doc(
            'NestJS: autorização',
            'https://docs.nestjs.com/security/authorization',
          ),
          doc(
            'RFC 7519: JSON Web Token',
            'https://www.rfc-editor.org/rfc/rfc7519',
          ),
        ],
      },
      {
        id: '02-erros-logs',
        code: '02.6',
        title: 'Erros e logs estruturados',
        side: 'right',
        level: 'jr',
        summary:
          'Padronizar respostas de erro com exception filters e registrar logs em JSON com contexto da requisição. Sem isso não dá para investigar um problema em produção, e é a primeira coisa que o time pede ao revisar uma API.',
        tags: ['logs', 'erros', 'observabilidade'],
        resources: [
          doc(
            'NestJS: exception filters',
            'https://docs.nestjs.com/exception-filters',
          ),
          doc('NestJS: logger', 'https://docs.nestjs.com/techniques/logger'),
        ],
      },
      {
        id: '02-openapi-swagger',
        code: '02.7',
        title: 'OpenAPI/Swagger',
        side: 'right',
        level: 'jr',
        summary:
          'Gerar a especificação OpenAPI a partir do código e publicar a documentação interativa com Swagger UI. É o contrato que o front e outros times usam para integrar sem precisar perguntar ao backend.',
        tags: ['openapi', 'swagger', 'documentação'],
        resources: [
          doc(
            'NestJS: OpenAPI',
            'https://docs.nestjs.com/openapi/introduction',
          ),
          doc(
            'Especificação OpenAPI',
            'https://spec.openapis.org/oas/latest.html',
          ),
        ],
      },
      {
        id: '02-seguranca-owasp',
        code: '02.8',
        title: 'Segurança de aplicações (OWASP Top 10)',
        side: 'right',
        level: 'pleno',
        summary:
          'Conhecer as vulnerabilidades mais comuns (injeção, controle de acesso quebrado, falhas de autenticação) e como evitá-las. O júnior segue as práticas do time; o pleno identifica falhas em revisão de código e configura headers, rate limit e gestão de segredos.',
        tags: ['segurança', 'owasp'],
        resources: [
          doc('OWASP Cheat Sheet Series', 'https://cheatsheetseries.owasp.org'),
        ],
      },
    ],
    project: {
      title: 'API de candidaturas',
      summary:
        'Backend NestJS para acompanhar vagas e as etapas de cada processo seletivo. Tem autenticação JWT com papéis, paginação e documentação Swagger.',
      requirements: [
        'Login com JWT e rotas protegidas por papel (RBAC) com ao menos 2 papéis',
        'Listagens paginadas com limite máximo por página',
        'Todos os DTOs validados; entrada inválida responde 400 com erro padronizado',
        'Documentação Swagger cobrindo 100% das rotas',
        'Cobertura de testes ≥ 70%',
        'README com diagrama de arquitetura',
      ],
      stack: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'Swagger',
        'Jest',
      ],
      deliverable,
    },
  },
  {
    number: '03',
    slug: 'bancos-de-dados',
    title: 'BANCOS DE DADOS',
    summary:
      'Modelar, consultar e otimizar dados no PostgreSQL, com ORM, NoSQL e cache para os casos em que o relacional não basta.',
    tone: 'violet',
    quarter: 'Q1',
    priority: 'crítico',
    resources: [
      alura(
        'Alura: Trilha SQL com PostgreSQL',
        'https://www.alura.com.br/formacao-postgresql',
      ),
      doc(
        'PostgreSQL: documentação oficial',
        'https://www.postgresql.org/docs/',
      ),
      doc('Prisma: documentação oficial', 'https://www.prisma.io/docs'),
      doc('Redis: documentação oficial', 'https://redis.io/docs/latest/'),
    ],
    topics: [
      {
        id: '03-modelagem-relacional',
        code: '03.1',
        title: 'Modelagem relacional e normalização',
        side: 'left',
        level: 'jr',
        summary:
          'Transformar requisitos em tabelas, chaves e relacionamentos, aplicando as formas normais para evitar dados duplicados. Um schema mal modelado contamina toda a aplicação, por isso aparece em entrevista desde o júnior.',
        tags: ['sql', 'modelagem', 'normalização'],
        resources: [
          doc(
            'PostgreSQL: definição de dados',
            'https://www.postgresql.org/docs/current/ddl.html',
          ),
        ],
      },
      {
        id: '03-sql-avancado',
        code: '03.2',
        title: 'SQL avançado: window functions e CTEs',
        side: 'left',
        level: 'pleno',
        summary:
          'Usar window functions para rankings e totais acumulados e CTEs para quebrar consultas complexas em partes legíveis. O júnior escreve SELECT com JOIN e GROUP BY; o pleno resolve relatórios no banco em vez de processar tudo na aplicação.',
        tags: ['sql', 'window functions', 'cte'],
        resources: [
          doc(
            'PostgreSQL: window functions',
            'https://www.postgresql.org/docs/current/tutorial-window.html',
          ),
          doc(
            'PostgreSQL: consultas WITH (CTEs)',
            'https://www.postgresql.org/docs/current/queries-with.html',
          ),
        ],
      },
      {
        id: '03-indices-explain',
        code: '03.3',
        title: 'Índices e EXPLAIN',
        side: 'left',
        level: 'pleno',
        summary:
          'Ler o plano de execução com EXPLAIN ANALYZE e criar índices que realmente atendem às consultas. Do júnior se espera saber o que é um índice; do pleno, achar a consulta lenta em produção e provar com o plano que a correção funcionou.',
        tags: ['sql', 'índices', 'performance'],
        resources: [
          doc(
            'PostgreSQL: índices',
            'https://www.postgresql.org/docs/current/indexes.html',
          ),
          doc(
            'PostgreSQL: usando EXPLAIN',
            'https://www.postgresql.org/docs/current/using-explain.html',
          ),
        ],
      },
      {
        id: '03-transacoes-locks',
        code: '03.4',
        title: 'Transações, isolamento e locks',
        side: 'left',
        level: 'pleno',
        summary:
          'Garantir consistência com transações, escolher o nível de isolamento e entender quando o banco bloqueia linhas. O júnior usa a transação que o ORM oferece; o pleno evita condições de corrida e deadlocks em operações concorrentes, como reservas e pagamentos.',
        tags: ['sql', 'transações', 'concorrência'],
        resources: [
          doc(
            'PostgreSQL: isolamento de transações',
            'https://www.postgresql.org/docs/current/transaction-iso.html',
          ),
          doc(
            'PostgreSQL: locks explícitos',
            'https://www.postgresql.org/docs/current/explicit-locking.html',
          ),
        ],
      },
      {
        id: '03-prisma-migrations',
        code: '03.5',
        title: 'Prisma: schema e migrations',
        side: 'right',
        level: 'jr',
        summary:
          'Descrever o modelo no schema do Prisma, gerar migrations versionadas e consultar com um cliente tipado. É o ORM mais comum em projetos TypeScript novos e cobre a maior parte do acesso a dados do dia a dia.',
        tags: ['prisma', 'orm', 'migrations'],
        resources: [],
      },
      {
        id: '03-supabase-rls',
        code: '03.6',
        title: 'Supabase e RLS',
        side: 'right',
        level: 'jr',
        summary:
          'Usar o Supabase como Postgres gerenciado com autenticação e proteger as tabelas com Row Level Security. Startups adotam muito para entregar rápido, e RLS mal configurada expõe os dados de todos os usuários.',
        tags: ['supabase', 'postgres', 'rls'],
        resources: [
          doc(
            'Supabase: Row Level Security',
            'https://supabase.com/docs/guides/database/postgres/row-level-security',
          ),
        ],
      },
      {
        id: '03-nosql-mongodb-dynamodb',
        code: '03.7',
        title: 'NoSQL: MongoDB e DynamoDB',
        side: 'right',
        level: 'pleno',
        summary:
          'Modelar dados em documentos ou em pares chave-valor, partindo dos padrões de acesso em vez das entidades. O júnior consegue fazer CRUD; o pleno decide quando NoSQL compensa e desenha chaves de partição que escalam.',
        tags: ['nosql', 'mongodb', 'dynamodb'],
        resources: [
          doc('MongoDB: documentação oficial', 'https://www.mongodb.com/docs/'),
          doc(
            'Amazon DynamoDB: documentação oficial',
            'https://docs.aws.amazon.com/dynamodb/',
          ),
        ],
      },
      {
        id: '03-redis-cache',
        code: '03.8',
        title: 'Redis e estratégias de cache',
        side: 'right',
        level: 'pleno',
        summary:
          'Guardar resultados caros em memória com Redis usando cache-aside, TTL e invalidação. Do júnior se espera saber usar um cache pronto; do pleno, decidir o que cachear, como invalidar e como evitar dados velhos ou estouro de memória.',
        tags: ['redis', 'cache', 'performance'],
        resources: [],
      },
    ],
    project: {
      title: 'Banco de uma biblioteca',
      summary:
        'Schema Prisma de livros, autores, membros e empréstimos, com migrations, seed e consultas analíticas otimizadas. A consulta mais pesada passa a ser servida por cache no Redis.',
      requirements: [
        'Schema normalizado com migrations versionadas e seed reproduzível',
        '5 consultas analíticas usando window functions e CTEs',
        'Cada índice criado justificado com EXPLAIN ANALYZE antes e depois no README',
        'Cache Redis com TTL e invalidação na consulta mais pesada',
        'Testes de integração das consultas contra um Postgres real',
      ],
      stack: ['PostgreSQL', 'Prisma', 'Redis', 'TypeScript', 'Docker'],
      deliverable,
    },
  },
  {
    number: '04',
    slug: 'testes-automatizados',
    title: 'TESTES AUTOMATIZADOS',
    summary:
      'Testes em todas as camadas, do unitário ao de carga, para entregar mudanças com confiança.',
    tone: 'amber',
    quarter: 'Q1',
    priority: 'alto',
    resources: [
      alura(
        'Alura: primeiros testes com Jest e Testing Library',
        'https://www.alura.com.br/curso-online-react-primeiros-testes-jest-testing-library',
      ),
      doc(
        'Testing Library: documentação oficial',
        'https://testing-library.com',
      ),
      doc('Playwright: documentação oficial', 'https://playwright.dev'),
      doc(
        'Grafana k6: documentação oficial',
        'https://grafana.com/docs/k6/latest/',
      ),
    ],
    topics: [
      {
        id: '04-piramide-testes',
        code: '04.1',
        title: 'Pirâmide de testes',
        side: 'left',
        level: 'jr',
        summary:
          'Equilibrar muitos testes unitários rápidos, alguns de integração e poucos ponta a ponta. Vagas perguntam porque a proporção errada gera suítes lentas e frágeis que o time para de rodar.',
        tags: ['testes', 'estratégia'],
        resources: [],
      },
      {
        id: '04-vitest-jest',
        code: '04.2',
        title: 'Vitest/Jest (unitário)',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever testes unitários com asserções, mocks e cobertura usando Vitest ou Jest. É o mínimo que se espera em qualquer PR, e muitas empresas pedem testes no desafio técnico.',
        tags: ['vitest', 'jest', 'unitário'],
        resources: [
          doc('Vitest: documentação oficial', 'https://vitest.dev'),
          doc('Jest: documentação oficial', 'https://jestjs.io'),
        ],
      },
      {
        id: '04-supertest-api',
        code: '04.3',
        title: 'Supertest (API)',
        side: 'left',
        level: 'jr',
        summary:
          'Testar rotas HTTP de ponta a ponta dentro do processo, verificando status, corpo e headers. Garante que o contrato da API continua valendo a cada mudança, sem precisar subir o servidor manualmente.',
        tags: ['supertest', 'api', 'integração'],
        resources: [
          doc('Supertest no npm', 'https://www.npmjs.com/package/supertest'),
        ],
      },
      {
        id: '04-testcontainers',
        code: '04.4',
        title: 'Testcontainers (Postgres real)',
        side: 'left',
        level: 'pleno',
        summary:
          'Subir um Postgres real em container durante os testes de integração, em vez de usar mock ou SQLite. O júnior testa a regra de negócio isolada; o pleno garante que consultas, migrations e transações funcionam no banco de verdade.',
        tags: ['testcontainers', 'integração', 'docker'],
        resources: [
          doc('Testcontainers para Node.js', 'https://node.testcontainers.org'),
        ],
      },
      {
        id: '04-react-testing-library',
        code: '04.5',
        title: 'React Testing Library',
        side: 'right',
        level: 'jr',
        summary:
          'Testar componentes como o usuário os usa: buscar por papel e texto e disparar eventos, sem depender de detalhes de implementação. É o padrão em projetos React e aparece em quase todo desafio de front.',
        tags: ['react', 'testing library', 'componentes'],
        resources: [
          doc(
            'React Testing Library: introdução',
            'https://testing-library.com/docs/react-testing-library/intro/',
          ),
        ],
      },
      {
        id: '04-e2e-cypress-playwright',
        code: '04.6',
        title: 'E2E com Cypress ou Playwright',
        side: 'right',
        level: 'jr',
        summary:
          'Automatizar jornadas completas de usuário no navegador, como login e checkout, organizando os testes com Page Object. A Alura ensina E2E com React usando Cypress; o Playwright é a alternativa mais nova e usa os mesmos conceitos. Times usam esses testes para proteger os caminhos críticos antes de cada deploy.',
        tags: ['cypress', 'playwright', 'e2e', 'navegador'],
        resources: [
          doc(
            'Cypress: por que usar e primeiros passos',
            'https://docs.cypress.io/app/get-started/why-cypress',
          ),
          doc(
            'Playwright: primeiros passos',
            'https://playwright.dev/docs/intro',
          ),
        ],
      },
      {
        id: '04-tdd',
        code: '04.7',
        title: 'TDD na prática',
        side: 'right',
        level: 'pleno',
        summary:
          'Escrever o teste antes do código no ciclo vermelho, verde e refatorar. O júnior costuma escrever testes depois da implementação; do pleno se espera usar TDD para guiar o design e refatorar sem medo.',
        tags: ['tdd', 'refatoração', 'design'],
        resources: [],
      },
      {
        id: '04-contrato-carga',
        code: '04.8',
        title: 'Testes de contrato e de carga (Pact, k6)',
        side: 'right',
        level: 'senior',
        summary:
          'Validar o contrato entre serviços com Pact e medir capacidade e latência sob carga com k6. Júnior e pleno testam dentro do próprio serviço; o sênior garante que vários serviços evoluem sem quebrar uns aos outros e que o sistema aguenta o pico.',
        tags: ['pact', 'k6', 'contrato', 'carga'],
        resources: [doc('Pact: documentação oficial', 'https://docs.pact.io')],
      },
    ],
    project: {
      title: 'Encurtador de URLs testado',
      summary:
        'API e front simples de um encurtador de URLs, construídos em TDD. A suíte cobre unidade, integração com banco real, ponta a ponta e carga.',
      requirements: [
        'Cobertura de testes ≥ 70%',
        'Testes de integração com Postgres em container (Testcontainers)',
        '3 fluxos e2e com Cypress ou Playwright rodando no CI',
        'Teste de carga com k6 e resultado (p95 e taxa de erro) documentado no README',
        'Histórico de commits mostrando o ciclo teste → implementação',
      ],
      stack: [
        'NestJS',
        'React',
        'PostgreSQL',
        'Vitest',
        'Testcontainers',
        'Cypress ou Playwright',
        'k6',
      ],
      deliverable,
    },
  },
  {
    number: '05',
    slug: 'docker-ci-cd-kubernetes',
    title: 'DOCKER, CI/CD E KUBERNETES',
    summary:
      'Empacotar a aplicação em containers e automatizar teste, build e deploy até um cluster Kubernetes.',
    tone: 'teal',
    quarter: 'Q2',
    priority: 'crítico',
    resources: [
      alura(
        'Alura: Scripting: crie pipelines com Github Actions para deploy na AWS',
        'https://www.alura.com.br/curso-online-scripting-crie-pipelines-github-actions-deploy-aws',
      ),
      doc('Docker: documentação oficial', 'https://docs.docker.com'),
      doc(
        'GitHub Actions: documentação oficial',
        'https://docs.github.com/actions',
      ),
      doc(
        'Kubernetes: documentação oficial',
        'https://kubernetes.io/docs/home/',
      ),
    ],
    topics: [
      {
        id: '05-dockerfile-multi-stage',
        code: '05.1',
        title: 'Dockerfile multi-stage',
        side: 'left',
        level: 'jr',
        summary:
          'Separar build e execução em estágios para gerar imagens pequenas, sem ferramentas de compilação e rodando sem root. Quase toda vaga de backend pede Docker, e uma imagem enxuta reduz tempo de deploy e superfície de ataque.',
        tags: ['docker', 'imagens', 'build'],
        resources: [
          doc(
            'Docker: builds multi-stage',
            'https://docs.docker.com/build/building/multi-stage/',
          ),
        ],
      },
      {
        id: '05-docker-compose',
        code: '05.2',
        title: 'Docker Compose',
        side: 'left',
        level: 'jr',
        summary:
          'Subir a aplicação com banco, cache e demais dependências usando um único arquivo. É como os times padronizam o ambiente local e evitam o "na minha máquina funciona".',
        tags: ['docker', 'compose', 'ambiente local'],
        resources: [
          doc(
            'Docker Compose: documentação oficial',
            'https://docs.docker.com/compose/',
          ),
        ],
      },
      {
        id: '05-variaveis-segredos',
        code: '05.3',
        title: 'Variáveis e segredos',
        side: 'left',
        level: 'jr',
        summary:
          'Separar configuração do código com variáveis de ambiente e guardar senhas e tokens fora do repositório. Segredo vazado no Git é um dos incidentes mais comuns, e revisores barram isso de imediato.',
        tags: ['configuração', 'segredos', 'segurança'],
        resources: [
          doc(
            'The Twelve-Factor App: configuração',
            'https://12factor.net/config',
          ),
        ],
      },
      {
        id: '05-logs-metricas-health-checks',
        code: '05.4',
        title: 'Logs estruturados, métricas e health checks',
        side: 'left',
        level: 'pleno',
        summary:
          'Emitir logs em JSON com o contexto da requisição, expor métricas básicas como latência e taxa de erro e responder a health checks de liveness e readiness. É o básico de observabilidade que precisa existir antes do deploy, porque o orquestrador e o time dependem disso para saber se a aplicação está saudável. O júnior usa o logger que o projeto já tem; o pleno define o que medir e configura as probes, e o aprofundamento vem na parte 07.',
        tags: ['observabilidade', 'logs', 'métricas', 'health check'],
        resources: [
          doc('The Twelve-Factor App: logs', 'https://12factor.net/logs'),
          doc(
            'Kubernetes: liveness, readiness e startup probes',
            'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/',
          ),
        ],
      },
      {
        id: '05-github-actions',
        code: '05.5',
        title: 'GitHub Actions: lint → test → build',
        side: 'right',
        level: 'jr',
        summary:
          'Escrever workflows que rodam lint, testes e build a cada Pull Request e bloqueiam o merge se algo falhar. É o pipeline mínimo esperado em qualquer repositório profissional e no portfólio de quem procura a primeira vaga.',
        tags: ['ci', 'github actions', 'automação'],
        resources: [],
      },
      {
        id: '05-deploy-estrategias',
        code: '05.6',
        title: 'Deploy, rollback, blue-green e canary',
        side: 'right',
        level: 'pleno',
        summary:
          'Publicar versões novas sem derrubar o serviço e voltar rápido quando algo dá errado. O júnior aciona o deploy que já existe; o pleno escolhe a estratégia, define health checks e automatiza o rollback.',
        tags: ['deploy', 'rollback', 'canary', 'blue-green'],
        resources: [
          doc(
            'Kubernetes: Deployments (rolling update e rollback)',
            'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/',
          ),
        ],
      },
      {
        id: '05-seguranca-pipeline',
        code: '05.7',
        title: 'Segurança no pipeline (Dependabot, SAST)',
        side: 'right',
        level: 'pleno',
        summary:
          'Atualizar dependências vulneráveis com Dependabot e analisar o código com ferramentas SAST, como o CodeQL, a cada PR. Do júnior se espera corrigir os alertas; do pleno, configurar as verificações e decidir o que bloqueia o merge.',
        tags: ['segurança', 'dependabot', 'sast', 'codeql'],
        resources: [
          doc(
            'GitHub: Dependabot',
            'https://docs.github.com/en/code-security/dependabot',
          ),
          doc(
            'CodeQL: documentação oficial',
            'https://codeql.github.com/docs/',
          ),
        ],
      },
      {
        id: '05-kubernetes-basico',
        code: '05.8',
        title: 'Kubernetes: pods, deployments e services',
        side: 'right',
        level: 'pleno',
        summary:
          'Rodar containers em cluster com pods, deployments para réplicas e atualização, e services para expor a aplicação. O júnior costuma só ler os manifestos; do pleno se espera escrever, depurar com kubectl e ajustar recursos e probes.',
        tags: ['kubernetes', 'containers', 'orquestração'],
        resources: [
          doc(
            'Kubernetes: pods',
            'https://kubernetes.io/docs/concepts/workloads/pods/',
          ),
          doc(
            'Kubernetes: services',
            'https://kubernetes.io/docs/concepts/services-networking/service/',
          ),
          doc('kind: Kubernetes local em Docker', 'https://kind.sigs.k8s.io'),
        ],
      },
    ],
    project: {
      title: 'Pipeline de uma API de tarefas',
      summary:
        'Uma API de tarefas que sobe com Docker Compose junto com Postgres e Redis, com pipeline completo no GitHub Actions. Cada merge na main publica a imagem e faz deploy num cluster Kubernetes local.',
      requirements: [
        'docker compose up sobe API, Postgres e Redis sem passos manuais',
        'Imagem multi-stage rodando sem root e com menos de 200 MB',
        'Cada PR roda lint, testes e build e só pode ser mesclado com tudo verde',
        'Merge na main publica a imagem no GitHub Container Registry',
        'Deploy no cluster kind com 2 réplicas e readiness probe',
        'Dependabot e CodeQL ativos no repositório',
      ],
      stack: [
        'Docker',
        'Docker Compose',
        'GitHub Actions',
        'GHCR',
        'Kubernetes',
        'kind',
      ],
      deliverable,
    },
  },
  {
    number: '06',
    slug: 'aws-infraestrutura-como-codigo',
    title: 'AWS + INFRAESTRUTURA COMO CÓDIGO',
    summary:
      'Os serviços AWS que mais aparecem nas vagas e a infraestrutura descrita em código, versionada e reproduzível.',
    tone: 'red',
    quarter: 'Q2',
    priority: 'crítico',
    resources: [
      alura(
        'Alura: formação AWS Certified Cloud Practitioner',
        'https://www.alura.com.br/formacao-aws-certified-cloud-practitioner',
      ),
      alura(
        'Alura: Cloud: realize o deploy de aplicações na AWS',
        'https://www.alura.com.br/curso-online-cloud-realize-deploy-aplicacoes-aws',
      ),
      {
        label: 'AWS Skill Builder',
        url: 'https://skillbuilder.aws',
        kind: 'course',
        price: 'Grátis',
      },
      doc(
        'Terraform: documentação oficial',
        'https://developer.hashicorp.com/terraform/docs',
      ),
    ],
    topics: [
      {
        id: '06-iam',
        code: '06.1',
        title: 'IAM e boas práticas',
        side: 'left',
        level: 'jr',
        summary:
          'Controlar quem acessa o quê com usuários, papéis e políticas de menor privilégio. Permissão aberta demais é a causa de muitos vazamentos, e a vaga espera que você nunca use credenciais de root no dia a dia.',
        tags: ['aws', 'iam', 'segurança'],
        resources: [
          doc(
            'AWS IAM: boas práticas',
            'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
          ),
        ],
      },
      {
        id: '06-s3',
        code: '06.2',
        title: 'S3',
        side: 'left',
        level: 'jr',
        summary:
          'Armazenar arquivos em buckets com controle de acesso, URLs pré-assinadas e eventos de upload. É o serviço AWS mais usado em aplicações web, de imagens de usuário a backups.',
        tags: ['aws', 's3', 'armazenamento'],
        resources: [
          doc(
            'Amazon S3: documentação oficial',
            'https://docs.aws.amazon.com/s3/',
          ),
        ],
      },
      {
        id: '06-lambda',
        code: '06.3',
        title: 'Lambda',
        side: 'left',
        level: 'jr',
        summary:
          'Rodar funções sob demanda disparadas por eventos, sem gerenciar servidores. Vagas cobram para tarefas assíncronas e integrações, e é preciso entender cold start, limites de tempo e custo por execução.',
        tags: ['aws', 'lambda', 'serverless'],
        resources: [
          doc(
            'AWS Lambda: documentação oficial',
            'https://docs.aws.amazon.com/lambda/',
          ),
        ],
      },
      {
        id: '06-ecs-fargate',
        code: '06.4',
        title: 'ECS/Fargate',
        side: 'left',
        level: 'pleno',
        summary:
          'Rodar containers na AWS sem administrar máquinas, com serviços, tarefas e balanceador de carga. O júnior faz deploy num serviço já configurado; o pleno define rede, auto scaling e health checks.',
        tags: ['aws', 'ecs', 'fargate', 'containers'],
        resources: [
          doc(
            'Amazon ECS: documentação oficial',
            'https://docs.aws.amazon.com/ecs/',
          ),
        ],
      },
      {
        id: '06-rds-dynamodb',
        code: '06.5',
        title: 'RDS e DynamoDB',
        side: 'right',
        level: 'jr',
        summary:
          'Usar bancos gerenciados: RDS para Postgres e MySQL e DynamoDB para chave-valor em grande escala. A vaga espera que você conecte a aplicação com segurança e entenda backups e custo básico de cada opção.',
        tags: ['aws', 'rds', 'dynamodb', 'banco de dados'],
        resources: [
          doc(
            'Amazon RDS: documentação oficial',
            'https://docs.aws.amazon.com/rds/',
          ),
          doc(
            'Amazon DynamoDB: documentação oficial',
            'https://docs.aws.amazon.com/dynamodb/',
          ),
        ],
      },
      {
        id: '06-sqs-sns',
        code: '06.6',
        title: 'SQS e SNS',
        side: 'right',
        level: 'pleno',
        summary:
          'Desacoplar serviços com filas (SQS) e publicação de eventos para vários assinantes (SNS). O júnior consome uma fila existente; o pleno trata reprocessamento, dead-letter queue e mensagens duplicadas.',
        tags: ['aws', 'sqs', 'sns', 'mensageria'],
        resources: [
          doc(
            'Amazon SQS: documentação oficial',
            'https://docs.aws.amazon.com/sqs/',
          ),
          doc(
            'Amazon SNS: documentação oficial',
            'https://docs.aws.amazon.com/sns/',
          ),
        ],
      },
      {
        id: '06-cloudwatch',
        code: '06.7',
        title: 'CloudWatch: logs e alarmes',
        side: 'right',
        level: 'jr',
        summary:
          'Centralizar logs, criar métricas e configurar alarmes que avisam antes do usuário reclamar. É onde se investiga qualquer problema em produção na AWS.',
        tags: ['aws', 'cloudwatch', 'observabilidade'],
        resources: [
          doc(
            'Amazon CloudWatch: documentação oficial',
            'https://docs.aws.amazon.com/cloudwatch/',
          ),
        ],
      },
      {
        id: '06-terraform-cdk',
        code: '06.8',
        title: 'Terraform ou AWS CDK',
        side: 'right',
        level: 'pleno',
        summary:
          'Descrever a infraestrutura em código versionado, revisado por PR e aplicado de forma reproduzível. Do júnior se espera alterar um módulo existente; do pleno, estruturar módulos, gerenciar estado remoto e revisar o plano antes de aplicar.',
        tags: ['iac', 'terraform', 'cdk'],
        resources: [
          doc(
            'AWS CDK: documentação oficial',
            'https://docs.aws.amazon.com/cdk/',
          ),
        ],
      },
    ],
    project: {
      title: 'Processador de imagens na AWS',
      summary:
        'Um upload no S3 gera uma tarefa na fila SQS, um worker em Lambda cria as miniaturas e uma API em ECS Fargate com RDS guarda os metadados. Toda a infraestrutura é descrita em Terraform, com alarmes no CloudWatch e custo mensal documentado.',
      requirements: [
        '100% da infraestrutura criada com terraform apply, sem passos manuais no console',
        'Upload no S3 → mensagem no SQS → miniaturas geradas pela Lambda',
        'Dead-letter queue para mensagens que falham 3 vezes',
        'Políticas IAM de menor privilégio para cada serviço',
        'Alarmes no CloudWatch para erros da Lambda e tamanho da fila',
        'Custo mensal estimado documentado no README',
      ],
      stack: [
        'AWS S3',
        'SQS',
        'Lambda',
        'ECS Fargate',
        'RDS',
        'CloudWatch',
        'Terraform',
      ],
      deliverable,
    },
  },
  {
    number: '07',
    slug: 'arquitetura-distribuida',
    title: 'ARQUITETURA DISTRIBUÍDA',
    summary:
      'Dividir um sistema em serviços que conversam por mensagens e continuam funcionando quando uma parte falha.',
    tone: 'teal',
    quarter: 'Q2',
    priority: 'alto',
    resources: [
      alura(
        'Alura: Node.js — migração de monolito para microsserviço',
        'https://www.alura.com.br/curso-online-nodejs-migracao-monolito-para-microsservico',
      ),
      alura(
        'Alura: Node.js: mensageria e arquitetura orientada a eventos',
        'https://www.alura.com.br/curso-online-nodejs-mensageria-arquitetura-orientada-eventos',
      ),
      doc(
        'Apache Kafka: documentação oficial',
        'https://kafka.apache.org/documentation/',
      ),
      doc(
        'OpenTelemetry: documentação oficial',
        'https://opentelemetry.io/docs/',
      ),
    ],
    topics: [
      {
        id: '07-monolito-microsservicos',
        code: '07.1',
        title: 'Monólito modular vs microsserviços',
        side: 'left',
        level: 'pleno',
        summary:
          'Separar o sistema em módulos com fronteiras claras e só extrair serviços quando houver motivo concreto. O júnior trabalha dentro de um serviço existente; o pleno pesa os custos de rede, deploy e consistência antes de propor uma divisão.',
        tags: ['arquitetura', 'monólito', 'microsserviços'],
        resources: [],
      },
      {
        id: '07-filas-sqs-rabbitmq',
        code: '07.2',
        title: 'Filas: SQS e RabbitMQ',
        side: 'left',
        level: 'pleno',
        summary:
          'Usar filas para processar trabalho de forma assíncrona, com confirmação, reentrega e dead-letter queue. O júnior publica e consome mensagens; o pleno decide entre fila e chamada síncrona e garante que nenhuma mensagem se perca.',
        tags: ['filas', 'sqs', 'rabbitmq', 'mensageria'],
        resources: [
          doc(
            'RabbitMQ: documentação oficial',
            'https://www.rabbitmq.com/docs',
          ),
          doc(
            'Amazon SQS: documentação oficial',
            'https://docs.aws.amazon.com/sqs/',
          ),
        ],
      },
      {
        id: '07-kafka',
        code: '07.3',
        title: 'Kafka: tópicos, partições e consumer groups',
        side: 'left',
        level: 'pleno',
        summary:
          'Publicar eventos em tópicos particionados e escalar o consumo com consumer groups, preservando a ordem por chave. O júnior consome um tópico já configurado; o pleno escolhe a chave de partição, controla offsets e lida com rebalanceamento sem processar eventos duas vezes.',
        tags: ['kafka', 'eventos', 'streaming'],
        resources: [
          doc('Apache Kafka: introdução', 'https://kafka.apache.org/intro'),
        ],
      },
      {
        id: '07-event-driven-outbox',
        code: '07.4',
        title: 'Event-driven, idempotência e outbox',
        side: 'left',
        level: 'senior',
        summary:
          'Publicar eventos de forma confiável com o padrão outbox e tornar consumidores idempotentes para aguentar mensagens duplicadas. O pleno implementa o padrão quando alguém o define; o sênior desenha o fluxo de eventos entre serviços e garante consistência eventual sem perder dados.',
        tags: ['event-driven', 'outbox', 'idempotência'],
        resources: [],
      },
      {
        id: '07-resiliencia',
        code: '07.5',
        title: 'Resiliência: retry, timeout e circuit breaker',
        side: 'right',
        level: 'pleno',
        summary:
          'Definir timeouts, repetir chamadas com backoff e abrir o circuito quando um serviço dependente está fora. O júnior trata o erro da chamada; o pleno evita que a falha de um serviço derrube todos os outros em cascata.',
        tags: ['resiliência', 'retry', 'circuit breaker'],
        resources: [],
      },
      {
        id: '07-api-gateway-bff',
        code: '07.6',
        title: 'API Gateway e BFF',
        side: 'right',
        level: 'pleno',
        summary:
          'Centralizar autenticação, roteamento e limites num gateway e criar um backend específico para cada tipo de cliente. O júnior adiciona rotas a um gateway existente; o pleno decide o que fica no gateway e o que fica nos serviços, sem transformá-lo num novo monólito.',
        tags: ['api gateway', 'bff', 'arquitetura'],
        resources: [
          doc(
            'Amazon API Gateway: documentação oficial',
            'https://docs.aws.amazon.com/apigateway/',
          ),
        ],
      },
      {
        id: '07-observabilidade-opentelemetry',
        code: '07.7',
        title: 'Observabilidade: OpenTelemetry, métricas e SLOs',
        side: 'right',
        level: 'pleno',
        summary:
          'Instrumentar serviços com traces, métricas e logs correlacionados e definir objetivos de nível de serviço. O júnior lê dashboards prontos; o pleno instrumenta o código, segue uma requisição entre serviços e cria alertas a partir dos SLOs.',
        tags: ['observabilidade', 'opentelemetry', 'slo'],
        resources: [
          doc(
            'OpenTelemetry: conceitos',
            'https://opentelemetry.io/docs/concepts/',
          ),
          doc(
            'Google SRE Book: objetivos de nível de serviço',
            'https://sre.google/sre-book/service-level-objectives/',
          ),
        ],
      },
      {
        id: '07-rate-limiting-backpressure',
        code: '07.8',
        title: 'Rate limiting e backpressure',
        side: 'right',
        level: 'senior',
        summary:
          'Limitar requisições por cliente e fazer o sistema desacelerar a produção quando o consumo não acompanha. O pleno aplica limites já definidos; o sênior dimensiona a capacidade e desenha o comportamento sob pico para o sistema degradar sem cair.',
        tags: ['rate limiting', 'backpressure', 'escala'],
        resources: [],
      },
    ],
    project: {
      title: 'Sistema de pedidos',
      summary:
        'Serviços de pedidos, pagamento simulado e notificações conversando por Kafka, com outbox, idempotência e circuit breaker. Cada requisição pode ser seguida por traces OpenTelemetry, e 2 SLOs ficam documentados.',
      requirements: [
        '3 serviços (pedidos, pagamento simulado e notificações) comunicando por Kafka',
        'Padrão outbox na publicação e consumidores idempotentes',
        'Circuit breaker e retry com backoff nas chamadas síncronas',
        'Dead-letter para mensagens que falham repetidamente',
        'Traces OpenTelemetry ponta a ponta entre os serviços',
        '2 SLOs documentados no README, com métrica e alerta',
      ],
      stack: [
        'Node.js',
        'NestJS',
        'Kafka',
        'PostgreSQL',
        'OpenTelemetry',
        'Docker Compose',
      ],
      deliverable,
    },
  },
  {
    number: '08',
    slug: 'java-spring-boot',
    title: 'JAVA + SPRING BOOT',
    summary:
      'Java aparece em cerca de 1 em cada 3 vagas no Brasil, em todos os níveis; é o segundo backend do roadmap, com Spring Boot do primeiro endpoint aos microsserviços.',
    tone: 'sand',
    quarter: 'Q3',
    priority: 'alto',
    resources: [
      alura(
        'Alura: Java: criando a sua primeira aplicação',
        'https://www.alura.com.br/curso-online-java-criando-primeira-aplicacao',
      ),
      alura(
        'Alura: Spring Boot 3: desenvolva uma API Rest em Java',
        'https://www.alura.com.br/curso-online-spring-boot-3-desenvolva-api-rest-java',
      ),
      doc(
        'Spring Boot: documentação oficial',
        'https://docs.spring.io/spring-boot/index.html',
      ),
      doc('dev.java: aprenda Java', 'https://dev.java/learn/'),
    ],
    topics: [
      {
        id: '08-java-moderno',
        code: '08.1',
        title: 'Java moderno: orientação a objetos, coleções e records',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever Java com classes, interfaces, coleções como List, Map e Set e records para dados imutáveis, usando os recursos das versões LTS recentes. A entrevista júnior de Java cobra orientação a objetos e a escolha da coleção certa para cada problema.',
        tags: ['java', 'orientação a objetos', 'coleções'],
        resources: [doc('dev.java: aprenda Java', 'https://dev.java/learn/')],
      },
      {
        id: '08-streams-lambdas',
        code: '08.2',
        title: 'Streams e lambdas',
        side: 'left',
        level: 'jr',
        summary:
          'Filtrar, transformar e agrupar coleções com a API de Streams e expressões lambda, no lugar de laços manuais. É o estilo das bases de código Java atuais e aparece com frequência em testes técnicos e revisões de código.',
        tags: ['java', 'streams', 'lambdas'],
        resources: [
          doc(
            'Java SE 21: pacote java.util.stream',
            'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html',
          ),
        ],
      },
      {
        id: '08-spring-boot-rest',
        code: '08.3',
        title: 'Spring Boot: APIs REST e injeção de dependência',
        side: 'left',
        level: 'jr',
        summary:
          'Criar controllers REST, organizar a regra de negócio em beans e deixar o container do Spring injetar as dependências. Spring Boot está em quase toda vaga Java de backend, e do júnior se espera entregar endpoints seguindo a estrutura do projeto.',
        tags: ['spring boot', 'rest', 'injeção de dependência'],
        resources: [
          doc(
            'Spring Boot: documentação oficial',
            'https://docs.spring.io/spring-boot/index.html',
          ),
          doc(
            'Spring: guia de serviço REST',
            'https://spring.io/guides/gs/rest-service',
          ),
        ],
      },
      {
        id: '08-spring-data-jpa-flyway',
        code: '08.4',
        title: 'Spring Data JPA, Hibernate e Flyway',
        side: 'left',
        level: 'pleno',
        summary:
          'Mapear entidades com JPA e Hibernate, consultar com repositórios do Spring Data e versionar o schema com migrations do Flyway. O júnior faz CRUD com repositórios prontos; o pleno evita o problema N+1, controla transações e lazy loading e escreve migrations seguras para produção.',
        tags: ['spring data', 'jpa', 'hibernate', 'flyway'],
        resources: [
          doc(
            'Spring Data JPA: documentação oficial',
            'https://docs.spring.io/spring-data/jpa/reference/',
          ),
        ],
      },
      {
        id: '08-bean-validation-erros',
        code: '08.5',
        title: 'Bean Validation e tratamento de erros',
        side: 'right',
        level: 'jr',
        summary:
          'Validar a entrada com anotações como @NotNull e @Size e padronizar as respostas de erro com @RestControllerAdvice. Vagas cobram porque é a primeira barreira contra dados inválidos, e um erro bem formatado poupa tempo de quem integra com a API.',
        tags: ['bean validation', 'erros', 'spring boot'],
        resources: [
          doc(
            'Jakarta Bean Validation: site oficial',
            'https://beanvalidation.org/',
          ),
        ],
      },
      {
        id: '08-junit-mockito-testcontainers',
        code: '08.6',
        title: 'Testes com JUnit 5, Mockito e Testcontainers',
        side: 'right',
        level: 'pleno',
        summary:
          'Escrever testes unitários com JUnit 5 e Mockito e testes de integração contra um Postgres real com Testcontainers. O júnior testa classes isoladas com mocks; o pleno cobre repositórios, migrations e endpoints de ponta a ponta e mantém a suíte rápida no CI.',
        tags: ['junit', 'mockito', 'testcontainers'],
        resources: [
          doc(
            'JUnit 5: guia do usuário',
            'https://junit.org/junit5/docs/current/user-guide/',
          ),
          doc('Mockito: site oficial', 'https://site.mockito.org/'),
          doc('Testcontainers para Java', 'https://java.testcontainers.org/'),
        ],
      },
      {
        id: '08-spring-security-jwt',
        code: '08.7',
        title: 'Spring Security e JWT',
        side: 'right',
        level: 'pleno',
        summary:
          'Proteger a API com a cadeia de filtros do Spring Security, autenticação stateless com JWT e regras de acesso por papel. Do júnior se espera usar a configuração que já existe; do pleno, montar o fluxo de autenticação, tratar expiração e revogação de tokens e evitar brechas de configuração.',
        tags: ['spring security', 'jwt', 'auth'],
        resources: [
          doc(
            'Spring Security: documentação oficial',
            'https://docs.spring.io/spring-security/reference/index.html',
          ),
        ],
      },
      {
        id: '08-spring-mensageria-microsservicos',
        code: '08.8',
        title: 'Spring com mensageria (RabbitMQ e Kafka) e microsserviços',
        side: 'right',
        level: 'senior',
        summary:
          'Integrar serviços Spring por filas e eventos com Spring AMQP e Spring for Apache Kafka e dividir o sistema em microsserviços. O pleno publica e consome mensagens; o sênior desenha a comunicação entre os serviços, garante idempotência e consistência e decide quando a divisão compensa o custo.',
        tags: ['spring', 'rabbitmq', 'kafka', 'microsserviços'],
        resources: [
          doc(
            'Spring AMQP: documentação oficial',
            'https://docs.spring.io/spring-amqp/reference/',
          ),
          doc(
            'Spring for Apache Kafka: documentação oficial',
            'https://docs.spring.io/spring-kafka/reference/',
          ),
        ],
      },
    ],
    project: {
      title: 'API de pagamentos',
      summary:
        'API REST em Spring Boot 3 que registra pagamentos no PostgreSQL, com um endpoint idempotente para que a mesma requisição repetida nunca cobre duas vezes. Tem autenticação JWT, documentação OpenAPI e testes de integração com Testcontainers.',
      requirements: [
        'Spring Boot 3 com PostgreSQL e migrations versionadas no Flyway',
        'Autenticação JWT com Spring Security',
        'Endpoint de pagamento idempotente pelo header Idempotency-Key',
        'Documentação OpenAPI cobrindo todas as rotas',
        'Testes com JUnit 5 e Testcontainers, com cobertura ≥ 70%',
        'Dockerfile para rodar a API em container',
      ],
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'PostgreSQL',
        'Flyway',
        'JUnit 5',
        'Testcontainers',
        'Docker',
      ],
      deliverable,
    },
  },
  {
    number: '09',
    slug: 'python-backend',
    title: 'PYTHON BACKEND',
    summary:
      'Python para APIs e para o ecossistema de IA, com FastAPI, tipagem, ORM e testes.',
    tone: 'green',
    quarter: 'Q3',
    priority: 'alto',
    resources: [
      alura(
        'Alura: FastAPI e Python: construindo APIs com autenticação, banco de dados e deploy',
        'https://www.alura.com.br/curso-online-api-rest-fastapi-bancodedados-python-web',
      ),
      doc('FastAPI: documentação oficial', 'https://fastapi.tiangolo.com'),
      doc('pytest: documentação oficial', 'https://docs.pytest.org'),
    ],
    topics: [
      {
        id: '09-python-moderno',
        code: '09.1',
        title: 'Python moderno: tipagem e async',
        side: 'left',
        level: 'jr',
        summary:
          'Usar type hints, dataclasses e async/await com asyncio para escrever Python legível e checado por ferramentas como o mypy. A maior parte do código de IA e de dados é Python, e as vagas esperam código tipado, não scripts soltos.',
        tags: ['python', 'tipagem', 'async'],
        resources: [
          doc(
            'Python: módulo typing',
            'https://docs.python.org/3/library/typing.html',
          ),
          doc(
            'Python: asyncio',
            'https://docs.python.org/3/library/asyncio.html',
          ),
        ],
      },
      {
        id: '09-fastapi',
        code: '09.2',
        title: 'FastAPI',
        side: 'left',
        level: 'jr',
        summary:
          'Criar APIs com rotas tipadas, injeção de dependência e documentação OpenAPI gerada automaticamente. É o framework Python que mais aparece nas vagas de backend e de IA, porque é rápido de escrever e já nasce documentado.',
        tags: ['python', 'fastapi', 'api'],
        resources: [
          doc('FastAPI: tutorial', 'https://fastapi.tiangolo.com/tutorial/'),
        ],
      },
      {
        id: '09-pydantic',
        code: '09.3',
        title: 'Pydantic',
        side: 'left',
        level: 'jr',
        summary:
          'Validar e converter dados de entrada, configurações e respostas com modelos tipados. É o equivalente ao Zod no mundo Python e a base do FastAPI e de muitas bibliotecas de LLM.',
        tags: ['python', 'pydantic', 'validação'],
        resources: [
          doc(
            'Pydantic: documentação oficial',
            'https://docs.pydantic.dev/latest/',
          ),
        ],
      },
      {
        id: '09-sqlalchemy-alembic',
        code: '09.4',
        title: 'SQLAlchemy e Alembic',
        side: 'right',
        level: 'pleno',
        summary:
          'Mapear tabelas com o ORM do SQLAlchemy, controlar sessões e transações e versionar o schema com migrations do Alembic. O júnior faz consultas simples com o modelo pronto; o pleno evita o problema N+1, gerencia sessões assíncronas e escreve migrations seguras para produção.',
        tags: ['python', 'sqlalchemy', 'alembic', 'orm'],
        resources: [
          doc(
            'SQLAlchemy: documentação oficial',
            'https://docs.sqlalchemy.org/en/20/',
          ),
          doc(
            'Alembic: documentação oficial',
            'https://alembic.sqlalchemy.org/en/latest/',
          ),
        ],
      },
      {
        id: '09-pytest',
        code: '09.5',
        title: 'pytest',
        side: 'right',
        level: 'jr',
        summary:
          'Escrever testes com fixtures, parametrização e mocks, medindo a cobertura com pytest-cov. Projetos Python sérios exigem testes no PR, e é comum o desafio técnico ser avaliado pela qualidade deles.',
        tags: ['python', 'pytest', 'testes'],
        resources: [
          doc(
            'pytest: como usar fixtures',
            'https://docs.pytest.org/en/stable/how-to/fixtures.html',
          ),
        ],
      },
      {
        id: '09-uv-empacotamento-docker',
        code: '09.6',
        title: 'uv, empacotamento e Docker',
        side: 'right',
        level: 'jr',
        summary:
          'Gerenciar a versão do Python, as dependências e o lockfile com uv e empacotar a aplicação numa imagem Docker enxuta. Ambiente reproduzível evita conflito de dependências e é pré-requisito para rodar no CI e em produção.',
        tags: ['python', 'uv', 'docker'],
        resources: [
          doc('uv: documentação oficial', 'https://docs.astral.sh/uv/'),
          doc(
            'FastAPI: deploy com Docker',
            'https://fastapi.tiangolo.com/deployment/docker/',
          ),
        ],
      },
    ],
    project: {
      title: 'API de cotações',
      summary:
        'API em FastAPI que consome uma API pública de câmbio, guarda o histórico no Postgres com SQLAlchemy e cacheia as respostas. Tem testes com pytest e roda inteira em Docker.',
      requirements: [
        'Histórico de cotações salvo no Postgres com migrations do Alembic',
        'Cache das respostas da API externa com TTL',
        'Modelos Pydantic em todas as entradas e saídas, com documentação OpenAPI',
        'Cobertura de testes ≥ 70% com pytest',
        'docker compose up sobe API e Postgres sem passos manuais',
        'Dependências travadas com uv.lock',
      ],
      stack: [
        'Python',
        'FastAPI',
        'Pydantic',
        'SQLAlchemy',
        'Alembic',
        'PostgreSQL',
        'pytest',
        'Docker',
      ],
      deliverable,
    },
  },
  {
    number: '10',
    slug: 'ia-aplicada-llms-rag',
    title: 'IA APLICADA: LLMS E RAG',
    summary:
      'Integrar modelos de linguagem a produtos reais: saída estruturada, busca semântica sobre documentos próprios e avaliação contínua da qualidade.',
    tone: 'violet',
    quarter: 'Q3',
    priority: 'alto',
    resources: [
      alura(
        'Alura: Arquiteturas RAG com LLMs: embeddings, busca semântica e criação de agentes com LangChain',
        'https://www.alura.com.br/curso-online-langchain-chatbots-rag',
      ),
      doc(
        'Gemini API: documentação oficial',
        'https://ai.google.dev/gemini-api/docs',
      ),
      {
        label: 'DeepLearning.AI: cursos curtos',
        url: 'https://www.deeplearning.ai/short-courses/',
        kind: 'course',
        price: 'Grátis',
      },
    ],
    topics: [
      {
        id: '10-tokens-contexto-custo',
        code: '10.1',
        title: 'Tokens, contexto e custo',
        side: 'left',
        level: 'jr',
        summary:
          'Entender como o texto vira tokens, o limite da janela de contexto e como entrada e saída são cobradas. Toda feature com LLM tem custo por chamada, e a vaga espera que você estime esse custo antes de colocar algo em produção.',
        tags: ['llm', 'tokens', 'custo'],
        resources: [
          doc(
            'Gemini API: entendendo tokens',
            'https://ai.google.dev/gemini-api/docs/tokens',
          ),
        ],
      },
      {
        id: '10-prompting-structured-output',
        code: '10.2',
        title: 'Prompting e structured output (Zod/Pydantic)',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever instruções claras, com exemplos, e exigir que o modelo responda num JSON validado por um schema Zod ou Pydantic. Sem saída estruturada, a resposta do modelo não pode ser usada com segurança pelo resto do código.',
        tags: ['llm', 'prompting', 'structured output'],
        resources: [
          doc(
            'Gemini API: saída estruturada',
            'https://ai.google.dev/gemini-api/docs/structured-output',
          ),
          doc(
            'Gemini API: estratégias de prompt',
            'https://ai.google.dev/gemini-api/docs/prompting-strategies',
          ),
        ],
      },
      {
        id: '10-embeddings',
        code: '10.3',
        title: 'Embeddings',
        side: 'left',
        level: 'jr',
        summary:
          'Transformar textos em vetores que deixam significados parecidos próximos e comparar por similaridade. É o que permite buscar por sentido em vez de palavra exata, base de RAG, recomendação e deduplicação.',
        tags: ['embeddings', 'vetores', 'busca semântica'],
        resources: [
          doc(
            'Gemini API: embeddings',
            'https://ai.google.dev/gemini-api/docs/embeddings',
          ),
        ],
      },
      {
        id: '10-vector-databases-pgvector',
        code: '10.4',
        title: 'Vector databases e pgvector',
        side: 'left',
        level: 'pleno',
        summary:
          'Guardar embeddings e buscar os vizinhos mais próximos com índices como HNSW, num banco vetorial dedicado ou no Postgres com pgvector. O júnior usa uma busca vetorial pronta; o pleno escolhe o índice, equilibra precisão e latência e mantém os vetores sincronizados com os dados de origem.',
        tags: ['pgvector', 'vector database', 'postgres'],
        resources: [
          doc(
            'pgvector: repositório oficial',
            'https://github.com/pgvector/pgvector',
          ),
        ],
      },
      {
        id: '10-chunking-busca-hibrida',
        code: '10.5',
        title: 'Chunking e busca híbrida',
        side: 'right',
        level: 'pleno',
        summary:
          'Dividir documentos em trechos com tamanho e sobreposição adequados e combinar busca vetorial com busca por palavra-chave. Do júnior se espera montar o pipeline básico; do pleno, medir qual estratégia de chunking e de fusão de resultados recupera o trecho certo.',
        tags: ['rag', 'chunking', 'busca híbrida'],
        resources: [
          doc(
            'PostgreSQL: busca textual',
            'https://www.postgresql.org/docs/current/textsearch.html',
          ),
        ],
      },
      {
        id: '10-reranking-citacoes',
        code: '10.6',
        title: 'Reranking e citações',
        side: 'right',
        level: 'pleno',
        summary:
          'Reordenar os trechos recuperados com um modelo de reranking e fazer a resposta citar de onde veio cada informação. O júnior entrega uma resposta que parece certa; o pleno garante que ela seja verificável e reduz alucinação mostrando a fonte.',
        tags: ['rag', 'reranking', 'citações'],
        resources: [],
      },
      {
        id: '10-evals-golden-set',
        code: '10.7',
        title: 'Evals: golden set e LLM-as-judge',
        side: 'right',
        level: 'pleno',
        summary:
          'Montar um conjunto de perguntas com respostas esperadas e medir a qualidade com métricas automáticas e com um modelo avaliador. Do júnior se espera testar alguns casos à mão; do pleno, provar com números que uma mudança de prompt ou de modelo melhorou o sistema.',
        tags: ['evals', 'golden set', 'llm-as-judge'],
        resources: [],
      },
      {
        id: '10-evals-ci',
        code: '10.8',
        title: 'Evals no CI',
        side: 'right',
        level: 'pleno',
        summary:
          'Rodar o golden set a cada Pull Request e bloquear o merge quando a qualidade cair abaixo de um limite. O júnior roda a avaliação quando lembra; o pleno a transforma em teste de regressão, como qualquer outro teste automatizado.',
        tags: ['evals', 'ci', 'regressão'],
        resources: [
          doc(
            'GitHub Actions: documentação oficial',
            'https://docs.github.com/actions',
          ),
        ],
      },
    ],
    project: {
      title: 'Assistente de documentação',
      summary:
        'API em Python com FastAPI que responde perguntas sobre a documentação de uma biblioteca open source usando RAG, com busca híbrida e citações. A qualidade é medida por um golden set de 30 perguntas avaliado no CI.',
      requirements: [
        'Ingestão da documentação com chunking e embeddings guardados no pgvector',
        'Busca híbrida (vetorial + palavra-chave) com reranking dos trechos',
        'Toda resposta cita os trechos usados, com link para a fonte',
        'Saída estruturada validada por Pydantic',
        'Golden set de 30 perguntas avaliado no CI, bloqueando o merge se a nota cair',
        'Custo médio por pergunta documentado no README',
      ],
      stack: [
        'Python',
        'FastAPI',
        'Pydantic',
        'PostgreSQL',
        'pgvector',
        'Gemini API',
        'GitHub Actions',
      ],
      deliverable,
    },
  },
  {
    number: '11',
    slug: 'agentes-de-ia',
    title: 'AGENTES DE IA',
    summary:
      'Sistemas em que o modelo decide quais ferramentas usar, com estado, aprovação humana, segurança e avaliação.',
    tone: 'amber',
    quarter: 'Q4',
    priority: 'diferencial',
    resources: [
      alura(
        'Alura: Protocolos e arquitetura para construção de agentes: MCP, A2A, AG-UI e Backend for Agents (BFA)',
        'https://www.alura.com.br/curso-online-protocolos-agentes-inteligentes',
      ),
      doc(
        'Model Context Protocol: documentação oficial',
        'https://modelcontextprotocol.io',
      ),
      doc(
        'LangGraph: documentação oficial',
        'https://langchain-ai.github.io/langgraph/',
      ),
    ],
    topics: [
      {
        id: '11-tool-calling',
        code: '11.1',
        title: 'Tool calling',
        side: 'left',
        level: 'pleno',
        summary:
          'Descrever funções com schema para que o modelo escolha qual chamar e com quais argumentos, e devolver o resultado para ele continuar. O júnior integra uma chamada simples ao modelo; o pleno define ferramentas seguras, valida os argumentos e trata erros e chamadas repetidas.',
        tags: ['agentes', 'tool calling', 'llm'],
        resources: [
          doc(
            'Gemini API: function calling',
            'https://ai.google.dev/gemini-api/docs/function-calling',
          ),
        ],
      },
      {
        id: '11-agentes-multiagente',
        code: '11.2',
        title: 'Agentes e multiagente',
        side: 'left',
        level: 'pleno',
        summary:
          'Montar o ciclo em que o modelo planeja, usa ferramentas e observa o resultado, e dividir tarefas grandes entre agentes especializados. Do pleno se espera saber quando um fluxo fixo resolve melhor que um agente e limitar passos, custo e tempo de execução.',
        tags: ['agentes', 'multiagente', 'orquestração'],
        resources: [],
      },
      {
        id: '11-langgraph',
        code: '11.3',
        title: 'LangGraph: estado, checkpoint e human-in-the-loop',
        side: 'left',
        level: 'pleno',
        summary:
          'Modelar o agente como um grafo com estado, salvar checkpoints para retomar após falha e pausar para aprovação humana antes de ações sensíveis. O júnior roda o exemplo do tutorial; o pleno desenha o grafo, persiste o estado e garante que nenhuma ação irreversível aconteça sem revisão.',
        tags: ['langgraph', 'checkpoint', 'human-in-the-loop'],
        resources: [
          doc(
            'LangGraph: documentação oficial',
            'https://langchain-ai.github.io/langgraph/',
          ),
        ],
      },
      {
        id: '11-mcp',
        code: '11.4',
        title: 'MCP: servidor e cliente',
        side: 'left',
        level: 'pleno',
        summary:
          'Expor ferramentas e dados para qualquer modelo pelo Model Context Protocol, escrevendo servidores e conectando clientes. O júnior usa servidores prontos; o pleno cria o próprio servidor, define permissões e versiona as ferramentas como uma API.',
        tags: ['mcp', 'agentes', 'integração'],
        resources: [
          doc(
            'Model Context Protocol: documentação oficial',
            'https://modelcontextprotocol.io',
          ),
        ],
      },
      {
        id: '11-guardrails-prompt-injection',
        code: '11.5',
        title: 'Guardrails e prompt injection',
        side: 'right',
        level: 'pleno',
        summary:
          'Proteger o agente contra instruções maliciosas escondidas em documentos, e-mails ou páginas, e validar entradas e saídas. Do júnior se espera não executar conteúdo externo às cegas; do pleno, tratar tudo o que vem de fora como não confiável e limitar o que cada ferramenta pode fazer.',
        tags: ['segurança', 'guardrails', 'prompt injection'],
        resources: [
          doc(
            'OWASP Top 10 para aplicações com LLM',
            'https://genai.owasp.org/llm-top-10/',
          ),
        ],
      },
      {
        id: '11-observabilidade-llm',
        code: '11.6',
        title: 'Observabilidade de LLM: traces e custo de tokens',
        side: 'right',
        level: 'pleno',
        summary:
          'Registrar cada passo do agente em traces, com prompt, ferramentas chamadas, latência e tokens gastos. O júnior olha os logs quando algo quebra; o pleno acompanha custo e qualidade por execução e acha a etapa que está encarecendo ou errando.',
        tags: ['observabilidade', 'traces', 'custo'],
        resources: [
          doc(
            'OpenTelemetry: convenções semânticas para IA generativa',
            'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
          ),
        ],
      },
      {
        id: '11-agentes-producao',
        code: '11.7',
        title: 'Agentes em produção: limites, custo e fallback',
        side: 'right',
        level: 'senior',
        summary:
          'Rodar agentes em produção com limite de passos, tempo e gasto por execução e com fallback para um modelo mais barato ou para um fluxo fixo quando algo falha. Júnior e pleno fazem o agente funcionar; o sênior garante custo previsível, faz o produto degradar sem quebrar quando o modelo falha e mantém um jeito seguro de desligar o agente.',
        tags: ['agentes', 'produção', 'custo', 'fallback'],
        resources: [],
      },
      {
        id: '11-avaliacao-agentes',
        code: '11.8',
        title: 'Avaliação sistemática de agentes',
        side: 'right',
        level: 'senior',
        summary:
          'Medir taxa de sucesso, número de passos, custo e segurança de agentes em cenários repetíveis, comparando versões de prompt e de modelo. O pleno avalia respostas isoladas; o sênior define a estratégia de avaliação do produto e decide com dados quando uma versão pode ir para produção.',
        tags: ['evals', 'agentes', 'qualidade'],
        resources: [],
      },
    ],
    project: {
      title: 'Agente de triagem de tickets',
      summary:
        'Agente em LangGraph que classifica tickets de suporte, usa ferramentas de um servidor MCP próprio e pede aprovação humana antes de ações sensíveis. Cada execução gera traces com custo, e evals comparam 2 versões de prompt.',
      requirements: [
        'Aprovação humana obrigatória antes de ações sensíveis (fechar, reembolsar, escalar)',
        'Checkpoint do estado com retomada após falha no meio da execução',
        'Servidor MCP próprio expondo as ferramentas do agente',
        'Traces de cada execução com tokens gastos e custo',
        'Testes com tentativas de prompt injection documentadas',
        'Evals comparando 2 versões de prompt, com o resultado no README',
      ],
      stack: [
        'Python',
        'LangGraph',
        'MCP',
        'FastAPI',
        'PostgreSQL',
        'OpenTelemetry',
      ],
      deliverable,
    },
  },
  {
    number: '12',
    slug: 'algoritmos-system-design',
    title: 'ALGORITMOS E SYSTEM DESIGN',
    summary:
      'Os tópicos de algoritmos são praticados desde a parte 02, na trilha contínua de 2 a 3 problemas por semana; system design fica para o fim, quando você já construiu sistemas de verdade.',
    tone: 'blue',
    quarter: 'Q1',
    priority: 'alto',
    resources: [
      alura(
        'Alura: Node.js: dominando filas, pilhas e estruturas de dados',
        'https://www.alura.com.br/curso-online-javascript-nodejs-dominando-filas-pilhas-estrutura-de-dados',
      ),
      {
        label: 'NeetCode: problemas por padrão',
        url: 'https://neetcode.io',
        kind: 'tool',
        price: 'Grátis',
      },
      doc(
        'System Design Primer',
        'https://github.com/donnemartin/system-design-primer',
      ),
      {
        label: 'CS50 (Harvard)',
        url: 'https://cs50.harvard.edu',
        kind: 'course',
        price: 'Grátis',
      },
    ],
    topics: [
      {
        id: '12-arrays-hash-two-pointers',
        code: '12.1',
        title: 'Arrays, hash maps e two pointers',
        side: 'left',
        level: 'jr',
        summary:
          'Resolver problemas de busca e contagem em tempo linear com hash maps e técnicas como two pointers e sliding window. São os padrões mais frequentes em testes técnicos de júnior, e reconhecê-los rápido economiza metade do tempo da entrevista.',
        tags: ['algoritmos', 'arrays', 'hash map'],
        resources: [
          doc(
            'MDN: Map',
            'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
          ),
        ],
      },
      {
        id: '12-pilhas-filas-arvores',
        code: '12.2',
        title: 'Pilhas, filas e árvores',
        side: 'left',
        level: 'jr',
        summary:
          'Usar pilhas e filas no lugar certo e percorrer árvores binárias e de busca com recursão. Aparecem em entrevista e no dia a dia, de desfazer ações num editor a navegar estruturas como o DOM.',
        tags: ['estruturas de dados', 'árvores', 'recursão'],
        resources: [],
      },
      {
        id: '12-grafos-bfs-dfs',
        code: '12.3',
        title: 'Grafos, BFS e DFS',
        side: 'left',
        level: 'jr',
        summary:
          'Representar relações como grafos e percorrê-los em largura ou em profundidade para achar caminhos e componentes. Mapas, redes sociais e dependências entre pacotes são grafos, e o tema cai com frequência em entrevistas.',
        tags: ['grafos', 'bfs', 'dfs'],
        resources: [],
      },
      {
        id: '12-programacao-dinamica',
        code: '12.4',
        title: 'Programação dinâmica',
        side: 'left',
        level: 'pleno',
        summary:
          'Quebrar problemas em subproblemas que se repetem e guardar os resultados com memoização ou tabela. Do júnior se espera reconhecer o padrão; no pleno, entrevistas de empresas maiores pedem que você derive a recorrência e otimize a memória.',
        tags: ['algoritmos', 'programação dinâmica'],
        resources: [],
      },
      {
        id: '12-system-design-cache-filas-lb',
        code: '12.5',
        title: 'System design: cache, filas e load balancer',
        side: 'right',
        level: 'pleno',
        summary:
          'Desenhar um sistema a partir dos requisitos, usando balanceador de carga, cache e filas para atender mais usuários. Raramente cobrado do júnior, é etapa obrigatória na entrevista de pleno, onde se avalia a justificativa de cada escolha.',
        tags: ['system design', 'cache', 'load balancer'],
        resources: [],
      },
      {
        id: '12-escala-de-dados',
        code: '12.6',
        title: 'Escala de dados: replicação, sharding e CAP',
        side: 'right',
        level: 'senior',
        summary:
          'Replicar dados para leitura e disponibilidade, particionar com sharding e escolher entre consistência e disponibilidade quando a rede falha. O pleno conhece os conceitos; o sênior decide a estratégia de dados de um sistema e explica as consequências de cada trade-off.',
        tags: ['escala', 'replicação', 'sharding', 'cap'],
        resources: [
          doc(
            'PostgreSQL: alta disponibilidade e replicação',
            'https://www.postgresql.org/docs/current/high-availability.html',
          ),
        ],
      },
      {
        id: '12-entrevistas-simuladas-ingles',
        code: '12.7',
        title: 'Entrevistas técnicas e simuladas em inglês',
        side: 'right',
        level: 'jr',
        summary:
          'Pensar em voz alta, fazer perguntas sobre o problema e propor uma solução simples antes de otimizar, treinando com entrevistas simuladas, também em inglês. Entrevistadores avaliam o processo tanto quanto a resposta, e vagas remotas e internacionais fazem a etapa técnica inteira em inglês.',
        tags: ['entrevista', 'comunicação', 'inglês'],
        resources: [],
      },
      {
        id: '12-system-design-casos-classicos',
        code: '12.8',
        title: 'System design: casos clássicos (encurtador, feed e chat)',
        side: 'right',
        level: 'senior',
        summary:
          'Desenhar de ponta a ponta os casos que mais caem em entrevista: encurtador de URLs, feed de rede social e chat em tempo real, com estimativa de carga e trade-offs. O pleno chega a um desenho que funciona; o sênior conduz a conversa, aponta os gargalos antes do entrevistador e justifica cada escolha de dados, cache e mensageria.',
        tags: ['system design', 'entrevista', 'arquitetura'],
        resources: [],
      },
    ],
    project: {
      title: 'Repo de entrevistas',
      summary:
        'Cem problemas resolvidos em TypeScript, cada um com testes e análise de complexidade de tempo e espaço. Inclui 3 system designs documentados: encurtador de URLs, feed de rede social e chat.',
      requirements: [
        '100 problemas resolvidos em TypeScript, organizados por padrão',
        'Cada solução com testes e complexidade de tempo e espaço comentada',
        '3 system designs documentados: encurtador de URLs, feed de rede social e chat',
        'Cada design com diagrama, estimativa de carga e trade-offs explicados',
        'Testes rodando no CI a cada push',
      ],
      stack: ['TypeScript', 'Vitest', 'GitHub Actions', 'Mermaid'],
      deliverable,
    },
  },
  {
    number: '13',
    slug: 'engenharia-de-software-carreira',
    title: 'ENGENHARIA DE SOFTWARE E CARREIRA',
    summary:
      'Prática contínua de design de código, trabalho em time e carreira, do Clean Code às candidaturas para vagas pleno.',
    tone: 'red',
    quarter: 'Q4',
    priority: 'alto',
    resources: [
      alura(
        'Alura: Padrões de projeto com TypeScript: aprimorando uma API com arquitetura limpa',
        'https://www.alura.com.br/curso-online-padroes-projeto-typescript-api-arquitetura-limpa',
      ),
      doc(
        'Refactoring.Guru: design patterns',
        'https://refactoring.guru/pt-br/design-patterns',
      ),
      doc('Scrum Guides', 'https://scrumguides.org'),
      {
        label: 'EF SET: teste de inglês',
        url: 'https://www.efset.org',
        kind: 'tool',
        price: 'Grátis',
      },
    ],
    topics: [
      {
        id: '13-clean-code-solid',
        code: '13.1',
        title: 'Clean Code e SOLID',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever funções pequenas, nomes claros e classes com uma única responsabilidade, seguindo os princípios SOLID. É o vocabulário das revisões de código e aparece em entrevistas desde a vaga júnior.',
        tags: ['clean code', 'solid', 'boas práticas'],
        resources: [],
      },
      {
        id: '13-design-patterns',
        code: '13.2',
        title: 'Design Patterns (Strategy, Factory, Repository, Adapter)',
        side: 'left',
        level: 'jr',
        summary:
          'Aplicar padrões consagrados para trocar comportamento, criar objetos, isolar o acesso a dados e integrar APIs externas. Frameworks como o NestJS usam esses padrões o tempo todo, e reconhecê-los torna o código alheio muito mais fácil de ler.',
        tags: ['design patterns', 'arquitetura'],
        resources: [
          doc(
            'Refactoring.Guru: Strategy',
            'https://refactoring.guru/pt-br/design-patterns/strategy',
          ),
          doc(
            'Refactoring.Guru: Adapter',
            'https://refactoring.guru/pt-br/design-patterns/adapter',
          ),
        ],
      },
      {
        id: '13-clean-architecture-ddd',
        code: '13.3',
        title: 'Clean Architecture e DDD',
        side: 'left',
        level: 'pleno',
        summary:
          'Isolar o domínio de frameworks e banco e modelar o negócio com entidades, agregados e linguagem ubíqua. O júnior segue a estrutura do projeto; o pleno define as camadas e as fronteiras de contexto e sabe quando essa estrutura é exagero.',
        tags: ['clean architecture', 'ddd', 'domínio'],
        resources: [],
      },
      {
        id: '13-adrs-trade-offs',
        code: '13.4',
        title: 'ADRs e trade-offs técnicos',
        side: 'left',
        level: 'pleno',
        summary:
          'Registrar decisões de arquitetura com contexto, alternativas e consequências em documentos curtos, versionados no repositório. O júnior lê as decisões já tomadas; do pleno se espera justificar as próprias escolhas por escrito para que o time entenda o porquê meses depois.',
        tags: ['adr', 'arquitetura', 'documentação'],
        resources: [
          doc('ADR: Architecture Decision Records', 'https://adr.github.io'),
        ],
      },
      {
        id: '13-agil-code-review',
        code: '13.5',
        title: 'Ágil e code review',
        side: 'right',
        level: 'pleno',
        summary:
          'Participar dos rituais ágeis e revisar código com comentários úteis e objetivos. O júnior recebe revisão; do pleno se espera revisar com critério, destravar o time e manter a entrega previsível.',
        tags: ['ágil', 'code review'],
        resources: [
          doc('Scrum Guide', 'https://scrumguides.org/scrum-guide.html'),
          doc(
            'Google: práticas de code review',
            'https://google.github.io/eng-practices/review/',
          ),
        ],
      },
      {
        id: '13-lideranca-mentoria-produto',
        code: '13.6',
        title: 'Liderança técnica, mentoria e produto',
        side: 'right',
        level: 'senior',
        summary:
          'Conduzir as decisões técnicas do time, mentorar quem está chegando e entender o problema do cliente antes de escrever código, negociando escopo com produto. Júnior e pleno executam o que foi definido; o sênior participa da definição, forma outras pessoas e corta o que não gera valor.',
        tags: ['liderança', 'mentoria', 'produto'],
        resources: [],
      },
      {
        id: '13-ingles-c1',
        code: '13.7',
        title: 'Inglês técnico rumo ao C1 (EF SET)',
        side: 'right',
        level: 'jr',
        summary:
          'Estudar inglês todos os dias e medir o progresso com o EF SET até chegar ao nível C1. Vagas remotas e contratos internacionais pagam mais e fazem a entrevista inteira em inglês.',
        tags: ['inglês', 'carreira', 'ef set'],
        resources: [],
      },
      {
        id: '13-curriculo-linkedin-portfolio',
        code: '13.8',
        title: 'Currículo, LinkedIn e portfólio no GitHub',
        side: 'right',
        level: 'jr',
        summary:
          'Manter currículo e LinkedIn em português e inglês e um GitHub com projetos bem documentados fixados no perfil. É o que o recrutador vê antes de qualquer conversa, e um portfólio com deploy e README claro passa na triagem. Comece depois da parte 04, para se candidatar a vagas júnior cedo.',
        tags: ['carreira', 'currículo', 'portfólio'],
        resources: [],
      },
    ],
    project: {
      title: 'Sistema de reservas com Clean Architecture',
      summary:
        'API em TypeScript com o domínio isolado de frameworks, 3 design patterns aplicados e explicados e 3 ADRs. Todo o trabalho entra por PRs com descrição pensada para o code review, e o README é escrito em inglês.',
      requirements: [
        'Domínio sem nenhuma dependência de framework ou banco',
        '3 design patterns aplicados e explicados no README',
        '3 ADRs versionados no repositório',
        'Toda mudança entra por PR com descrição pensada para o code review',
        'README em inglês',
        'Cobertura de testes do domínio ≥ 80%',
      ],
      stack: ['TypeScript', 'NestJS', 'PostgreSQL', 'Vitest'],
      deliverable,
    },
  },
];

/** Prática de algoritmos que corre em paralelo às partes, da 02 à 12. */
export const continuousTrack: ContinuousTrack = {
  title: 'Trilha contínua de algoritmos',
  summary:
    '2 a 3 problemas por semana, da parte 02 à 12: começa com arrays e hash maps e termina em grafos e programação dinâmica.',
  fromPart: '02',
  toPart: '12',
  url: 'https://neetcode.io/practice',
};
