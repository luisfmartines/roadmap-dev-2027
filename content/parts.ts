import type { ContinuousTrack, Part, Resource } from '@/lib/schema';

/** Documentação oficial e gratuita. */
function doc(label: string, url: string): Resource {
  return { label, url, kind: 'doc', price: 'Grátis' };
}

const deliverable = 'Repositório + README com diagrama e números';

export const parts: Part[] = [
  {
    number: '01',
    slug: 'python-testes-git-e-linux',
    title: 'PYTHON, TESTES, GIT E LINUX',
    summary:
      'Python está em 60% das vagas de IA do Brasil. Você já programa, então o foco é escrever Python limpo, tipado e testado.',
    tone: 'green',
    phase: 1,
    label: 'Etapa',
    priority: 'crítico',
    resources: [
      doc(
        'Python: tutorial oficial em português',
        'https://docs.python.org/pt-br/3/tutorial/',
      ),
      doc('uv: documentação oficial', 'https://docs.astral.sh/uv/'),
      doc('pytest: documentação oficial', 'https://docs.pytest.org/en/stable/'),
      doc('Git: documentação oficial', 'https://git-scm.com/doc'),
    ],
    topics: [
      {
        id: '01-git-pull-requests',
        code: '01.1',
        title: 'Git e Pull Requests',
        side: 'left',
        level: 'jr',
        summary:
          'Trabalhar em branches, abrir Pull Requests pequenos e resolver conflitos. Git aparece em 60% das vagas de IA júnior e pleno.',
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
        id: '01-terminal-linux',
        code: '01.2',
        title: 'Terminal e Linux básico',
        side: 'left',
        level: 'jr',
        summary:
          'Navegar em pastas, ver processos, permissões e variáveis de ambiente. Containers, servidores e CI rodam Linux.',
        tags: ['linux', 'bash', 'shell'],
        resources: [
          doc(
            'GNU Bash: manual oficial',
            'https://www.gnu.org/software/bash/manual/',
          ),
        ],
      },
      {
        id: '01-fundamentos-python',
        code: '01.3',
        title: 'Tipos, funções, arquivos e erros',
        side: 'left',
        level: 'jr',
        summary:
          'Usar listas, dicionários, funções e try/except, e ler CSV e JSON. É a base de todo o resto e o que costuma cair no teste técnico.',
        tags: ['python', 'funções', 'csv', 'json'],
        resources: [],
      },
      {
        id: '01-classes-dataclasses',
        code: '01.4',
        title: 'Classes e dataclasses',
        side: 'left',
        level: 'jr',
        summary:
          'Agrupar dados e comportamento sem exagerar em herança. FastAPI, Pydantic e SQLAlchemy usam classes o tempo todo.',
        tags: ['python', 'classes', 'dataclasses'],
        resources: [],
      },
      {
        id: '01-python-moderno',
        code: '01.5',
        title: 'Tipagem, async e chamadas HTTP',
        side: 'right',
        level: 'jr',
        summary:
          'Usar type hints, entender async/await e chamar uma API com HTTPX e timeout. Você fará isso em toda chamada a um LLM.',
        tags: ['python', 'tipagem', 'async', 'httpx'],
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
        id: '01-uv-ruff',
        code: '01.6',
        title: 'uv e Ruff: ambiente e qualidade',
        side: 'right',
        level: 'jr',
        summary:
          'Criar o projeto, travar versões e padronizar o código. Quem clona o seu repositório precisa conseguir rodar de primeira.',
        tags: ['python', 'uv', 'ruff'],
        resources: [
          doc('uv: documentação oficial', 'https://docs.astral.sh/uv/'),
          doc(
            'FastAPI: deploy com Docker',
            'https://fastapi.tiangolo.com/deployment/docker/',
          ),
        ],
      },
      {
        id: '01-pytest',
        code: '01.7',
        title: 'Testes com pytest',
        side: 'right',
        level: 'jr',
        summary:
          'Testar o caminho certo e os casos de erro. Testes automatizados aparecem em 30% das vagas de IA júnior e pleno.',
        tags: ['python', 'pytest', 'testes'],
        resources: [
          doc(
            'pytest: como usar fixtures',
            'https://docs.pytest.org/en/stable/how-to/fixtures.html',
          ),
        ],
      },
      {
        id: '01-desenvolvimento-com-ia',
        code: '01.8',
        title: 'Programar com IA e saber explicar',
        side: 'right',
        level: 'jr',
        summary:
          'Pedir código a partir de uma especificação, revisar tudo e contar no README como você revisou. IA para programar aparece em 38% das vagas.',
        tags: ['ia', 'produtividade', 'spec-driven'],
        resources: [
          doc(
            'GitHub Copilot: documentação oficial',
            'https://docs.github.com/en/copilot',
          ),
        ],
      },
    ],
    project: {
      title: 'Analisador de conversas de suporte',
      summary:
        'Um programa de terminal que lê um CSV de mensagens de clientes, limpa os textos e gera um relatório com volume, horários e palavras mais usadas.',
      repository: 'Repositório novo',
      requirements: [
        'Lê um CSV com pelo menos 500 mensagens fictícias',
        'Linhas com erro vão para outro arquivo, sem parar o programa',
        'Type hints em todas as funções e Ruff sem avisos',
        'Testes com pytest para a limpeza e para os casos de erro',
        'Relatório em JSON e em Markdown',
        'Todo o trabalho entra por Pull Requests pequenos',
        'README com 3 comandos para rodar',
        'Pronto quando: Outra pessoa clona, roda e recebe o relatório sem pedir ajuda.',
      ],
      stack: ['Python', 'uv', 'Ruff', 'pytest', 'Git'],
      deliverable,
    },
  },
  {
    number: '02',
    slug: 'fastapi-sql-e-postgres',
    title: 'FASTAPI, SQL E POSTGRES',
    summary:
      'APIs estão em 76% das vagas de IA do Brasil e SQL em 47%. Aqui o seu Python vira um serviço com banco, login e regras.',
    tone: 'violet',
    phase: 1,
    label: 'Etapa',
    priority: 'crítico',
    resources: [
      doc('FastAPI: tutorial', 'https://fastapi.tiangolo.com/tutorial/'),
      doc(
        'Pydantic: documentação oficial',
        'https://docs.pydantic.dev/latest/',
      ),
      doc(
        'SQLAlchemy: documentação oficial',
        'https://docs.sqlalchemy.org/en/20/',
      ),
      doc(
        'PostgreSQL: definição de dados',
        'https://www.postgresql.org/docs/current/ddl.html',
      ),
    ],
    topics: [
      {
        id: '02-modelagem-relacional',
        code: '02.1',
        title: 'Modelagem relacional',
        side: 'left',
        level: 'jr',
        summary:
          'Transformar um problema em tabelas, chaves e relacionamentos. Banco mal modelado vira resposta errada da IA.',
        tags: ['sql', 'modelagem', 'normalização'],
        resources: [
          doc(
            'PostgreSQL: definição de dados',
            'https://www.postgresql.org/docs/current/ddl.html',
          ),
        ],
      },
      {
        id: '02-select-join-group',
        code: '02.2',
        title: 'SELECT, JOIN e GROUP BY',
        side: 'left',
        level: 'jr',
        summary:
          'Filtrar, juntar e resumir dados de várias tabelas sem copiar da IA. SQL aparece em 60% das vagas de IA júnior e pleno.',
        tags: ['sql', 'join', 'group by'],
        resources: [],
      },
      {
        id: '02-sql-parametros',
        code: '02.3',
        title: 'SQL no Python com parâmetros',
        side: 'left',
        level: 'jr',
        summary:
          'Passar valores por parâmetro, nunca juntando texto na consulta. Isso evita SQL injection, inclusive quando o valor veio de um modelo.',
        tags: ['sql', 'python', 'segurança'],
        resources: [],
      },
      {
        id: '02-sqlalchemy-alembic',
        code: '02.4',
        title: 'SQLAlchemy e Alembic',
        side: 'left',
        level: 'jr',
        summary:
          'Ler e gravar no banco pelo Python e versionar as tabelas. Assim, qualquer pessoa recria o banco com um comando.',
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
        id: '02-design-apis-rest',
        code: '02.5',
        title: 'HTTP, JSON e APIs REST',
        side: 'right',
        level: 'jr',
        summary:
          'Escolher rotas, métodos, status e paginação que façam sentido para quem consome. É o idioma comum entre back-end, tela e IA.',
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
        id: '02-fastapi',
        code: '02.6',
        title: 'FastAPI',
        side: 'right',
        level: 'jr',
        summary:
          'Criar rotas tipadas com documentação automática. É um caminho direto para entregar uma API em Python.',
        tags: ['python', 'fastapi', 'api'],
        resources: [
          doc('FastAPI: tutorial', 'https://fastapi.tiangolo.com/tutorial/'),
        ],
      },
      {
        id: '02-pydantic',
        code: '02.7',
        title: 'Pydantic e validação de entrada',
        side: 'right',
        level: 'jr',
        summary:
          'Descrever o formato dos dados e recusar o que vier errado. O mesmo recurso valida depois o JSON que o modelo devolve.',
        tags: ['python', 'pydantic', 'validação'],
        resources: [
          doc(
            'Pydantic: documentação oficial',
            'https://docs.pydantic.dev/latest/',
          ),
        ],
      },
      {
        id: '02-autenticacao-autorizacao',
        code: '02.8',
        title: 'Autenticação e autorização',
        side: 'right',
        level: 'jr',
        summary:
          'Saber quem está chamando e o que essa pessoa pode ver. O curso da Alura usa cookies; no projeto, use JWT.',
        tags: ['auth', 'jwt', 'permissões'],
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
    ],
    project: {
      title: 'API de chamados',
      summary:
        'Uma API para abrir, listar e responder chamados de suporte, com PostgreSQL, login e permissões. As etapas 03, 04 e 06 usam esta API.',
      repository: 'Repositório novo',
      requirements: [
        'Pelo menos 5 tabelas: clientes, pedidos, chamados, mensagens e usuários',
        'Migrations com Alembic e um script que gera dados fictícios',
        'CRUD de chamados com filtros e paginação',
        'Login com JWT e duas permissões: cliente e atendente',
        '8 perguntas de negócio respondidas em SQL, com JOIN e GROUP BY',
        'Testes com pytest, incluindo os casos de erro',
        'Documentação OpenAPI com exemplos',
        'Pronto quando: Um cliente não consegue ver o chamado de outro, e existe um teste que prova isso.',
      ],
      stack: [
        'FastAPI',
        'Pydantic',
        'SQLAlchemy',
        'Alembic',
        'PostgreSQL',
        'pytest',
      ],
      deliverable,
    },
  },
  {
    number: '03',
    slug: 'docker-e-deploy-na-nuvem',
    title: 'DOCKER E DEPLOY NA NUVEM',
    summary:
      'Docker aparece em 39% das vagas de IA do Brasil e alguma cloud em 67%. Só o básico: a API no ar, com testes a cada push.',
    tone: 'navy',
    phase: 1,
    label: 'Etapa',
    priority: 'crítico',
    resources: [
      doc(
        'Docker: workshop oficial',
        'https://docs.docker.com/get-started/workshop/',
      ),
      doc(
        'GitHub Actions: documentação oficial',
        'https://docs.github.com/actions',
      ),
      doc(
        'AWS IAM: boas práticas',
        'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
      ),
    ],
    topics: [
      {
        id: '03-dockerfile-multi-stage',
        code: '03.1',
        title: 'Dockerfile',
        side: 'left',
        level: 'jr',
        summary:
          'Empacotar a aplicação para rodar igual em qualquer máquina. É o formato que as clouds esperam receber.',
        tags: ['docker', 'imagens', 'build'],
        resources: [
          doc(
            'Docker: builds multi-stage',
            'https://docs.docker.com/build/building/multi-stage/',
          ),
        ],
      },
      {
        id: '03-docker-compose',
        code: '03.2',
        title: 'Docker Compose',
        side: 'left',
        level: 'jr',
        summary:
          'Subir API e banco com um comando. Facilita a vida de quem vai avaliar o seu projeto.',
        tags: ['docker', 'compose', 'ambiente local'],
        resources: [
          doc(
            'Docker Compose: documentação oficial',
            'https://docs.docker.com/compose/',
          ),
        ],
      },
      {
        id: '03-github-actions',
        code: '03.3',
        title: 'CI com GitHub Actions',
        side: 'left',
        level: 'jr',
        summary:
          'Rodar lint e testes a cada Pull Request. CI/CD aparece em 41% das vagas de IA; o básico entra já na fase 1.',
        tags: ['ci', 'github actions', 'automação'],
        resources: [],
      },
      {
        id: '03-variaveis-segredos',
        code: '03.4',
        title: 'Chaves e variáveis de ambiente',
        side: 'left',
        level: 'jr',
        summary:
          'Guardar chaves fora do código, com .env no .gitignore e segredos na cloud. Chave vazada no GitHub vira conta para pagar.',
        tags: ['configuração', 'segredos', 'segurança'],
        resources: [
          doc(
            'The Twelve-Factor App: configuração',
            'https://12factor.net/config',
          ),
        ],
      },
      {
        id: '03-ecs-fargate',
        code: '03.5',
        title: 'Deploy de container na AWS',
        side: 'right',
        level: 'jr',
        summary:
          'Publicar a imagem e acessar por um endereço público. Projeto no ar vale mais que projeto só no GitHub.',
        tags: ['aws', 'deploy', 'containers'],
        resources: [
          doc(
            'Amazon ECS: documentação oficial',
            'https://docs.aws.amazon.com/ecs/',
          ),
        ],
      },
      {
        id: '03-iam',
        code: '03.6',
        title: 'IAM e alerta de gasto',
        side: 'right',
        level: 'jr',
        summary:
          'Dar só as permissões necessárias e criar um alerta de orçamento no primeiro dia. Cloud sem limite é um erro caro.',
        tags: ['aws', 'iam', 'custo'],
        resources: [
          doc(
            'AWS IAM: boas práticas',
            'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
          ),
        ],
      },
      {
        id: '03-erros-logs',
        code: '03.7',
        title: 'Erros e logs estruturados',
        side: 'right',
        level: 'jr',
        summary:
          'Devolver erros claros e registrar o que aconteceu, sem dados pessoais no log. É como você descobre um problema em produção.',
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
        id: '03-logs-metricas-health-checks',
        code: '03.8',
        title: 'Health check e retorno à versão anterior',
        side: 'right',
        level: 'jr',
        summary:
          'Saber se a aplicação está viva e voltar atrás quando um deploy quebra. É a primeira coisa que você olha quando algo falha.',
        tags: ['health check', 'rollback', 'deploy'],
        resources: [
          doc('The Twelve-Factor App: logs', 'https://12factor.net/logs'),
          doc(
            'Kubernetes: liveness, readiness e startup probes',
            'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/',
          ),
        ],
      },
    ],
    project: {
      title: 'Esteira de deploy da API de chamados',
      summary:
        'A API da etapa 02 empacotada em container e publicada na AWS por uma esteira automática. As próximas etapas usam a mesma esteira.',
      repository: 'Mesmo repositório da API de chamados (etapa 02)',
      requirements: [
        'docker compose up sobe API e banco localmente',
        'O Pull Request só entra com lint e testes verdes',
        'O merge na main publica na AWS',
        'Chaves fora da imagem e do repositório',
        'Alerta de orçamento criado antes do primeiro recurso',
        'Health check e um passo a passo para voltar à versão anterior',
        'Pronto quando: O endereço abre e uma mudança chega ao ar sem passo manual.',
      ],
      stack: [
        'Docker',
        'GitHub Actions',
        'AWS',
        'PostgreSQL gerenciado (Supabase ou RDS)',
      ],
      deliverable,
    },
  },
  {
    number: '04',
    slug: 'react-e-typescript',
    title: 'REACT E TYPESCRIPT',
    summary:
      'Etapa curta, para provar o que você já usa. React aparece em 20% das vagas de IA e em 64% das full stack do Brasil, a sua segunda porta de entrada.',
    tone: 'amber',
    phase: 1,
    label: 'Etapa',
    priority: 'alto',
    resources: [
      doc('React: aprenda React', 'https://react.dev/learn'),
      doc(
        'TypeScript Handbook: Narrowing',
        'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
      ),
      doc(
        'TanStack Query: documentação oficial',
        'https://tanstack.com/query/latest',
      ),
      doc('Zod: uso básico', 'https://zod.dev/basics'),
    ],
    topics: [
      {
        id: '04-typescript-estrito',
        code: '04.1',
        title: 'TypeScript estrito e Zod',
        side: 'left',
        level: 'jr',
        summary:
          'Tipar as respostas da API sem usar any e validar o que chega com Zod. O erro aparece quando o back-end muda e a tela não.',
        tags: ['typescript', 'tipos', 'narrowing'],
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
        id: '04-componentes-hooks-estado',
        code: '04.2',
        title: 'Componentes, hooks e estado',
        side: 'left',
        level: 'jr',
        summary:
          'Dividir a tela em partes e controlar o que muda. É o que se pede em um teste técnico de React.',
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
        id: '04-react-query',
        code: '04.3',
        title: 'Dados do servidor com React Query',
        side: 'left',
        level: 'jr',
        summary:
          'Buscar, guardar em cache e atualizar dados da API. Trata carregamento e erro sem código repetido.',
        tags: ['react', 'tanstack query', 'cache', 'api'],
        resources: [
          doc(
            'TanStack Query: documentação oficial',
            'https://tanstack.com/query/latest',
          ),
        ],
      },
      {
        id: '04-formularios-validacao',
        code: '04.4',
        title: 'Formulários e login',
        side: 'right',
        level: 'jr',
        summary:
          'Validar dados na tela e proteger páginas. O painel de aprovação do agente vai precisar disso.',
        tags: ['react', 'formulários', 'login'],
        resources: [
          doc(
            'React Hook Form: documentação oficial',
            'https://react-hook-form.com',
          ),
        ],
      },
      {
        id: '04-estados-ia',
        code: '04.5',
        title: 'Carregando, erro e vazio',
        side: 'right',
        level: 'jr',
        summary:
          'Tratar todos os estados de uma tela, não só o que deu certo. É o que separa uma demo de um produto.',
        tags: ['react', 'ux', 'estados'],
        resources: [],
      },
    ],
    project: {
      title: 'Painel de chamados',
      summary:
        'Uma tela para o atendente entrar, buscar, abrir e responder chamados da API que já está no ar. Comece sem curso e sem IA: esse é o teste da etapa.',
      repository: 'Repositório novo, ligado à API de chamados',
      requirements: [
        'Login e lista vinda da API, com busca e filtro',
        'Formulário com validação e mensagens de erro claras',
        'Carregamento, erro e vazio tratados em todas as telas',
        'TypeScript estrito, sem nenhum any',
        'Funciona pelo teclado e no celular',
        'Pronto quando: A tela funciona sem tutorial. Se travar, estude só o ponto em que travou e volte.',
      ],
      stack: ['React', 'TypeScript', 'TanStack Query', 'Zod'],
      deliverable,
    },
  },
  {
    number: '05',
    slug: 'llms-e-rag',
    title: 'LLMS E RAG',
    summary:
      'LLMs aparecem em 85% das vagas de IA do Brasil e RAG em 59%. A IA passa a responder com os documentos certos e a mostrar a fonte.',
    tone: 'teal',
    phase: 1,
    label: 'Etapa',
    priority: 'crítico',
    resources: [
      doc(
        'pgvector: repositório oficial',
        'https://github.com/pgvector/pgvector',
      ),
      doc(
        'Gemini API: embeddings',
        'https://ai.google.dev/gemini-api/docs/embeddings',
      ),
      doc(
        'Gemini API: saída estruturada',
        'https://ai.google.dev/gemini-api/docs/structured-output',
      ),
      doc(
        'Gemini API: entendendo tokens',
        'https://ai.google.dev/gemini-api/docs/tokens',
      ),
    ],
    topics: [
      {
        id: '05-tokens-contexto-custo',
        code: '05.1',
        title: 'Tokens, contexto e custo',
        side: 'left',
        level: 'jr',
        summary:
          'Entender como o texto vira tokens e prever o custo antes de rodar. Você precisa estimar o gasto antes de publicar.',
        tags: ['llm', 'tokens', 'custo'],
        resources: [
          doc(
            'Gemini API: entendendo tokens',
            'https://ai.google.dev/gemini-api/docs/tokens',
          ),
        ],
      },
      {
        id: '05-apis-llm',
        code: '05.2',
        title: 'APIs de LLM e troca de modelo',
        side: 'left',
        level: 'jr',
        summary:
          'Chamar o modelo pelo código e trocar de fornecedor mudando um arquivo só. Deixe pronto para Gemini, OpenAI, Claude ou Azure OpenAI.',
        tags: ['llm', 'api', 'gemini', 'openai'],
        resources: [],
      },
      {
        id: '05-prompt-engineering',
        code: '05.3',
        title: 'Prompts versionados',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever instruções claras, com exemplos e limites, e guardar cada versão no Git. Prompt aparece em 40% das vagas de IA.',
        tags: ['llm', 'prompt', 'versionamento'],
        resources: [],
      },
      {
        id: '05-saida-estruturada',
        code: '05.4',
        title: 'Saída estruturada em JSON',
        side: 'left',
        level: 'jr',
        summary:
          'Exigir uma resposta que siga um modelo Pydantic e validar antes de usar. Sem isso, o resto do sistema não pode confiar na resposta.',
        tags: ['llm', 'json', 'pydantic'],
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
        id: '05-erros-retry-limites',
        code: '05.5',
        title: 'Erros, limites e novas tentativas',
        side: 'left',
        level: 'jr',
        summary:
          'Tratar timeout, limite de uso e resposta inválida, tentando de novo com espera. A API do modelo vai falhar em algum momento.',
        tags: ['retry', 'timeout', 'rate limit'],
        resources: [],
      },
      {
        id: '05-chat-streaming',
        code: '05.6',
        title: 'Chat com streaming',
        side: 'left',
        level: 'jr',
        summary:
          'Mostrar a resposta chegando aos poucos, com botão de parar. A pessoa espera menos e percebe que o sistema está trabalhando.',
        tags: ['react', 'chat', 'streaming'],
        resources: [],
      },
      {
        id: '05-privacidade-dados',
        code: '05.7',
        title: 'LGPD: o que não enviar ao modelo',
        side: 'left',
        level: 'jr',
        summary:
          'Coletar o mínimo e remover dados pessoais antes da chamada. No plano grátis do Gemini, o conteúdo pode ser usado para melhorar os produtos.',
        tags: ['privacidade', 'dados pessoais', 'llm'],
        resources: [],
      },
      {
        id: '05-embeddings',
        code: '05.8',
        title: 'Embeddings',
        side: 'right',
        level: 'jr',
        summary:
          'Transformar textos em números que ficam próximos quando o sentido é parecido. É a base da busca por significado.',
        tags: ['embeddings', 'vetores', 'busca semântica'],
        resources: [
          doc(
            'Gemini API: embeddings',
            'https://ai.google.dev/gemini-api/docs/embeddings',
          ),
        ],
      },
      {
        id: '05-vector-databases-pgvector',
        code: '05.9',
        title: 'pgvector no PostgreSQL',
        side: 'right',
        level: 'jr',
        summary:
          'Guardar e buscar embeddings no banco que você já conhece. Os cursos usam outros bancos; aprenda este pela documentação.',
        tags: ['pgvector', 'vector database', 'postgres'],
        resources: [
          doc(
            'pgvector: repositório oficial',
            'https://github.com/pgvector/pgvector',
          ),
        ],
      },
      {
        id: '05-ingestao-chunking',
        code: '05.10',
        title: 'Ingestão e chunking',
        side: 'right',
        level: 'jr',
        summary:
          'Dividir o documento em trechos e testar pelo menos 3 formas de cortar. Trecho mal cortado é causa comum de resposta ruim.',
        tags: ['rag', 'ingestão', 'chunking'],
        resources: [],
      },
      {
        id: '05-rag-sem-framework',
        code: '05.11',
        title: 'RAG do zero, sem framework',
        side: 'right',
        level: 'jr',
        summary:
          'Buscar os trechos, montar o prompt e gerar a resposta com o seu próprio código. Assim você consegue explicar cada passo na entrevista.',
        tags: ['rag', 'python', 'prompt'],
        resources: [],
      },
      {
        id: '05-reranking-citacoes',
        code: '05.12',
        title: 'Citações e saber dizer “não encontrei”',
        side: 'right',
        level: 'jr',
        summary:
          'Mostrar de qual trecho veio a resposta e recusar quando não houver base. É isso que torna o sistema confiável.',
        tags: ['rag', 'citações', 'confiança'],
        resources: [],
      },
      {
        id: '05-rag-langchain',
        code: '05.13',
        title: 'RAG com LangChain',
        side: 'right',
        level: 'jr',
        summary:
          'Refazer uma parte com o framework e comparar com a sua. LangChain ou LangGraph aparecem em 31% das vagas de IA.',
        tags: ['rag', 'langchain', 'framework'],
        resources: [],
      },
    ],
    project: {
      title: 'Assistente de documentos (vitrine 1)',
      summary:
        'A pessoa envia PDFs, faz perguntas em um chat e recebe a resposta com o trecho de origem. É o primeiro projeto principal do portfólio.',
      repository: 'Repositório novo',
      requirements: [
        'Envio de PDF com chunking e embeddings no pgvector',
        'Chat em React com streaming e fontes clicáveis',
        'Toda resposta cita o trecho e a página',
        'Responde “não encontrei” quando não há base',
        '3 formas de cortar o texto comparadas, com a escolha explicada',
        '30 perguntas com resposta esperada e a taxa de acerto no README',
        'Trocar de modelo mexe em um arquivo só',
        'Cada usuário só consulta os próprios documentos',
        'No ar pela esteira da etapa 03',
        'Pronto quando: Alguém de fora usa o link sem ajuda, e o README mostra o acerto antes e depois de uma melhoria.',
      ],
      stack: [
        'FastAPI',
        'PostgreSQL',
        'pgvector',
        'Gemini API',
        'React',
        'Docker',
      ],
      deliverable,
    },
  },
  {
    number: '06',
    slug: 'agentes-tool-calling-e-mcp',
    title: 'AGENTES, TOOL CALLING E MCP',
    summary:
      'Agentes aparecem em 65% das vagas de IA do Brasil e em 73% das júnior e pleno. A IA deixa de só responder e passa a agir, com limites.',
    tone: 'red',
    phase: 1,
    label: 'Etapa',
    priority: 'crítico',
    resources: [
      doc(
        'Gemini API: function calling',
        'https://ai.google.dev/gemini-api/docs/function-calling',
      ),
      doc(
        'LangGraph: visão geral',
        'https://docs.langchain.com/oss/python/langgraph/overview',
      ),
      doc(
        'Model Context Protocol: documentação oficial',
        'https://modelcontextprotocol.io',
      ),
      doc(
        'OWASP Top 10 para aplicações com LLM',
        'https://genai.owasp.org/llm-top-10/',
      ),
    ],
    topics: [
      {
        id: '06-tool-calling',
        code: '06.1',
        title: 'Tool calling',
        side: 'left',
        level: 'jr',
        summary:
          'Descrever funções que o modelo pode pedir para usar, enquanto o seu código valida e executa. É a peça central de um agente.',
        tags: ['agentes', 'tool calling', 'llm'],
        resources: [
          doc(
            'Gemini API: function calling',
            'https://ai.google.dev/gemini-api/docs/function-calling',
          ),
        ],
      },
      {
        id: '06-agentes-multiagente',
        code: '06.2',
        title: 'O ciclo do agente, feito à mão',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever o laço de decidir, usar a ferramenta e olhar o resultado. Saber quando um fluxo fixo resolve melhor conta pontos na entrevista.',
        tags: ['agentes', 'ciclo', 'arquitetura'],
        resources: [],
      },
      {
        id: '06-langgraph',
        code: '06.3',
        title: 'LangGraph: estado e retomada',
        side: 'left',
        level: 'jr',
        summary:
          'Refazer o agente como um grafo que salva o progresso e continua depois de uma falha. Confira o código na documentação atual, porque muda rápido.',
        tags: ['langgraph', 'estado', 'checkpoint'],
        resources: [
          doc(
            'LangGraph: documentação oficial',
            'https://langchain-ai.github.io/langgraph/',
          ),
        ],
      },
      {
        id: '06-aprovacao-humana',
        code: '06.4',
        title: 'Aprovação humana',
        side: 'left',
        level: 'jr',
        summary:
          'Pausar antes de ações sensíveis e esperar o sim de uma pessoa. É o jeito seguro de dar poder a um agente.',
        tags: ['agentes', 'human-in-the-loop', 'segurança'],
        resources: [],
      },
      {
        id: '06-mcp',
        code: '06.5',
        title: 'MCP: servidor e cliente',
        side: 'right',
        level: 'jr',
        summary:
          'Expor as suas ferramentas em um padrão que outros agentes entendem. Aparece em 33% das vagas de IA do Brasil.',
        tags: ['mcp', 'agentes', 'integração'],
        resources: [
          doc(
            'Model Context Protocol: documentação oficial',
            'https://modelcontextprotocol.io',
          ),
        ],
      },
      {
        id: '06-erros-ferramentas',
        code: '06.6',
        title: 'Falhas e ações repetidas',
        side: 'right',
        level: 'jr',
        summary:
          'Tratar ferramenta fora do ar e impedir que a mesma ação rode duas vezes. Teste quebrando de propósito.',
        tags: ['agentes', 'erros', 'idempotência'],
        resources: [],
      },
      {
        id: '06-agentes-producao',
        code: '06.7',
        title: 'Limite de passos, tempo e gasto',
        side: 'right',
        level: 'jr',
        summary:
          'Definir o máximo de passos, tempo e custo por execução. Sem limite, um laço infinito vira conta alta.',
        tags: ['agentes', 'limites', 'custo'],
        resources: [],
      },
      {
        id: '06-guardrails-prompt-injection',
        code: '06.8',
        title: 'Prompt injection',
        side: 'right',
        level: 'jr',
        summary:
          'Tratar documento, e-mail e página como texto não confiável, porque podem trazer ordens escondidas. É o risco número 1 da lista da OWASP para LLMs.',
        tags: ['segurança', 'prompt injection', 'owasp'],
        resources: [
          doc(
            'OWASP Top 10 para aplicações com LLM',
            'https://genai.owasp.org/llm-top-10/',
          ),
        ],
      },
    ],
    project: {
      title: 'Agente de triagem de suporte (vitrine 2)',
      summary:
        'Um chamado chega, o agente classifica, consulta o pedido e propõe uma ação. Uma pessoa aprova ou recusa no painel. É o segundo projeto principal do portfólio.',
      repository: 'Repositório novo',
      requirements: [
        'Usa a API de chamados da etapa 02 e o painel da etapa 04',
        'Pelo menos 3 ferramentas, com argumentos validados',
        'Nenhuma ação sensível roda sem aprovação',
        'O painel mostra cada passo do agente',
        'Continua de onde parou depois de uma falha',
        'Limite de passos, tempo e gasto por execução',
        'Ferramentas expostas também por um servidor MCP',
        '5 tentativas de prompt injection testadas',
        'Pronto quando: Alguém usa o painel do começo ao fim sem a sua ajuda.',
      ],
      stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'MCP', 'React'],
      deliverable,
    },
  },
  {
    number: '07',
    slug: 'evals',
    title: 'EVALS',
    summary:
      'Evals aparecem em 25% das vagas de IA do Brasil e em 39% das de fora. Aqui você troca “parece bom” por uma nota medida.',
    tone: 'blue',
    phase: 1,
    label: 'Etapa',
    priority: 'crítico',
    resources: [
      doc(
        'Deepeval: primeiros passos',
        'https://deepeval.com/docs/getting-started',
      ),
      doc('Langfuse: documentação oficial', 'https://langfuse.com/docs'),
      doc(
        'Google: acurácia, precisão e recall',
        'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
      ),
    ],
    topics: [
      {
        id: '07-evals-golden-set',
        code: '07.1',
        title: 'Conjunto de testes (golden set)',
        side: 'left',
        level: 'jr',
        summary:
          'Juntar casos reais e difíceis com a resposta esperada. É a régua que diz se uma mudança melhorou ou piorou.',
        tags: ['evals', 'golden set', 'qualidade'],
        resources: [],
      },
      {
        id: '07-avaliacao-rag',
        code: '07.2',
        title: 'Avaliar busca e resposta em separado',
        side: 'left',
        level: 'jr',
        summary:
          'Medir se o trecho certo foi encontrado e, depois, se a resposta está correta. Sem separar, você não sabe o que consertar.',
        tags: ['rag', 'evals', 'métricas'],
        resources: [],
      },
      {
        id: '07-avaliacao-agentes',
        code: '07.3',
        title: 'Avaliar agentes',
        side: 'left',
        level: 'jr',
        summary:
          'Medir se a tarefa foi concluída, em quantos passos e a que custo. Olhar só a resposta final esconde problemas.',
        tags: ['evals', 'agentes', 'qualidade'],
        resources: [],
      },
      {
        id: '07-llm-as-judge',
        code: '07.4',
        title: 'LLM como avaliador',
        side: 'left',
        level: 'jr',
        summary:
          'Usar um modelo para dar nota a respostas abertas e conferir parte das notas à mão. A nota do modelo também erra.',
        tags: ['evals', 'llm-as-judge', 'qualidade'],
        resources: [],
      },
      {
        id: '07-evals-ci',
        code: '07.5',
        title: 'Evals no CI',
        side: 'right',
        level: 'jr',
        summary:
          'Rodar a avaliação no Pull Request e avisar quando a qualidade cair. Assim, uma mudança de prompt passa por teste, como código.',
        tags: ['evals', 'ci', 'regressão'],
        resources: [
          doc(
            'GitHub Actions: documentação oficial',
            'https://docs.github.com/actions',
          ),
        ],
      },
      {
        id: '07-observabilidade-llm',
        code: '07.6',
        title: 'Custo e tempo por resposta',
        side: 'right',
        level: 'jr',
        summary:
          'Registrar tokens, custo e tempo de cada chamada. Observabilidade aparece em 44% das vagas de IA; o básico entra já na fase 1.',
        tags: ['observabilidade', 'custo', 'latência'],
        resources: [
          doc(
            'OpenTelemetry: convenções semânticas para IA generativa',
            'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
          ),
        ],
      },
      {
        id: '07-precisao-recall',
        code: '07.7',
        title: 'Precisão, recall, treino e teste',
        side: 'right',
        level: 'jr',
        summary:
          'Saber o que cada medida mostra e por que não se testa com os dados usados para ajustar. Serve para o RAG e para a entrevista.',
        tags: ['métricas', 'precisão', 'recall'],
        resources: [],
      },
      {
        id: '07-prompt-rag-fine-tuning',
        code: '07.8',
        title: 'Prompt, RAG ou fine-tuning',
        side: 'right',
        level: 'jr',
        summary:
          'Explicar quando usar cada um. Falta de informação costuma pedir RAG; formato ou estilo fixo pode pedir fine-tuning.',
        tags: ['prompt', 'rag', 'fine-tuning'],
        resources: [],
      },
    ],
    project: {
      title: 'Laboratório de testes de IA',
      summary:
        'Uma ferramenta que roda os mesmos casos em duas versões e mostra qual foi melhor em acerto, custo e tempo. Você aplica nas duas vitrines.',
      repository: 'Repositório novo',
      requirements: [
        'Lê os casos de um arquivo e aceita qualquer API como alvo',
        '50 casos para o assistente e 30 para o agente',
        'Mostra os casos que pioraram, não só a média',
        'Nota do modelo avaliador conferida por você em 20 casos',
        'Custo e tempo por resposta registrados',
        'Roda no GitHub Actions e avisa quando o acerto cai',
        'Pronto quando: Os números das duas vitrines estão no README delas, com o que você mudou por causa deles.',
      ],
      stack: ['Python', 'Deepeval', 'GitHub Actions'],
      deliverable,
    },
  },
  {
    number: '08',
    slug: 'automacao-com-n8n',
    title: 'AUTOMAÇÃO COM N8N',
    summary:
      'Low-code aparece em 27% das vagas de IA júnior e pleno do Brasil. Etapa pequena, que abre a porta de “analista de automação com IA”.',
    tone: 'sand',
    phase: 1,
    label: 'Etapa',
    priority: 'médio',
    resources: [
      doc('n8n: documentação oficial', 'https://docs.n8n.io'),
      doc(
        'GitHub: validar entregas de webhook',
        'https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries',
      ),
    ],
    topics: [
      {
        id: '08-n8n',
        code: '08.1',
        title: 'Fluxos no n8n',
        side: 'left',
        level: 'jr',
        summary:
          'Ligar sistemas em um fluxo visual e chamar a sua API no meio. Você entrega rápido o que levaria mais tempo em código.',
        tags: ['n8n', 'low-code', 'automação'],
        resources: [],
      },
      {
        id: '08-webhooks',
        code: '08.2',
        title: 'Webhooks',
        side: 'left',
        level: 'jr',
        summary:
          'Receber avisos de outros sistemas e confirmar que são legítimos. É por aqui que uma mensagem costuma chegar até o agente.',
        tags: ['webhook', 'integração', 'assinatura'],
        resources: [],
      },
      {
        id: '08-n8n-falhas',
        code: '08.3',
        title: 'Falhas e avisos no fluxo',
        side: 'right',
        level: 'jr',
        summary:
          'Tentar de novo quando um passo falha e avisar alguém se continuar falhando. Automação que quebra em silêncio é pior que tarefa manual.',
        tags: ['n8n', 'erros', 'alertas'],
        resources: [],
      },
      {
        id: '08-codigo-ou-low-code',
        code: '08.4',
        title: 'Código ou low-code',
        side: 'right',
        level: 'jr',
        summary:
          'Escolher entre n8n e Python e explicar o motivo. Fluxo simples vai bem no n8n; regra complexa e teste pedem código.',
        tags: ['low-code', 'n8n', 'python'],
        resources: [],
      },
    ],
    project: {
      title: 'Entrada automática de chamados',
      summary:
        'Um formulário ou e-mail chega ao n8n, que chama o agente da etapa 06, registra o chamado e avisa a equipe.',
      repository: 'Mesmo repositório do agente (etapa 06)',
      requirements: [
        'Entrada por webhook, com verificação de origem',
        'O n8n chama a API do agente; a regra de negócio fica no código',
        'Nova tentativa quando a API falha e aviso se continuar falhando',
        'A mesma mensagem enviada duas vezes não cria dois chamados',
        'Fluxo exportado em JSON no repositório, sem chaves',
        'Pronto quando: Uma mensagem de teste percorre o caminho inteiro sozinha, e uma falha provocada gera o aviso.',
      ],
      stack: ['n8n', 'Webhooks', 'API do agente'],
      deliverable,
    },
  },
  {
    number: '09',
    slug: 'codigo-banco-e-ci-cd',
    title: 'CÓDIGO, BANCO E CI/CD',
    summary:
      'CI/CD está em 41% das vagas de IA do Brasil. Escolha este módulo para deixar um projeto que já funciona rápido e fácil de mudar.',
    tone: 'green',
    phase: 2,
    label: 'Módulo',
    priority: 'escolha',
    resources: [
      doc(
        'PostgreSQL: usando EXPLAIN',
        'https://www.postgresql.org/docs/current/using-explain.html',
      ),
      doc(
        'Testcontainers: primeiros passos com Python',
        'https://testcontainers.com/guides/getting-started-with-testcontainers-for-python/',
      ),
      doc(
        'GitHub Actions: documentação oficial',
        'https://docs.github.com/actions',
      ),
    ],
    topics: [
      {
        id: '09-clean-code-solid',
        code: '09.1',
        title: 'SOLID aplicado',
        side: 'left',
        level: 'pleno',
        summary:
          'Organizar o código para trocar uma peça sem mexer nas outras. O teste é trocar o fornecedor do modelo em um arquivo só.',
        tags: ['solid', 'arquitetura', 'python'],
        resources: [],
      },
      {
        id: '09-testcontainers',
        code: '09.2',
        title: 'Testes com banco real',
        side: 'left',
        level: 'pleno',
        summary:
          'Rodar os testes contra um PostgreSQL de verdade, em container. Pega erros que um banco simulado esconde.',
        tags: ['testes', 'postgres', 'containers'],
        resources: [],
      },
      {
        id: '09-entrega-continua',
        code: '09.3',
        title: 'Entrega contínua com retorno',
        side: 'left',
        level: 'pleno',
        summary:
          'Publicar aos poucos e voltar sozinho quando a nova versão falha. Você passa a publicar sem medo.',
        tags: ['cd', 'deploy', 'rollback'],
        resources: [],
      },
      {
        id: '09-indices-explain',
        code: '09.4',
        title: 'Índices e EXPLAIN',
        side: 'right',
        level: 'pleno',
        summary:
          'Descobrir por que uma consulta está lenta, criar o índice certo e provar o ganho com números.',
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
        id: '09-transacoes-locks',
        code: '09.5',
        title: 'Transações',
        side: 'right',
        level: 'pleno',
        summary:
          'Garantir que várias mudanças aconteçam juntas ou não aconteçam, mesmo com dois acessos ao mesmo tempo.',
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
        id: '09-sql-avancado',
        code: '09.6',
        title: 'CTEs e window functions',
        side: 'right',
        level: 'pleno',
        summary:
          'Dividir consultas grandes e comparar linhas entre si. Útil para relatórios e para analisar o uso do seu sistema.',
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
    ],
    project: {
      title: 'Assistente, versão 2',
      summary:
        'O assistente de documentos reorganizado e mais rápido, sem mudar o que o usuário vê.',
      repository: 'Repositório da vitrine 1',
      requirements: [
        'Trocar de modelo mexe em um arquivo só, com teste',
        'Uma consulta lenta melhorada, com EXPLAIN antes e depois',
        'Testes de integração com PostgreSQL em container',
        'Deploy com volta automática à versão anterior',
        'Pronto quando: O README mostra o tempo da consulta antes e depois, e uma falha provocada volta sozinha.',
      ],
      stack: ['Python', 'PostgreSQL', 'Testcontainers', 'GitHub Actions'],
      deliverable,
    },
  },
  {
    number: '10',
    slug: 'seguranca-e-observabilidade',
    title: 'SEGURANÇA E OBSERVABILIDADE',
    summary:
      'Observabilidade sobe de 23% nas vagas de IA pleno para 56% nas sênior. Escolha este módulo quando houver usuários de verdade.',
    tone: 'violet',
    phase: 2,
    label: 'Módulo',
    priority: 'escolha',
    resources: [
      doc(
        'OWASP Top 10 para aplicações com LLM',
        'https://genai.owasp.org/llm-top-10/',
      ),
      doc('Langfuse: documentação oficial', 'https://langfuse.com/docs'),
      doc(
        'Model Context Protocol: documentação oficial',
        'https://modelcontextprotocol.io',
      ),
      doc(
        'LGPD: texto da Lei nº 13.709/2018',
        'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
      ),
    ],
    topics: [
      {
        id: '10-owasp-llm',
        code: '10.1',
        title: 'OWASP para LLMs',
        side: 'left',
        level: 'pleno',
        summary:
          'Conhecer os 10 riscos principais e checar cada um no seu projeto. Vira uma lista de verificação antes de publicar.',
        tags: ['segurança', 'owasp', 'llm'],
        resources: [],
      },
      {
        id: '10-permissoes-ferramentas',
        code: '10.2',
        title: 'Permissões das ferramentas',
        side: 'left',
        level: 'pleno',
        summary:
          'Dar ao agente só o acesso necessário para a tarefa. Isso limita o estrago quando a validação falha.',
        tags: ['segurança', 'permissões', 'agentes'],
        resources: [],
      },
      {
        id: '10-lgpd',
        code: '10.3',
        title: 'LGPD na prática',
        side: 'left',
        level: 'pleno',
        summary:
          'Saber por que você guarda cada dado, por quanto tempo, e conseguir apagar. Vale para o banco, os logs e o que vai ao modelo.',
        tags: ['lgpd', 'privacidade', 'dados pessoais'],
        resources: [],
      },
      {
        id: '10-traces-langfuse',
        code: '10.4',
        title: 'Traces com Langfuse',
        side: 'right',
        level: 'pleno',
        summary:
          'Ver cada chamada, ferramenta, tempo e gasto de uma execução. Sem isso, depurar um agente é adivinhação.',
        tags: ['traces', 'langfuse', 'observabilidade'],
        resources: [],
      },
      {
        id: '10-alertas-custo-latencia',
        code: '10.5',
        title: 'Alertas de custo e lentidão',
        side: 'right',
        level: 'pleno',
        summary:
          'Ser avisado antes do usuário reclamar. Escolha poucos alertas, que peçam uma ação.',
        tags: ['alertas', 'custo', 'latência'],
        resources: [],
      },
      {
        id: '10-servidor-mcp-seguro',
        code: '10.6',
        title: 'Servidor MCP com autenticação',
        side: 'right',
        level: 'pleno',
        summary:
          'Exigir identidade e permissão em cada ferramenta exposta. Um servidor MCP aberto é uma porta aberta.',
        tags: ['mcp', 'autenticação', 'segurança'],
        resources: [],
      },
    ],
    project: {
      title: 'Agente blindado',
      summary: 'O agente de triagem atacado, corrigido e monitorado.',
      repository: 'Repositório da vitrine 2',
      requirements: [
        '30 ataques em um arquivo, rodando no CI',
        'Cada ferramenta com a permissão mínima, com teste',
        'Traces com custo e tempo de cada execução',
        '2 alertas que chegam até você',
        'Servidor MCP com autenticação',
        'Rotina que apaga os dados de um cliente',
        'Pronto quando: O README mostra quantos ataques passavam antes e quantos passam agora.',
      ],
      stack: ['Python', 'Langfuse', 'MCP', 'GitHub Actions'],
      deliverable,
    },
  },
  {
    number: '11',
    slug: 'aws-terraform-filas-e-azure',
    title: 'AWS, TERRAFORM, FILAS E AZURE',
    summary:
      'AWS aparece em 41% das vagas de IA do Brasil e Azure em 39%. Aprenda bem a AWS e saiba usar o Azure OpenAI.',
    tone: 'navy',
    phase: 2,
    label: 'Módulo',
    priority: 'escolha',
    resources: [
      doc(
        'Terraform: primeiros passos na AWS',
        'https://developer.hashicorp.com/terraform/tutorials/aws-get-started',
      ),
      doc(
        'Azure OpenAI: modelos de chat',
        'https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/chatgpt',
      ),
      doc(
        'Amazon SQS: guia do desenvolvedor',
        'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html',
      ),
    ],
    topics: [
      {
        id: '11-s3',
        code: '11.1',
        title: 'Arquivos no S3',
        side: 'left',
        level: 'pleno',
        summary:
          'Guardar os PDFs fora do servidor, em bucket privado e com link temporário. Quase toda aplicação com documentos precisa disso.',
        tags: ['aws', 's3', 'armazenamento'],
        resources: [
          doc(
            'Amazon S3: documentação oficial',
            'https://docs.aws.amazon.com/s3/',
          ),
        ],
      },
      {
        id: '11-banco-producao',
        code: '11.2',
        title: 'Banco em produção',
        side: 'left',
        level: 'pleno',
        summary:
          'Rodar o PostgreSQL gerenciado, com backup testado. Backup que nunca foi restaurado não conta.',
        tags: ['postgres', 'backup', 'rds'],
        resources: [],
      },
      {
        id: '11-filas-sqs',
        code: '11.3',
        title: 'Filas com SQS',
        side: 'left',
        level: 'pleno',
        summary:
          'Processar tarefas demoradas em segundo plano. Quem envia 500 PDFs não pode ficar esperando a tela.',
        tags: ['aws', 'sqs', 'filas'],
        resources: [],
      },
      {
        id: '11-bedrock',
        code: '11.4',
        title: 'Modelos pelo Amazon Bedrock',
        side: 'right',
        level: 'pleno',
        summary:
          'Usar modelos pela conta AWS da empresa, com as mesmas permissões e a mesma fatura.',
        tags: ['aws', 'bedrock', 'llm'],
        resources: [],
      },
      {
        id: '11-terraform',
        code: '11.5',
        title: 'Terraform',
        side: 'right',
        level: 'pleno',
        summary:
          'Descrever a infraestrutura em código para recriar tudo e revisar mudanças. É o primeiro corte se este módulo ficar grande.',
        tags: ['terraform', 'infra como código', 'aws'],
        resources: [],
      },
      {
        id: '11-azure-openai',
        code: '11.6',
        title: 'Azure OpenAI na prática',
        side: 'right',
        level: 'pleno',
        summary:
          'Ligar o seu projeto ao Azure OpenAI usando a troca de modelo que já existe. Não é outra trilha: é um exercício.',
        tags: ['azure', 'openai', 'llm'],
        resources: [],
      },
    ],
    project: {
      title: 'Ingestão em fila na AWS',
      summary:
        'O envio de PDFs do assistente passa a ser processado em segundo plano, com a infraestrutura em código.',
      repository: 'Repositório da vitrine 1',
      requirements: [
        '500 PDFs fictícios processados sem travar a tela',
        'PDF com erro vai para uma fila separada, sem parar os outros',
        'Infraestrutura criada e destruída com Terraform',
        'Mesmo conjunto de testes rodado no Bedrock ou Gemini e no Azure OpenAI',
        'Alerta de orçamento nas duas clouds',
        'Pronto quando: Você destrói tudo, recria com um comando e o envio volta a funcionar.',
      ],
      stack: ['AWS (S3, SQS, RDS)', 'Terraform', 'Azure OpenAI'],
      deliverable,
    },
  },
  {
    number: '12',
    slug: 'arquitetura-e-system-design',
    title: 'ARQUITETURA E SYSTEM DESIGN',
    summary:
      'Sistemas distribuídos e design aparecem em 36% das vagas de IA de fora. Escolha este módulo antes de entrevistas para pleno.',
    tone: 'amber',
    phase: 2,
    label: 'Módulo',
    priority: 'escolha',
    resources: [
      doc(
        'System Design Primer',
        'https://github.com/donnemartin/system-design-primer',
      ),
      doc(
        'PostgreSQL: busca textual',
        'https://www.postgresql.org/docs/current/textsearch.html',
      ),
      doc('ADR: registro de decisões de arquitetura', 'https://adr.github.io'),
    ],
    topics: [
      {
        id: '12-padroes-arquiteturais',
        code: '12.1',
        title: 'Padrões de arquitetura',
        side: 'left',
        level: 'pleno',
        summary:
          'Conhecer as formas comuns de dividir um sistema e o preço de cada uma. Inclui saber dizer por que não usar microsserviços.',
        tags: ['arquitetura', 'monólito', 'microsserviços'],
        resources: [],
      },
      {
        id: '12-system-design-cache-filas-lb',
        code: '12.2',
        title: 'System design de IA',
        side: 'left',
        level: 'pleno',
        summary:
          'Desenhar um sistema com LLM em voz alta: dados, modelo, cache, fila e falhas. É tema comum de entrevista.',
        tags: ['system design', 'cache', 'filas'],
        resources: [],
      },
      {
        id: '12-adrs-trade-offs',
        code: '12.3',
        title: 'Decisões registradas (ADR)',
        side: 'left',
        level: 'pleno',
        summary:
          'Escrever em uma página o que decidiu, o que descartou e por quê. Mostra raciocínio melhor que diagrama bonito.',
        tags: ['adr', 'decisões', 'documentação'],
        resources: [],
      },
      {
        id: '12-custo-cache-escala',
        code: '12.4',
        title: 'Custo, cache e escala',
        side: 'right',
        level: 'pleno',
        summary:
          'Calcular quanto custa atender 10 mil usuários e reduzir a conta sem perder qualidade.',
        tags: ['custo', 'cache', 'escala'],
        resources: [],
      },
      {
        id: '12-resiliencia',
        code: '12.5',
        title: 'Plano B quando o modelo cai',
        side: 'right',
        level: 'pleno',
        summary:
          'Trocar de modelo, responder parcialmente ou avisar. O usuário não pode ver um erro cru.',
        tags: ['resiliência', 'fallback', 'llm'],
        resources: [],
      },
      {
        id: '12-chunking-busca-hibrida',
        code: '12.6',
        title: 'Busca híbrida e reranking',
        side: 'right',
        level: 'pleno',
        summary:
          'Somar busca por palavra e por sentido e reordenar os resultados. Use só se o seu conjunto de testes mostrar ganho.',
        tags: ['rag', 'busca híbrida', 'reranking'],
        resources: [
          doc(
            'PostgreSQL: busca textual',
            'https://www.postgresql.org/docs/current/textsearch.html',
          ),
        ],
      },
    ],
    project: {
      title: 'Plano para 10 mil usuários',
      summary:
        'Um teste de carga em uma vitrine, as correções que ele pedir e o documento que explica as decisões.',
      repository: 'Repositório da vitrine que tiver mais uso',
      requirements: [
        'Custo por mês estimado para 100, 1 mil e 10 mil usuários',
        'Cache e troca de modelo funcionando',
        'Teste de carga antes e depois, com chamadas ao modelo simuladas',
        'Busca híbrida comparada com a atual no conjunto de testes',
        '3 decisões registradas, cada uma com a alternativa descartada',
        'Pronto quando: Você apresenta o desenho em voz alta, sem ler, e responde “por que não de outro jeito?”.',
      ],
      stack: [
        'Python',
        'PostgreSQL',
        'Redis ou cache no banco',
        'Locust ou k6',
      ],
      deliverable,
    },
  },
  {
    number: '13',
    slug: 'ml-basico-e-fine-tuning',
    title: 'ML BÁSICO E FINE-TUNING',
    summary:
      'Fine-tuning aparece em 10% das vagas de IA do Brasil e em nenhuma júnior ou pleno. Serve para saber quando um modelo menor resolve melhor.',
    tone: 'teal',
    phase: 2,
    label: 'Módulo',
    priority: 'escolha',
    resources: [
      doc(
        'Google: curso de ML, classificação',
        'https://developers.google.com/machine-learning/crash-course/classification',
      ),
      doc(
        'Hugging Face: curso de LLM, fine-tuning',
        'https://huggingface.co/learn/llm-course/en/chapter11/1',
      ),
      doc(
        'scikit-learn: guia do usuário',
        'https://scikit-learn.org/stable/user_guide.html',
      ),
    ],
    topics: [
      {
        id: '13-amostragem',
        code: '13.1',
        title: 'Amostragem e margem de erro',
        side: 'left',
        level: 'pleno',
        summary:
          'Saber se 30 perguntas bastam para confiar na nota ou se a melhora foi sorte. Uso direto nos seus evals.',
        tags: ['estatística', 'amostragem', 'evals'],
        resources: [],
      },
      {
        id: '13-classificacao-ml',
        code: '13.2',
        title: 'Classificação com ML',
        side: 'left',
        level: 'pleno',
        summary:
          'Treinar um modelo simples para separar mensagens por tipo. Muitas vezes sai mais barato que um LLM.',
        tags: ['ml', 'classificação', 'scikit-learn'],
        resources: [],
      },
      {
        id: '13-metricas-validacao',
        code: '13.3',
        title: 'Validação e métricas',
        side: 'left',
        level: 'pleno',
        summary:
          'Separar treino e teste, usar validação cruzada e escolher a métrica certa para o problema.',
        tags: ['ml', 'métricas', 'validação cruzada'],
        resources: [],
      },
      {
        id: '13-pytorch-basico',
        code: '13.4',
        title: 'Redes neurais com PyTorch',
        side: 'right',
        level: 'pleno',
        summary:
          'Entender como um modelo aprende, com um exemplo pequeno. O objetivo é ler e explicar, não pesquisar.',
        tags: ['pytorch', 'redes neurais'],
        resources: [],
      },
      {
        id: '13-fine-tuning-lora',
        code: '13.5',
        title: 'Fine-tuning com LoRA',
        side: 'right',
        level: 'pleno',
        summary:
          'Ajustar um modelo pequeno para uma tarefa repetitiva. Só vale depois de ter evals, para saber se melhorou.',
        tags: ['fine-tuning', 'lora', 'evals'],
        resources: [],
      },
    ],
    project: {
      title: 'Três jeitos de classificar chamados',
      summary:
        'A mesma tarefa resolvida por um modelo simples, por um LLM com prompt e por um modelo pequeno ajustado.',
      repository: 'Repositório novo',
      requirements: [
        'Mesmos dados de teste para os três',
        'Acerto, custo e tempo em uma tabela',
        'Margem de erro calculada',
        'Escolha final explicada em meia página',
        'Pronto quando: Você explica qual usaria em produção e em que caso mudaria de ideia.',
      ],
      stack: ['scikit-learn', 'PyTorch', 'Hugging Face', 'Python'],
      deliverable,
    },
  },
  {
    number: '14',
    slug: 'kubernetes',
    title: 'KUBERNETES',
    summary:
      'Aparece em 21% das vagas de IA do Brasil, mas em só 7% das júnior e pleno. Deixe por último e faça se o seu emprego usar.',
    tone: 'red',
    phase: 2,
    label: 'Módulo',
    priority: 'por último',
    resources: [
      doc(
        'Kubernetes: tutorial básico',
        'https://kubernetes.io/docs/tutorials/kubernetes-basics/',
      ),
      doc('kind: documentação oficial', 'https://kind.sigs.k8s.io'),
    ],
    topics: [
      {
        id: '14-kubernetes-basico',
        code: '14.1',
        title: 'Pods, Deployments e Services',
        side: 'left',
        level: 'pleno',
        summary:
          'Entender as peças que mantêm um container rodando e acessível. É o vocabulário mínimo para conversar com o time.',
        tags: ['kubernetes', 'pods', 'services'],
        resources: [],
      },
      {
        id: '14-configuracao-segredos',
        code: '14.2',
        title: 'Configuração e segredos',
        side: 'left',
        level: 'pleno',
        summary:
          'Passar configuração e chaves sem colocar nada na imagem. Mesma regra das outras etapas, com outra ferramenta.',
        tags: ['kubernetes', 'configuração', 'segredos'],
        resources: [],
      },
      {
        id: '14-atualizacao-gradual',
        code: '14.3',
        title: 'Atualização gradual e retorno',
        side: 'right',
        level: 'pleno',
        summary:
          'Trocar a versão sem tirar o sistema do ar e voltar quando algo quebra.',
        tags: ['kubernetes', 'deploy', 'rollback'],
        resources: [],
      },
      {
        id: '14-escala-saude',
        code: '14.4',
        title: 'Saúde e escala',
        side: 'right',
        level: 'pleno',
        summary:
          'Reiniciar o que travou e aumentar cópias quando a carga sobe. Meça antes de escalar.',
        tags: ['kubernetes', 'escala', 'health check'],
        resources: [],
      },
    ],
    project: {
      title: 'Agente no Kubernetes local',
      summary:
        'O agente de triagem rodando em um cluster na sua máquina, sem custo de cloud.',
      repository: 'Repositório da vitrine 2',
      requirements: [
        'Sobe com um comando em um cluster kind',
        'Atualiza a versão sem derrubar as requisições em andamento',
        'Volta à versão anterior com um comando',
        'Uma cópia derrubada de propósito volta sozinha',
        'Pronto quando: Você derruba uma parte ao vivo e explica o que o cluster fez para se recuperar.',
      ],
      stack: ['Kubernetes', 'kind', 'Docker'],
      deliverable,
    },
  },
  {
    number: '15',
    slug: 'algoritmos-e-teste-tecnico',
    title: 'ALGORITMOS E TESTE TÉCNICO',
    summary:
      'De 2 a 3 problemas por semana, em Python, da etapa 02 em diante. O objetivo é passar no teste técnico, não virar competidor.',
    tone: 'blue',
    phase: 'continua',
    label: 'Trilha',
    priority: 'médio',
    resources: [
      {
        label: 'NeetCode: problemas por padrão',
        url: 'https://neetcode.io/practice',
        kind: 'tool',
        price: 'Grátis',
      },
      doc(
        'Python: tutorial oficial em português',
        'https://docs.python.org/pt-br/3/tutorial/',
      ),
    ],
    topics: [
      {
        id: '15-arrays-hash-two-pointers',
        code: '15.1',
        title: 'Arrays, hash maps e two pointers',
        side: 'left',
        level: 'jr',
        summary:
          'Resolver buscas e contagens sem percorrer a lista várias vezes. Comece por aqui.',
        tags: ['algoritmos', 'arrays', 'hash map'],
        resources: [
          doc(
            'MDN: Map',
            'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
          ),
        ],
      },
      {
        id: '15-pilhas-filas-arvores',
        code: '15.2',
        title: 'Pilhas, filas, árvores e busca binária',
        side: 'left',
        level: 'jr',
        summary:
          'Escolher a estrutura certa e praticar recursão. Faça depois que o primeiro grupo estiver natural.',
        tags: ['estruturas de dados', 'árvores', 'busca binária'],
        resources: [],
      },
      {
        id: '15-grafos-bfs-dfs',
        code: '15.3',
        title: 'Grafos: BFS e DFS',
        side: 'right',
        level: 'jr',
        summary:
          'Percorrer relações e achar caminhos. Um agente em LangGraph também é um grafo, então a ideia volta.',
        tags: ['grafos', 'bfs', 'dfs'],
        resources: [],
      },
      {
        id: '15-entrevistas-simuladas',
        code: '15.4',
        title: 'Teste técnico em voz alta',
        side: 'right',
        level: 'jr',
        summary:
          'Explicar o raciocínio enquanto resolve, sem consultar nada. O entrevistador avalia como você pensa.',
        tags: ['entrevista', 'comunicação'],
        resources: [],
      },
    ],
    project: {
      title: 'Caderno de problemas',
      summary:
        'Um repositório com os problemas que você resolveu em Python, organizados por padrão e com a explicação nas suas palavras.',
      repository: 'Repositório novo',
      requirements: [
        '80 problemas resolvidos',
        'Cada solução com teste e complexidade comentada',
        'Cada problema errado refeito uma semana depois',
        'Nenhuma solução escrita por IA',
        '4 simulações gravadas',
        'Pronto quando: Você resolve um problema médio explicando em voz alta, sem consultar nada.',
      ],
      stack: ['Python', 'pytest'],
      deliverable,
    },
  },
  {
    number: '16',
    slug: 'portfolio-e-candidaturas',
    title: 'PORTFÓLIO E CANDIDATURAS',
    summary:
      'Comece a se candidatar toda semana assim que a primeira vitrine estiver no ar, na etapa 05. Não espere terminar o roadmap.',
    tone: 'sand',
    phase: 'continua',
    label: 'Trilha',
    priority: 'crítico',
    resources: [
      doc(
        'Google: cursos de escrita técnica',
        'https://developers.google.com/tech-writing',
      ),
      doc(
        'GitHub: conta e perfil',
        'https://docs.github.com/en/account-and-profile',
      ),
    ],
    topics: [
      {
        id: '16-curriculo-linkedin-portfolio',
        code: '16.1',
        title: 'Currículo e LinkedIn para IA',
        side: 'left',
        level: 'jr',
        summary:
          'Usar no perfil as palavras da vaga que você já sabe provar com projeto. O seu diferencial é entregar o produto inteiro: IA em Python e tela em React.',
        tags: ['carreira', 'currículo', 'linkedin'],
        resources: [],
      },
      {
        id: '16-estudo-de-caso',
        code: '16.2',
        title: 'README como estudo de caso',
        side: 'left',
        level: 'jr',
        summary:
          'Contar o problema, as escolhas, os números e o que deu errado. Dois projetos bem explicados valem mais que dez sem contexto.',
        tags: ['portfólio', 'readme', 'comunicação'],
        resources: [],
      },
      {
        id: '16-candidaturas',
        code: '16.3',
        title: 'Candidaturas em duas frentes',
        side: 'right',
        level: 'jr',
        summary:
          'Mirar IA júnior e full stack ou back-end júnior com projeto de IA. Só 8 das 123 vagas de IA do Brasil eram júnior.',
        tags: ['carreira', 'vagas', 'entrevista'],
        resources: [],
      },
    ],
    project: {
      title: 'Site de portfólio',
      summary:
        'Uma página com as duas vitrines como estudos de caso, no ar e com vídeo curto.',
      repository: 'Repositório novo',
      requirements: [
        'As 2 vitrines com link, vídeo de até 2 minutos e números',
        'Bom no celular e pelo teclado',
        'Contato e currículo a um clique',
        'Pronto quando: Uma pessoa que não programa entende em 1 minuto o que você faz.',
      ],
      stack: ['React ou Next.js', 'Vercel'],
      deliverable,
    },
  },
];

/** Prática de algoritmos que corre em paralelo às etapas, da 02 à 08. */
export const continuousTrack: ContinuousTrack = {
  title: 'Trilha contínua de algoritmos',
  summary: '2 a 3 problemas por semana, em Python, da etapa 02 em diante.',
  fromPart: '02',
  toPart: '08',
  topicsPart: '15',
  url: 'https://neetcode.io/practice',
};
