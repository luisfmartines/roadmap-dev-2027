import type { Part, Resource } from '@/lib/schema';

const roadmap: Resource = {
  label: 'roadmap.sh: trilhas para desenvolvedores',
  url: 'https://roadmap.sh',
  kind: 'tool',
  price: 'Grátis',
};
const typescriptDocs: Resource = {
  label: 'TypeScript: documentação oficial',
  url: 'https://www.typescriptlang.org/docs/',
  kind: 'doc',
  price: 'Grátis',
};
const fullStackOpen: Resource = {
  label: 'Full Stack Open (Universidade de Helsinque)',
  url: 'https://fullstackopen.com/',
  kind: 'course',
  price: 'Grátis',
};
const reactDocs: Resource = {
  label: 'React: documentação oficial',
  url: 'https://react.dev',
  kind: 'doc',
  price: 'Grátis',
};
const aluraReact: Resource = {
  label: 'Alura: cursos de React',
  url: 'https://www.alura.com.br/cursos-online-front-end/reactjs',
  kind: 'alura',
  price: 'Alura · incluso',
};
const aluraNest: Resource = {
  label: 'Alura: API REST com NestJS e TypeScript',
  url: 'https://www.alura.com.br/curso-online-nestjs-api-rest-typescript',
  kind: 'alura',
  price: 'Alura · incluso',
};
const nestDocs: Resource = {
  label: 'NestJS: documentação oficial',
  url: 'https://docs.nestjs.com',
  kind: 'doc',
  price: 'Grátis',
};
const aluraData: Resource = {
  label: 'Alura: cursos de dados',
  url: 'https://www.alura.com.br/cursos-online-dados',
  kind: 'alura',
  price: 'Alura · incluso',
};
const postgresDocs: Resource = {
  label: 'PostgreSQL: documentação oficial',
  url: 'https://www.postgresql.org/docs/',
  kind: 'doc',
  price: 'Grátis',
};
const prismaDocs: Resource = {
  label: 'Prisma: documentação oficial',
  url: 'https://www.prisma.io/docs',
  kind: 'doc',
  price: 'Grátis',
};
const aluraTesting: Resource = {
  label: 'Alura: primeiros testes com Jest e Testing Library',
  url: 'https://www.alura.com.br/curso-online-react-primeiros-testes-jest-testing-library',
  kind: 'alura',
  price: 'Alura · incluso',
};
const testingLibraryDocs: Resource = {
  label: 'Testing Library: documentação oficial',
  url: 'https://testing-library.com',
  kind: 'doc',
  price: 'Grátis',
};
const playwrightDocs: Resource = {
  label: 'Playwright: documentação oficial',
  url: 'https://playwright.dev',
  kind: 'doc',
  price: 'Grátis',
};
const aluraCiCd: Resource = {
  label: 'Alura: CI/CD, conceitos e práticas de pipeline',
  url: 'https://www.alura.com.br/curso-online-ci-cd-conceitos-e-praticas-de-pipeline',
  kind: 'alura',
  price: 'Alura · incluso',
};
const aluraDelivery: Resource = {
  label: 'Alura: entrega contínua com Docker e GitHub Actions (Python)',
  url: 'https://www.alura.com.br/curso-online-entrega-continua-docker-githubactions-python',
  kind: 'alura',
  price: 'Alura · incluso',
};
const dockerDocs: Resource = {
  label: 'Docker: documentação oficial',
  url: 'https://docs.docker.com',
  kind: 'doc',
  price: 'Grátis',
};
const actionsDocs: Resource = {
  label: 'GitHub Actions: documentação oficial',
  url: 'https://docs.github.com/actions',
  kind: 'doc',
  price: 'Grátis',
};

const aluraCloudPractitioner: Resource = {
  label: 'Alura: formação AWS Certified Cloud Practitioner',
  url: 'https://www.alura.com.br/formacao-aws-certified-cloud-practitioner',
  kind: 'alura',
  price: 'Alura · incluso',
};
const aluraContainersAws: Resource = {
  label: 'Alura: formação Containers na AWS',
  url: 'https://www.alura.com.br/formacao-containers-aws',
  kind: 'alura',
  price: 'Alura · incluso',
};
const skillBuilder: Resource = {
  label: 'AWS Skill Builder',
  url: 'https://skillbuilder.aws',
  kind: 'course',
  price: 'Grátis',
};
const aluraNext: Resource = {
  label: 'Alura: formação Next.js',
  url: 'https://cursos.alura.com.br/formacao-next-js',
  kind: 'alura',
  price: 'Alura · incluso',
};
const nextDocs: Resource = {
  label: 'Next.js: documentação oficial',
  url: 'https://nextjs.org/docs',
  kind: 'doc',
  price: 'Grátis',
};
const aluraAgents: Resource = {
  label: 'Alura: formação Criando Agentes de IA',
  url: 'https://www.alura.com.br/formacao-criando-agentes-ia',
  kind: 'alura',
  price: 'Alura · incluso',
};
const aluraAi: Resource = {
  label: 'Alura: cursos de Inteligência Artificial',
  url: 'https://www.alura.com.br/cursos-online-inteligencia-artificial',
  kind: 'alura',
  price: 'Alura · incluso',
};
const mcpDocs: Resource = {
  label: 'Model Context Protocol: documentação oficial',
  url: 'https://modelcontextprotocol.io',
  kind: 'doc',
  price: 'Grátis',
};
const deepLearningCourses: Resource = {
  label: 'DeepLearning.AI: short courses',
  url: 'https://www.deeplearning.ai/short-courses/',
  kind: 'course',
  price: 'Grátis',
};
const aluraMicroservices: Resource = {
  label: 'Alura: Node.js, migração de monolito para microsserviço',
  url: 'https://www.alura.com.br/curso-online-nodejs-migracao-monolito-para-microsservico',
  kind: 'alura',
  price: 'Alura · incluso',
};
const aluraCloud: Resource = {
  label: 'Alura: cursos de Cloud',
  url: 'https://www.alura.com.br/cursos-online-cloud',
  kind: 'alura',
  price: 'Alura · incluso',
};
const aluraDataStructures: Resource = {
  label: 'Alura: introdução a estruturas de dados (artigo)',
  url: 'https://www.alura.com.br/artigos/estruturas-de-dados-introducao',
  kind: 'doc',
  price: 'Grátis',
};
const neetCode: Resource = {
  label: 'NeetCode: trilha de problemas',
  url: 'https://neetcode.io',
  kind: 'course',
  price: 'Grátis',
};
const cs50: Resource = {
  label: 'CS50 (Universidade Harvard)',
  url: 'https://cs50.harvard.edu',
  kind: 'course',
  price: 'Grátis',
};
const threeDocs: Resource = {
  label: 'Three.js: documentação oficial',
  url: 'https://threejs.org/docs/',
  kind: 'doc',
  price: 'Grátis',
};
const r3fDocs: Resource = {
  label: 'React Three Fiber: documentação oficial',
  url: 'https://r3f.docs.pmnd.rs',
  kind: 'doc',
  price: 'Grátis',
};
const gsapDocs: Resource = {
  label: 'GSAP: documentação oficial',
  url: 'https://gsap.com/docs/',
  kind: 'doc',
  price: 'Grátis',
};
const efSet: Resource = {
  label: 'EF SET: teste de inglês com certificado',
  url: 'https://www.efset.org',
  kind: 'tool',
  price: 'Grátis',
};

const deliverable = 'Repositório + deploy + README com diagrama';

export const parts: Part[] = [
  {
    number: '00',
    slug: 'base-de-engenharia',
    title: 'BASE DE ENGENHARIA',
    summary:
      'Fundamentos que sustentam todo o resto: versionamento, lógica, TypeScript e boas práticas de código.',
    tone: 'navy',
    quarter: 'Q1',
    priority: 'crítico',
    topics: [
      {
        id: '00-git-pull-requests',
        code: '00.1',
        title: 'Git flow e Pull Requests',
        side: 'left',
        summary:
          'Fluxo de trabalho com branches, revisão de código e merge por Pull Request. As vagas cobram porque é assim que times entregam código sem quebrar a branch principal.',
        tags: ['git', 'github', 'code review'],
        resources: [roadmap, fullStackOpen],
      },
      {
        id: '00-conventional-commits',
        code: '00.2',
        title: 'Conventional Commits',
        side: 'left',
        summary:
          'Padrão de mensagens de commit com tipo, escopo e descrição. Times cobram porque deixa o histórico legível e permite gerar changelog e versão automaticamente.',
        tags: ['git', 'padronização'],
        resources: [roadmap],
      },
      {
        id: '00-logica-big-o',
        code: '00.3',
        title: 'Lógica e complexidade (Big-O)',
        side: 'left',
        summary:
          'Resolver problemas com algoritmos e estimar como tempo e memória crescem com a entrada. Aparece em testes técnicos e evita código que trava quando os dados aumentam.',
        tags: ['algoritmos', 'entrevista'],
        resources: [roadmap],
      },
      {
        id: '00-terminal-linux',
        code: '00.4',
        title: 'Terminal e Linux básico',
        side: 'left',
        summary:
          'Navegar em arquivos e gerenciar processos, permissões e variáveis de ambiente pela linha de comando. Servidores, containers e pipelines rodam em Linux, e as vagas esperam que você se vire neles.',
        tags: ['linux', 'shell'],
        resources: [roadmap, fullStackOpen],
      },
      {
        id: '00-typescript-estrito',
        code: '00.5',
        title: 'TypeScript estrito (strict, generics, narrowing)',
        side: 'right',
        summary:
          'Usar o modo strict, tipos genéricos e refinamento de tipos para o compilador apontar erros antes da execução. É a linguagem pedida em grande parte das vagas fullstack.',
        tags: ['typescript'],
        resources: [typescriptDocs, fullStackOpen],
      },
      {
        id: '00-zod-validacao',
        code: '00.6',
        title: 'Zod e validação',
        side: 'right',
        summary:
          'Validar em tempo de execução dados de APIs, formulários e variáveis de ambiente, com o tipo derivado do schema. As vagas cobram porque os tipos do TypeScript não existem na execução.',
        tags: ['zod', 'typescript'],
        resources: [typescriptDocs],
      },
      {
        id: '00-clean-code-solid',
        code: '00.7',
        title: 'Clean Code e SOLID',
        side: 'right',
        summary:
          'Princípios para escrever módulos pequenos, com nomes claros e responsabilidades separadas. Entrevistas cobram porque código assim é mais barato de manter e testar.',
        tags: ['arquitetura', 'boas práticas'],
        resources: [roadmap],
      },
      {
        id: '00-documentacao-ingles',
        code: '00.8',
        title: 'Documentação em inglês',
        side: 'right',
        summary:
          'Ler documentação, mensagens de erro e issues direto em inglês. As vagas pedem leitura técnica porque a fonte oficial de quase toda ferramenta está nesse idioma.',
        tags: ['inglês', 'leitura técnica'],
        resources: [typescriptDocs, fullStackOpen],
      },
    ],
    project: {
      title: 'Toolkit TS',
      summary:
        'Biblioteca de utilitários genéricos para datas em pt-BR, validação de CPF e CEP com Zod e formatação de moeda. Escrita em TypeScript estrito e publicada no npm.',
      requirements: [
        'TypeScript com strict ligado e nenhum uso de any',
        'Funções de datas em pt-BR, validação de CPF e CEP com Zod e formatação de moeda',
        'Pacote publicado no npm com os tipos inclusos',
        'Toda mudança entra por Pull Request, com Conventional Commits',
        'Changelog gerado automaticamente a cada versão',
      ],
      stack: ['TypeScript', 'Zod', 'npm', 'GitHub'],
      deliverable,
    },
  },
  {
    number: '01',
    slug: 'react-typescript',
    title: 'REACT + TYPESCRIPT',
    summary:
      'Construção de interfaces com componentes tipados, dados vindos de API e atenção a performance e acessibilidade.',
    tone: 'blue',
    quarter: 'Q1',
    priority: 'alto',
    topics: [
      {
        id: '01-componentes-props-estado',
        code: '01.1',
        title: 'Componentes, props e estado',
        side: 'left',
        summary:
          'Dividir a interface em componentes que recebem dados por props e guardam em estado o que muda. É a base do React e o primeiro assunto de um teste de front-end.',
        tags: ['react'],
        resources: [reactDocs, aluraReact],
      },
      {
        id: '01-hooks',
        code: '01.2',
        title: 'Hooks e regras do React',
        side: 'left',
        summary:
          'Usar useState, useEffect e hooks próprios respeitando as regras de chamada. As vagas cobram porque o mau uso de efeitos é fonte comum de bugs e renderizações em excesso.',
        tags: ['react', 'hooks'],
        resources: [reactDocs, aluraReact],
      },
      {
        id: '01-estado-global',
        code: '01.3',
        title: 'Estado global (Context, Zustand/Redux Toolkit)',
        side: 'left',
        summary:
          'Compartilhar estado entre telas com Context, Zustand ou Redux Toolkit, sabendo quando cada um faz sentido. Muitas vagas citam uma dessas opções.',
        tags: ['context', 'zustand', 'redux'],
        resources: [reactDocs, aluraReact],
      },
      {
        id: '01-react-query',
        code: '01.4',
        title: 'Consumo de API com React Query',
        side: 'left',
        summary:
          'Buscar, guardar em cache e atualizar dados do servidor, tratando carregamento e erro. As vagas cobram porque quase todo front-end conversa com uma API.',
        tags: ['react query', 'api'],
        resources: [reactDocs, aluraReact],
      },
      {
        id: '01-formularios-validacao',
        code: '01.5',
        title: 'Formulários e validação',
        side: 'right',
        summary:
          'Controlar campos, validar a entrada e mostrar erros claros ao usuário. Cadastro, login e checkout são formulários, por isso o tema aparece em testes práticos.',
        tags: ['formulários', 'validação'],
        resources: [reactDocs, aluraReact],
      },
      {
        id: '01-performance',
        code: '01.6',
        title: 'Performance (memo, Suspense)',
        side: 'right',
        summary:
          'Evitar renderizações desnecessárias com memo e carregar partes da tela sob demanda com Suspense. Vagas perguntam como diagnosticar e corrigir uma interface lenta.',
        tags: ['performance', 'suspense'],
        resources: [reactDocs],
      },
      {
        id: '01-acessibilidade',
        code: '01.7',
        title: 'Acessibilidade',
        side: 'right',
        summary:
          'Usar HTML semântico, navegação por teclado, foco visível e contraste adequado. Empresas cobram porque o produto precisa funcionar para todas as pessoas e há exigência legal.',
        tags: ['a11y', 'html'],
        resources: [reactDocs],
      },
      {
        id: '01-componentes-reutilizaveis',
        code: '01.8',
        title: 'Componentes reutilizáveis',
        side: 'right',
        summary:
          'Criar componentes com API clara, composição e variações, como base de um design system. Times cobram porque reduz duplicação e mantém a interface consistente.',
        tags: ['design system', 'composição'],
        resources: [reactDocs, aluraReact],
      },
    ],
    project: {
      title: 'Dashboard de finanças pessoais',
      summary:
        'App de controle de gastos com categorias, filtros e gráficos, consumindo uma API mock. Usa um design system próprio e acessível.',
      requirements: [
        'Cadastro, edição e exclusão de gastos com categorias',
        'Filtros por categoria e período aplicados à lista e aos gráficos',
        'Dados lidos e gravados em um json-server usando React Query',
        'Componentes de interface vindos de um design system próprio',
        'Auditoria com axe sem erros',
      ],
      stack: ['React', 'TypeScript', 'React Query', 'json-server', 'axe'],
      deliverable,
    },
  },
  {
    number: '02',
    slug: 'node-nestjs',
    title: 'NODE.JS + NESTJS',
    summary:
      'Back-end em Node.js com NestJS: APIs REST com validação, autenticação, documentação e segurança.',
    tone: 'green',
    quarter: 'Q1',
    priority: 'crítico',
    topics: [
      {
        id: '02-node-event-loop',
        code: '02.1',
        title: 'Node, event loop e código assíncrono',
        side: 'left',
        summary:
          'Como o Node executa código, como o event loop agenda tarefas e como usar promises e async/await. Vagas perguntam porque bloquear o event loop derruba a performance da API inteira.',
        tags: ['node', 'async'],
        resources: [nestDocs, aluraNest],
      },
      {
        id: '02-rest-http',
        code: '02.2',
        title: 'REST e HTTP',
        side: 'left',
        summary:
          'Modelar recursos com métodos, status codes, cabeçalhos e paginação. É o contrato entre front-end e back-end e assunto certo em entrevista.',
        tags: ['http', 'rest'],
        resources: [aluraNest, nestDocs],
      },
      {
        id: '02-nestjs',
        code: '02.3',
        title: 'NestJS: módulos, injeção de dependência e providers',
        side: 'left',
        summary:
          'Organizar a aplicação em módulos, controllers e providers ligados por injeção de dependência. Vagas com Node citam NestJS porque essa estrutura facilita testar e crescer o time.',
        tags: ['nestjs', 'arquitetura'],
        resources: [aluraNest, nestDocs],
      },
      {
        id: '02-dtos-validacao',
        code: '02.4',
        title: 'DTOs e validação',
        side: 'left',
        summary:
          'Definir o formato de entrada de cada rota e rejeitar o que não bate, usando DTOs e pipes. As vagas cobram porque dado sem validação vira bug ou falha de segurança.',
        tags: ['nestjs', 'validação'],
        resources: [nestDocs, aluraNest],
      },
      {
        id: '02-autenticacao-jwt',
        code: '02.5',
        title: 'Autenticação (JWT e refresh token)',
        side: 'right',
        summary:
          'Emitir um token de acesso curto e um refresh token para renovar a sessão, protegendo rotas com guards. Quase todo sistema tem login, e as vagas esperam que você saiba implementar e revogar.',
        tags: ['jwt', 'segurança'],
        resources: [nestDocs],
      },
      {
        id: '02-erros-logs',
        code: '02.6',
        title: 'Erros e logs',
        side: 'right',
        summary:
          'Tratar exceções de forma centralizada, responder com status coerentes e registrar logs estruturados. Vagas cobram porque sem isso ninguém descobre o que quebrou em produção.',
        tags: ['observabilidade', 'logs'],
        resources: [nestDocs],
      },
      {
        id: '02-openapi-swagger',
        code: '02.7',
        title: 'OpenAPI/Swagger',
        side: 'right',
        summary:
          'Descrever a API no padrão OpenAPI e publicar a documentação interativa com Swagger. Times cobram porque quem consome a API precisa saber chamá-la sem ler o código.',
        tags: ['openapi', 'documentação'],
        resources: [nestDocs, aluraNest],
      },
      {
        id: '02-seguranca-owasp',
        code: '02.8',
        title: 'Segurança básica (OWASP Top 10)',
        side: 'right',
        summary:
          'Conhecer os riscos mais comuns em aplicações web, como injeção e controle de acesso quebrado, e como evitá-los. Vagas cobram porque uma falha dessas expõe dados de clientes.',
        tags: ['owasp', 'segurança'],
        resources: [nestDocs],
      },
    ],
    project: {
      title: 'API de candidaturas',
      summary:
        'Back-end NestJS para acompanhar vagas e etapas de processos seletivos. Tem autenticação JWT e documentação Swagger.',
      requirements: [
        'CRUD de vagas e de etapas do processo seletivo',
        'Autenticação JWT com refresh token; cada usuário vê apenas os próprios dados',
        'Entradas validadas por DTOs, com erro 400 quando inválidas',
        'Todas as rotas documentadas no Swagger',
        'README com diagrama de arquitetura',
      ],
      stack: ['Node.js', 'NestJS', 'TypeScript', 'JWT', 'Swagger'],
      deliverable,
    },
  },
  {
    number: '03',
    slug: 'postgresql-prisma',
    title: 'POSTGRESQL + PRISMA',
    summary:
      'Modelagem e consulta de dados relacionais com PostgreSQL, usando Prisma no código TypeScript.',
    tone: 'violet',
    quarter: 'Q1',
    priority: 'crítico',
    topics: [
      {
        id: '03-modelagem-normalizacao',
        code: '03.1',
        title: 'Modelagem relacional e normalização',
        side: 'left',
        summary:
          'Desenhar tabelas, chaves e relacionamentos sem duplicar informação. Vagas cobram porque um modelo ruim é caro de corrigir depois que há dados.',
        tags: ['sql', 'modelagem'],
        resources: [postgresDocs, aluraData],
      },
      {
        id: '03-sql-consultas',
        code: '03.2',
        title: 'SQL: JOINs, agregações e subqueries',
        side: 'left',
        summary:
          'Combinar tabelas, agrupar resultados e compor consultas. Testes técnicos pedem SQL escrito à mão, mesmo em times que usam ORM.',
        tags: ['sql'],
        resources: [postgresDocs, aluraData],
      },
      {
        id: '03-indices-explain',
        code: '03.3',
        title: 'Índices e EXPLAIN',
        side: 'left',
        summary:
          'Criar índices e ler o plano de execução para saber por que uma consulta está lenta. As vagas cobram porque é o primeiro passo para resolver gargalo no banco.',
        tags: ['sql', 'performance'],
        resources: [postgresDocs],
      },
      {
        id: '03-transacoes',
        code: '03.4',
        title: 'Transações e consistência',
        side: 'right',
        summary:
          'Agrupar operações para que todas aconteçam ou nenhuma, entendendo isolamento e concorrência. Vagas cobram porque pagamentos e estoque dependem disso.',
        tags: ['sql', 'transações'],
        resources: [postgresDocs, prismaDocs],
      },
      {
        id: '03-prisma-migrations',
        code: '03.5',
        title: 'Prisma: schema e migrations',
        side: 'right',
        summary:
          'Declarar o modelo no schema do Prisma, gerar o cliente tipado e versionar mudanças com migrations. Aparece em vagas TypeScript porque liga o banco aos tipos da aplicação.',
        tags: ['prisma', 'orm'],
        resources: [prismaDocs],
      },
      {
        id: '03-supabase-rls',
        code: '03.6',
        title: 'Supabase (Postgres gerenciado e RLS)',
        side: 'right',
        summary:
          'Usar Postgres hospedado e restringir o acesso por linha com Row Level Security. Vagas pedem porque entrega banco pronto, e sem RLS os dados podem ficar expostos.',
        tags: ['supabase', 'rls'],
        resources: [postgresDocs, prismaDocs],
      },
    ],
    project: {
      title: 'Banco de uma biblioteca',
      summary:
        'Schema Prisma de livros, autores, membros e empréstimos, com migrations e seed. Inclui consultas analíticas com índices justificados.',
      requirements: [
        'Schema com livros, autores, membros e empréstimos, criado por migrations',
        'Seed que popula o banco com um único comando',
        '5 consultas analíticas, entre elas mais emprestados, atrasos e ranking de leitores',
        'Índices justificados com a saída do EXPLAIN antes e depois',
      ],
      stack: ['PostgreSQL', 'Prisma', 'TypeScript'],
      deliverable,
    },
  },
  {
    number: '04',
    slug: 'testes-automatizados',
    title: 'TESTES AUTOMATIZADOS',
    summary:
      'Testes unitários, de integração e de ponta a ponta para mudar o código com segurança.',
    tone: 'amber',
    quarter: 'Q1',
    priority: 'alto',
    topics: [
      {
        id: '04-piramide-testes',
        code: '04.1',
        title: 'Pirâmide de testes',
        side: 'left',
        summary:
          'Equilibrar muitos testes unitários, alguns de integração e poucos de ponta a ponta. Entrevistas cobram o critério para escolher o que testar em cada nível.',
        tags: ['estratégia de testes'],
        resources: [testingLibraryDocs, aluraTesting],
      },
      {
        id: '04-jest-vitest',
        code: '04.2',
        title: 'Jest/Vitest (unitário)',
        side: 'left',
        summary:
          'Testar funções e módulos isolados, com mocks só quando necessário. São os executores de teste mais citados em vagas JavaScript.',
        tags: ['jest', 'vitest'],
        resources: [aluraTesting],
      },
      {
        id: '04-supertest',
        code: '04.3',
        title: 'Supertest (API)',
        side: 'left',
        summary:
          'Fazer requisições contra a API em teste e conferir status e corpo da resposta. Vagas de back-end cobram porque valida o contrato das rotas.',
        tags: ['supertest', 'api'],
        resources: [aluraTesting],
      },
      {
        id: '04-testcontainers',
        code: '04.4',
        title: 'Testcontainers (Postgres real)',
        side: 'left',
        summary:
          'Subir um Postgres descartável em container durante os testes de integração. Vagas cobram porque pega erros que um banco simulado não mostra.',
        tags: ['testcontainers', 'postgres'],
        resources: [aluraTesting],
      },
      {
        id: '04-testing-library',
        code: '04.5',
        title: 'React Testing Library',
        side: 'right',
        summary:
          'Testar componentes pelo que o usuário vê e faz, sem depender de detalhes internos. É o padrão pedido em vagas React.',
        tags: ['react', 'testing library'],
        resources: [testingLibraryDocs, aluraTesting],
      },
      {
        id: '04-playwright-e2e',
        code: '04.6',
        title: 'E2E com Playwright',
        side: 'right',
        summary:
          'Automatizar o navegador para percorrer fluxos completos, como login e cadastro. Vagas cobram porque protege o que mais importa antes do deploy.',
        tags: ['playwright', 'e2e'],
        resources: [playwrightDocs],
      },
      {
        id: '04-tdd',
        code: '04.7',
        title: 'TDD na prática',
        side: 'right',
        summary:
          'Escrever o teste que falha, implementar o mínimo para passar e depois refatorar. Aparece em entrevistas ao vivo e mostra que você pensa no comportamento antes do código.',
        tags: ['tdd'],
        resources: [testingLibraryDocs, aluraTesting],
      },
      {
        id: '04-cobertura-ci',
        code: '04.8',
        title: 'Cobertura no CI',
        side: 'right',
        summary:
          'Medir a cobertura a cada Pull Request e barrar o merge quando cair abaixo do limite. Times cobram porque impede que o código fique sem testes com o tempo.',
        tags: ['ci', 'cobertura'],
        resources: [aluraTesting],
      },
    ],
    project: {
      title: 'Encurtador de URLs testado',
      summary:
        'API e front-end simples de encurtamento de links, feitos em TDD. Cobertos por testes unitários, de integração e de ponta a ponta.',
      requirements: [
        'Histórico de commits que mostra o ciclo de TDD',
        'Cobertura de testes ≥ 70%',
        'Testes de integração com Postgres em container',
        '3 fluxos e2e com Playwright',
      ],
      stack: [
        'TypeScript',
        'Vitest',
        'Supertest',
        'Testcontainers',
        'Playwright',
      ],
      deliverable,
    },
  },
  {
    number: '05',
    slug: 'docker-ci-cd',
    title: 'DOCKER + CI/CD',
    summary:
      'Empacotar a aplicação em containers e automatizar validação e deploy a cada mudança.',
    tone: 'teal',
    quarter: 'Q2',
    priority: 'crítico',
    topics: [
      {
        id: '05-dockerfile-multi-stage',
        code: '05.1',
        title: 'Dockerfile multi-stage',
        side: 'left',
        summary:
          'Separar build e execução em estágios para gerar uma imagem menor, sem ferramentas sobrando. Vagas cobram porque imagem enxuta sobe mais rápido e tem menos brechas.',
        tags: ['docker'],
        resources: [dockerDocs, aluraDelivery],
      },
      {
        id: '05-docker-compose',
        code: '05.2',
        title: 'Docker Compose (API + Postgres + Redis)',
        side: 'left',
        summary:
          'Descrever vários serviços em um arquivo e subir o ambiente inteiro com um comando. Times pedem porque iguala o ambiente de todos os desenvolvedores.',
        tags: ['docker', 'compose', 'redis'],
        resources: [dockerDocs],
      },
      {
        id: '05-variaveis-segredos',
        code: '05.3',
        title: 'Variáveis e segredos',
        side: 'left',
        summary:
          'Configurar a aplicação por variáveis de ambiente e guardar chaves fora do repositório. Vazamento de segredo é incidente sério, e as vagas esperam esse cuidado.',
        tags: ['segurança', 'configuração'],
        resources: [dockerDocs, actionsDocs],
      },
      {
        id: '05-github-actions',
        code: '05.4',
        title: 'GitHub Actions: lint → test → build',
        side: 'right',
        summary:
          'Rodar lint, testes e build automaticamente em cada Pull Request. As vagas cobram CI porque barra código quebrado antes do merge.',
        tags: ['github actions', 'ci'],
        resources: [actionsDocs, aluraCiCd, aluraDelivery],
      },
      {
        id: '05-deploy-rollback',
        code: '05.5',
        title: 'Deploy automático e rollback',
        side: 'right',
        summary:
          'Publicar a cada merge e voltar rapidamente à versão anterior quando algo falhar. Empresas pedem porque reduz o risco e o tempo de uma entrega.',
        tags: ['cd', 'deploy'],
        resources: [aluraCiCd, aluraDelivery, actionsDocs],
      },
      {
        id: '05-seguranca-pipeline',
        code: '05.6',
        title: 'Segurança no pipeline (Dependabot, SAST)',
        side: 'right',
        summary:
          'Atualizar dependências vulneráveis e analisar o código automaticamente no pipeline. Vagas cobram porque muitas falhas entram por bibliotecas desatualizadas.',
        tags: ['dependabot', 'sast'],
        resources: [actionsDocs, aluraCiCd],
      },
    ],
    project: {
      title: 'Pipeline de uma API de tarefas',
      summary:
        'API de tarefas que sobe com Postgres e Redis via Docker Compose. O GitHub Actions valida cada PR e publica a imagem.',
      requirements: [
        'docker compose up sobe API, Postgres e Redis',
        'Dockerfile multi-stage para a API',
        'Cada PR roda lint, testes e build',
        'Merge na main publica a imagem no GitHub Container Registry',
        'Nenhum segredo versionado no repositório',
      ],
      stack: [
        'Docker',
        'Docker Compose',
        'PostgreSQL',
        'Redis',
        'GitHub Actions',
      ],
      deliverable,
    },
  },
  {
    number: '06',
    slug: 'aws-essencial',
    title: 'AWS ESSENCIAL',
    summary:
      'Os serviços da AWS para publicar, integrar e monitorar uma aplicação, sem perder o custo de vista.',
    tone: 'amber',
    quarter: 'Q2',
    priority: 'crítico',
    topics: [
      {
        id: '06-iam-boas-praticas',
        code: '06.1',
        title: 'IAM e boas práticas',
        side: 'left',
        summary:
          'Controlar quem pode fazer o quê na conta, com papéis, políticas e o menor privilégio possível. Vagas cobram porque uma permissão larga demais expõe a conta inteira.',
        tags: ['iam', 'segurança'],
        resources: [aluraCloudPractitioner, skillBuilder],
      },
      {
        id: '06-s3',
        code: '06.2',
        title: 'S3',
        side: 'left',
        summary:
          'Guardar arquivos em buckets, controlar o acesso e disparar eventos a cada upload. Aparece nas vagas porque é o destino padrão de imagens, documentos e backups.',
        tags: ['s3', 'armazenamento'],
        resources: [aluraCloudPractitioner, skillBuilder],
      },
      {
        id: '06-lambda',
        code: '06.3',
        title: 'Lambda',
        side: 'left',
        summary:
          'Executar funções em resposta a eventos sem administrar servidor, pagando pelo uso. Vagas cobram porque é a base das arquiteturas serverless.',
        tags: ['lambda', 'serverless'],
        resources: [aluraCloudPractitioner, skillBuilder],
      },
      {
        id: '06-ecs-fargate',
        code: '06.4',
        title: 'ECS/Fargate',
        side: 'left',
        summary:
          'Rodar containers na AWS sem gerenciar as máquinas, definindo tarefas e serviços. Vagas pedem porque leva o que você empacotou com Docker até a produção.',
        tags: ['ecs', 'containers'],
        resources: [aluraContainersAws, skillBuilder],
      },
      {
        id: '06-rds',
        code: '06.5',
        title: 'RDS',
        side: 'right',
        summary:
          'Usar um banco relacional gerenciado, com backups, atualizações e acesso restrito pela rede. Vagas cobram porque a maioria das aplicações depende de um banco confiável.',
        tags: ['rds', 'postgres'],
        resources: [aluraContainersAws, skillBuilder],
      },
      {
        id: '06-sqs',
        code: '06.6',
        title: 'SQS',
        side: 'right',
        summary:
          'Colocar mensagens em fila para processar tarefas depois, com novas tentativas e dead-letter queue. Times cobram porque desacopla serviços e absorve picos de uso.',
        tags: ['sqs', 'filas'],
        resources: [aluraCloudPractitioner, skillBuilder],
      },
      {
        id: '06-cloudwatch',
        code: '06.7',
        title: 'CloudWatch (logs e alarmes)',
        side: 'right',
        summary:
          'Centralizar logs, acompanhar métricas e criar alarmes para quando algo sair do normal. Vagas cobram porque é como o time percebe uma falha antes do cliente.',
        tags: ['cloudwatch', 'observabilidade'],
        resources: [aluraCloudPractitioner, skillBuilder],
      },
      {
        id: '06-custos-free-tier',
        code: '06.8',
        title: 'Custos e Free Tier',
        side: 'right',
        summary:
          'Entender como cada serviço cobra, quais são os limites gratuitos e como configurar alertas de gasto. Empresas cobram porque um recurso esquecido vira conta alta.',
        tags: ['custos', 'free tier'],
        resources: [aluraCloudPractitioner, skillBuilder],
      },
    ],
    project: {
      title: 'Processador de imagens na AWS',
      summary:
        'O upload no S3 gera uma tarefa na fila SQS e um worker em Lambda cria as miniaturas. Uma API em ECS Fargate com RDS guarda os metadados.',
      requirements: [
        'Upload no S3 que gera uma mensagem na fila SQS',
        'Worker em Lambda que consome a fila e cria as miniaturas',
        'API em ECS Fargate que grava e consulta os metadados no RDS',
        'Alarmes no CloudWatch para falhas do processamento e da API',
        'Custo mensal estimado e documentado no README',
      ],
      stack: ['S3', 'SQS', 'Lambda', 'ECS Fargate', 'RDS', 'CloudWatch'],
      deliverable,
    },
  },
  {
    number: '07',
    slug: 'next-js',
    title: 'NEXT.JS',
    summary:
      'Aplicações React completas com Next.js: renderização no servidor, dados, autenticação, SEO e deploy.',
    tone: 'navy',
    quarter: 'Q3',
    priority: 'alto',
    topics: [
      {
        id: '07-app-router-server-components',
        code: '07.1',
        title: 'App Router e Server Components',
        side: 'left',
        summary:
          'Organizar rotas e layouts pelo sistema de arquivos e decidir o que roda no servidor e no navegador. Vagas com Next.js cobram porque essa divisão define o desempenho da página.',
        tags: ['next.js', 'react'],
        resources: [nextDocs, aluraNext],
      },
      {
        id: '07-data-fetching-cache',
        code: '07.2',
        title: 'Data fetching e cache',
        side: 'left',
        summary:
          'Buscar dados no servidor e controlar o que fica em cache e quando é atualizado. Entrevistas cobram porque um cache mal configurado mostra dado velho ou deixa o site lento.',
        tags: ['next.js', 'cache'],
        resources: [nextDocs, aluraNext],
      },
      {
        id: '07-route-handlers-server-actions',
        code: '07.3',
        title: 'Route Handlers e Server Actions',
        side: 'left',
        summary:
          'Criar endpoints HTTP e funções de servidor chamadas pelos formulários. Vagas fullstack cobram porque permitem entregar o back-end no mesmo projeto.',
        tags: ['next.js', 'api'],
        resources: [nextDocs, aluraNext],
      },
      {
        id: '07-autenticacao',
        code: '07.4',
        title: 'Autenticação',
        side: 'right',
        summary:
          'Fazer login, manter a sessão e proteger páginas e ações no servidor. Vagas cobram porque checar permissão apenas na tela deixa os dados abertos.',
        tags: ['autenticação', 'segurança'],
        resources: [nextDocs, aluraNext],
      },
      {
        id: '07-seo-metadata',
        code: '07.5',
        title: 'SEO e metadata',
        side: 'right',
        summary:
          'Definir títulos, descrições, imagens de compartilhamento e sitemap. Empresas cobram porque páginas bem descritas são mais fáceis de encontrar na busca.',
        tags: ['seo', 'metadata'],
        resources: [nextDocs, aluraNext],
      },
      {
        id: '07-deploy-vercel',
        code: '07.6',
        title: 'Deploy na Vercel',
        side: 'right',
        summary:
          'Publicar a partir do repositório, com ambientes de preview e variáveis de ambiente. Times cobram porque cada Pull Request pode ser revisado em uma URL própria.',
        tags: ['vercel', 'deploy'],
        resources: [nextDocs, aluraNext],
      },
    ],
    project: {
      title: 'Blog técnico com Next.js',
      summary:
        'Blog com posts em MDX, busca e painel administrativo com login. Vira o lugar dos seus posts técnicos.',
      requirements: [
        'Posts escritos em MDX',
        'Busca nos posts',
        'SEO completo: metadata, sitemap e imagem de compartilhamento',
        'Painel admin protegido por login',
        'Deploy na Vercel',
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'MDX', 'Vercel'],
      deliverable,
    },
  },
  {
    number: '08',
    slug: 'ia-aplicada',
    title: 'IA APLICADA',
    summary:
      'Uso de modelos de linguagem em produto: custo, respostas estruturadas, busca em documentos, agentes e avaliação.',
    tone: 'violet',
    quarter: 'Q3',
    priority: 'diferencial',
    topics: [
      {
        id: '08-tokens-contexto-custo',
        code: '08.1',
        title: 'Tokens, contexto e custo',
        side: 'left',
        summary:
          'Entender como o texto vira tokens, o limite da janela de contexto e o preço de cada chamada. Empresas cobram porque isso decide se a funcionalidade é viável.',
        tags: ['llm', 'custos'],
        resources: [deepLearningCourses, aluraAi],
      },
      {
        id: '08-structured-output-zod',
        code: '08.2',
        title: 'Structured output com Zod',
        side: 'left',
        summary:
          'Pedir ao modelo respostas em um formato definido e validar o resultado com Zod. Times cobram porque texto livre quebra o código que consome a resposta.',
        tags: ['llm', 'zod'],
        resources: [deepLearningCourses, aluraAi],
      },
      {
        id: '08-embeddings',
        code: '08.3',
        title: 'Embeddings',
        side: 'left',
        summary:
          'Transformar textos em vetores para comparar o significado deles. Aparece em vagas de IA porque é a base da busca semântica.',
        tags: ['embeddings', 'busca semântica'],
        resources: [deepLearningCourses, aluraAi],
      },
      {
        id: '08-rag-pgvector',
        code: '08.4',
        title: 'RAG com pgvector',
        side: 'left',
        summary:
          'Buscar trechos relevantes no Postgres com pgvector e entregá-los ao modelo junto da pergunta. Vagas cobram porque faz a resposta se basear nos documentos da empresa.',
        tags: ['rag', 'pgvector'],
        resources: [deepLearningCourses, aluraAgents],
      },
      {
        id: '08-agentes-ferramentas',
        code: '08.5',
        title: 'Agentes com ferramentas',
        side: 'right',
        summary:
          'Deixar o modelo chamar funções e encadear passos para concluir uma tarefa. Vagas pedem porque é assim que a IA passa a agir sobre sistemas reais.',
        tags: ['agentes', 'tool use'],
        resources: [aluraAgents, deepLearningCourses],
      },
      {
        id: '08-mcp-typescript',
        code: '08.6',
        title: 'MCP em TypeScript',
        side: 'right',
        summary:
          'Criar um servidor no Model Context Protocol que expõe dados e ferramentas a assistentes. É um diferencial porque a mesma integração serve a vários clientes compatíveis.',
        tags: ['mcp', 'typescript'],
        resources: [mcpDocs, aluraAgents],
      },
      {
        id: '08-evals-golden-set',
        code: '08.7',
        title: 'Evals (golden set)',
        side: 'right',
        summary:
          'Medir a qualidade das respostas contra um conjunto de exemplos conhecidos a cada mudança. Times cobram porque sem isso não dá para saber se um ajuste piorou o sistema.',
        tags: ['evals', 'qualidade'],
        resources: [deepLearningCourses, aluraAi],
      },
      {
        id: '08-guardrails-prompt-injection',
        code: '08.8',
        title: 'Guardrails e prompt injection',
        side: 'right',
        summary:
          'Limitar o que o modelo pode fazer e tratar como não confiável o texto vindo de fora. Vagas cobram porque uma instrução escondida pode vazar dados ou disparar ações.',
        tags: ['segurança', 'guardrails'],
        resources: [deepLearningCourses, aluraAgents],
      },
    ],
    project: {
      title: 'Assistente de documentação',
      summary:
        'RAG sobre a documentação de uma biblioteca open source, com respostas que citam a fonte. Um servidor MCP expõe a busca para outros assistentes.',
      requirements: [
        'Indexação da documentação de uma biblioteca open source com pgvector',
        'Respostas com citações dos trechos usados',
        'Servidor MCP que expõe a busca',
        'Evals com golden set rodando no CI',
      ],
      stack: ['TypeScript', 'PostgreSQL', 'pgvector', 'MCP', 'Zod'],
      deliverable,
    },
  },
  {
    number: '09',
    slug: 'mensageria-microsservicos',
    title: 'MENSAGERIA E MICROSSERVIÇOS',
    summary:
      'Serviços que se comunicam por filas e eventos, com cache e observabilidade para operar o conjunto.',
    tone: 'red',
    quarter: 'Q4',
    priority: 'alto',
    topics: [
      {
        id: '09-monolito-microsservicos',
        code: '09.1',
        title: 'Monólito vs microsserviços',
        side: 'left',
        summary:
          'Comparar uma aplicação única com serviços separados e saber quando a divisão compensa. Entrevistas cobram porque dividir cedo demais só aumenta a complexidade.',
        tags: ['arquitetura', 'microsserviços'],
        resources: [aluraMicroservices],
      },
      {
        id: '09-filas-sqs-rabbitmq',
        code: '09.2',
        title: 'Filas (SQS, RabbitMQ)',
        side: 'left',
        summary:
          'Enviar trabalho para uma fila e consumir com confirmação, novas tentativas e dead-letter queue. Vagas de back-end cobram porque tarefas lentas não devem travar a requisição.',
        tags: ['sqs', 'rabbitmq'],
        resources: [aluraMicroservices, aluraCloud],
      },
      {
        id: '09-event-driven-idempotencia',
        code: '09.3',
        title: 'Event-driven e idempotência',
        side: 'left',
        summary:
          'Reagir a eventos publicados por outros serviços sem repetir o efeito quando a mensagem chega duas vezes. Vagas cobram porque entrega duplicada pode virar cobrança em dobro.',
        tags: ['eventos', 'idempotência'],
        resources: [aluraMicroservices],
      },
      {
        id: '09-redis-cache-rate-limit',
        code: '09.4',
        title: 'Redis (cache e rate limit)',
        side: 'right',
        summary:
          'Guardar em memória os dados mais lidos e limitar a quantidade de requisições por cliente. Times cobram porque alivia o banco e protege a API de abuso.',
        tags: ['redis', 'cache'],
        resources: [aluraMicroservices, aluraCloud],
      },
      {
        id: '09-kafka-conceitual',
        code: '09.5',
        title: 'Kafka (conceitual)',
        side: 'right',
        summary:
          'Entender tópicos, partições, grupos de consumidores e a releitura de eventos. Vagas citam para sistemas de alto volume, e saber explicar a diferença para uma fila já ajuda.',
        tags: ['kafka', 'eventos'],
        resources: [aluraCloud],
      },
      {
        id: '09-observabilidade',
        code: '09.6',
        title: 'Observabilidade (logs, métricas, traces)',
        side: 'right',
        summary:
          'Correlacionar logs, métricas e traces para seguir uma requisição entre serviços. Vagas cobram porque sem isso é difícil achar onde a falha começou.',
        tags: ['observabilidade', 'traces'],
        resources: [aluraCloud, aluraMicroservices],
      },
    ],
    project: {
      title: 'Sistema de pedidos',
      summary:
        'Serviços de pedidos, pagamento simulado e notificações conversando por eventos. Usa Redis como cache.',
      requirements: [
        'Serviços separados de pedidos, pagamento simulado e notificações',
        'Comunicação entre os serviços por eventos',
        'Retry e dead-letter queue para mensagens que falham',
        'Consumidores idempotentes',
        'Cache com Redis',
      ],
      stack: ['Node.js', 'TypeScript', 'RabbitMQ', 'Redis', 'Docker Compose'],
      deliverable,
    },
  },
  {
    number: '10',
    slug: 'algoritmos-system-design',
    title: 'ALGORITMOS E SYSTEM DESIGN',
    summary:
      'Treino contínuo, de Q1 a Q4, de estruturas de dados, algoritmos e desenho de sistemas para entrevistas.',
    tone: 'sand',
    quarter: 'Q1',
    priority: 'alto',
    topics: [
      {
        id: '10-arrays-hash-maps-two-pointers',
        code: '10.1',
        title: 'Arrays, hash maps e two pointers',
        side: 'left',
        summary:
          'Usar as estruturas mais comuns e a técnica de dois ponteiros para evitar laços aninhados. Testes técnicos cobram porque boa parte dos problemas começa aqui.',
        tags: ['algoritmos', 'estruturas de dados'],
        resources: [neetCode, aluraDataStructures],
      },
      {
        id: '10-pilhas-filas-arvores',
        code: '10.2',
        title: 'Pilhas, filas e árvores',
        side: 'left',
        summary:
          'Saber quando usar pilha ou fila e como percorrer uma árvore, com ou sem recursão. Aparece em entrevistas porque menus, DOM e histórico seguem essas formas.',
        tags: ['estruturas de dados'],
        resources: [aluraDataStructures, neetCode, cs50],
      },
      {
        id: '10-grafos-bfs-dfs',
        code: '10.3',
        title: 'Grafos, BFS e DFS',
        side: 'left',
        summary:
          'Representar conexões e percorrê-las em largura ou em profundidade. Entrevistas cobram porque rotas, dependências e redes sociais são grafos.',
        tags: ['grafos', 'algoritmos'],
        resources: [neetCode, cs50],
      },
      {
        id: '10-programacao-dinamica',
        code: '10.4',
        title: 'Programação dinâmica (básico)',
        side: 'right',
        summary:
          'Resolver um problema guardando os resultados de partes menores que se repetem. Aparece em testes técnicos para ver se você melhora uma solução exponencial.',
        tags: ['algoritmos', 'memoização'],
        resources: [neetCode, cs50],
      },
      {
        id: '10-system-design',
        code: '10.5',
        title: 'System design: escala, cache e filas',
        side: 'right',
        summary:
          'Desenhar um sistema que aguenta mais usuários, escolhendo onde usar cache, filas e réplicas. Entrevistas cobram para avaliar como você pesa custo e complexidade.',
        tags: ['system design', 'arquitetura'],
        resources: [neetCode],
      },
      {
        id: '10-entrevista-tecnica',
        code: '10.6',
        title: 'Entrevista técnica (comunicar o raciocínio)',
        side: 'right',
        summary:
          'Explicar em voz alta as dúvidas, as opções e a complexidade enquanto resolve. Entrevistadores cobram porque avaliam o caminho, além da resposta.',
        tags: ['entrevista', 'comunicação'],
        resources: [neetCode, cs50],
      },
    ],
    project: {
      title: 'Repo de entrevistas',
      summary:
        'Repositório com problemas resolvidos em TypeScript, com testes e análise de complexidade. Reúne também system designs documentados.',
      requirements: [
        '100 problemas resolvidos em TypeScript',
        'Testes para cada solução',
        'Análise de complexidade de tempo e memória',
        '3 system designs documentados: encurtador de URLs, feed de rede social e chat',
      ],
      stack: ['TypeScript', 'Vitest', 'GitHub'],
      deliverable,
    },
  },
  {
    number: '11',
    slug: 'frontend-criativo-carreira',
    title: 'FRONTEND CRIATIVO + CARREIRA',
    summary:
      'Animação e 3D na web, somados ao inglês, ao currículo e ao portfólio que apresentam seu trabalho.',
    tone: 'blue',
    quarter: 'Q4',
    priority: 'diferencial',
    topics: [
      {
        id: '11-three-react-three-fiber',
        code: '11.1',
        title: 'Three.js e React Three Fiber',
        side: 'left',
        summary:
          'Montar cenas 3D com câmera, luz e modelos, de forma declarativa dentro do React. É um diferencial em vagas de produto e agências que querem interfaces marcantes.',
        tags: ['three.js', '3d'],
        resources: [threeDocs, r3fDocs],
      },
      {
        id: '11-gsap-scrolltrigger',
        code: '11.2',
        title: 'GSAP e ScrollTrigger',
        side: 'left',
        summary:
          'Criar sequências de animação e ligá-las à rolagem da página. Vagas de front-end criativo citam porque dá controle fino sobre o ritmo de cada efeito.',
        tags: ['gsap', 'animação'],
        resources: [gsapDocs],
      },
      {
        id: '11-performance-animacao',
        code: '11.3',
        title: 'Performance de animação (60 fps)',
        side: 'left',
        summary:
          'Medir os quadros por segundo, animar propriedades baratas e reduzir o peso das cenas 3D. Times cobram porque animação travada piora a experiência, principalmente no celular.',
        tags: ['performance', 'animação'],
        resources: [gsapDocs, r3fDocs, threeDocs],
      },
      {
        id: '11-ingles-tecnico-c1',
        code: '11.4',
        title: 'Inglês técnico rumo ao C1 (EF SET)',
        side: 'right',
        summary:
          'Praticar leitura, escuta e conversa sobre o seu trabalho e medir o nível com o EF SET. Vagas remotas para fora cobram porque reuniões e revisões acontecem em inglês.',
        tags: ['inglês', 'carreira'],
        resources: [efSet],
      },
      {
        id: '11-curriculo-linkedin',
        code: '11.5',
        title: 'Currículo e LinkedIn em PT e EN',
        side: 'right',
        summary:
          'Descrever projetos e resultados com clareza nos dois idiomas, com links para o código. Recrutadores filtram por aí antes de qualquer conversa.',
        tags: ['carreira', 'currículo'],
        resources: [efSet],
      },
      {
        id: '11-portfolio-posts',
        code: '11.6',
        title: 'Portfólio e posts técnicos',
        side: 'right',
        summary:
          'Mostrar os projetos funcionando e escrever sobre as decisões tomadas. Ajuda em processos seletivos porque prova o que o currículo apenas afirma.',
        tags: ['portfólio', 'escrita'],
        resources: [threeDocs, gsapDocs],
      },
    ],
    project: {
      title: 'Portfólio 3D',
      summary:
        'Seu site de portfólio, com abertura em 3D feita com React Three Fiber e GSAP. Tem uma versão sem movimento.',
      requirements: [
        'Hero 3D com React Three Fiber',
        'Animações com GSAP',
        'Lighthouse ≥ 90',
        'Versão sem movimento para prefers-reduced-motion',
      ],
      stack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP'],
      deliverable,
    },
  },
];
