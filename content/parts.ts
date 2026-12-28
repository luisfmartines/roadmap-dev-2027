import type { ContinuousTrack, Part, Resource } from '@/lib/schema';

/** Documentação oficial e gratuita. */
function doc(label: string, url: string): Resource {
  return { label, url, kind: 'doc', price: 'Grátis' };
}

const deliverable = 'Repositório + README com diagrama e números';

export const parts: Part[] = [
  {
    number: '00',
    slug: 'base-de-engenharia',
    title: 'BASE DE ENGENHARIA',
    summary:
      'O que toda vaga supõe que você já sabe: Git, terminal, HTTP, segredos fora do código e uso consciente de IA para programar.',
    tone: 'navy',
    stage: 1,
    priority: 'crítico',
    resources: [
      doc('Git: documentação oficial', 'https://git-scm.com/doc'),
      doc('GitHub: Pull Requests', 'https://docs.github.com/en/pull-requests'),
      doc('The Twelve-Factor App: configuração', 'https://12factor.net/config'),
    ],
    topics: [
      {
        id: '00-git-pull-requests',
        code: '00.1',
        title: 'Git flow e Pull Requests',
        side: 'left',
        level: 'jr',
        summary:
          'Trabalhar em branches, abrir Pull Requests pequenos e resolver conflitos. Git aparece em 58% das vagas do Brasil e é como o recrutador vê o seu trabalho.',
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
        id: '00-terminal-linux',
        code: '00.2',
        title: 'Terminal e Linux',
        side: 'left',
        level: 'jr',
        summary:
          'Navegar em pastas, ver processos e usar variáveis de ambiente. Containers, servidores e CI rodam Linux.',
        tags: ['linux', 'bash', 'shell'],
        resources: [
          doc(
            'GNU Bash: manual oficial',
            'https://www.gnu.org/software/bash/manual/',
          ),
        ],
      },
      {
        id: '00-http-json',
        code: '00.3',
        title: 'HTTP e JSON',
        side: 'left',
        level: 'jr',
        summary:
          'Entender método, status, cabeçalho e corpo de uma requisição. Toda API de IA é uma chamada HTTP que recebe e devolve JSON.',
        tags: ['http', 'json', 'api'],
        resources: [],
      },
      {
        id: '00-desenvolvimento-com-ia',
        code: '00.4',
        title: 'Desenvolvimento com IA (Claude Code, Copilot)',
        side: 'right',
        level: 'jr',
        summary:
          'Pedir código a partir de uma especificação, ler tudo e testar antes de aceitar. Aparece em 22% das vagas do Brasil e em 7 das 10 de fora.',
        tags: ['ia', 'produtividade', 'spec-driven'],
        resources: [
          doc(
            'GitHub Copilot: documentação oficial',
            'https://docs.github.com/en/copilot',
          ),
        ],
      },
      {
        id: '00-variaveis-segredos',
        code: '00.5',
        title: 'Chaves de API e .env',
        side: 'right',
        level: 'jr',
        summary:
          'Guardar chaves fora do código, com .env no .gitignore e um .env.example no repositório. Chave vazada no GitHub vira conta para pagar.',
        tags: ['configuração', 'segredos', 'segurança'],
        resources: [
          doc(
            'The Twelve-Factor App: configuração',
            'https://12factor.net/config',
          ),
        ],
      },
      {
        id: '00-documentacao-ingles',
        code: '00.6',
        title: 'Documentação técnica em inglês',
        side: 'right',
        level: 'jr',
        summary:
          'Ler documentação oficial e escrever README em inglês simples. As bibliotecas de IA mudam rápido e a documentação sai primeiro em inglês.',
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
      title: 'Verificador de repositório',
      summary:
        'Um script de terminal que confere se um repositório está pronto para mostrar: README, .gitignore, .env.example e nenhuma chave exposta.',
      requirements: [
        'Roda com um comando e mostra o que passou e o que falhou',
        'Acusa um .env versionado e textos com cara de chave de API',
        'Devolve código de saída 1 quando algo falha',
        'Todo o trabalho entra por Pull Requests pequenos',
        'README em inglês com exemplo de uso',
        'Pronto quando: Você roda nos seus próprios repositórios e corrige o que ele acusar.',
      ],
      stack: ['Bash ou Python', 'Git', 'GitHub'],
      deliverable,
    },
  },
  {
    number: '01',
    slug: 'python',
    title: 'PYTHON',
    summary:
      'A linguagem da vaga: aparece em 85% dos anúncios do Brasil e nos 10 de fora. Você já programa, então o foco é escrever Python limpo e tipado.',
    tone: 'green',
    stage: 1,
    priority: 'crítico',
    resources: [
      doc(
        'Python: tutorial oficial em português',
        'https://docs.python.org/pt-br/3/tutorial/',
      ),
      doc('uv: documentação oficial', 'https://docs.astral.sh/uv/'),
      doc('Ruff: documentação oficial', 'https://docs.astral.sh/ruff/'),
      doc('HTTPX: documentação oficial', 'https://www.python-httpx.org'),
    ],
    topics: [
      {
        id: '01-fundamentos-python',
        code: '01.1',
        title: 'Tipos, funções, coleções e erros',
        side: 'left',
        level: 'jr',
        summary:
          'Listas, dicionários, funções, módulos e try/except. É a base de todo o resto e o que cai no teste técnico.',
        tags: ['python', 'funções', 'coleções', 'erros'],
        resources: [],
      },
      {
        id: '01-classes-dataclasses',
        code: '01.2',
        title: 'Classes e dataclasses',
        side: 'left',
        level: 'jr',
        summary:
          'Agrupar dados e comportamento sem exagerar em herança. FastAPI, Pydantic e SQLAlchemy usam classes o tempo todo.',
        tags: ['python', 'classes', 'dataclasses'],
        resources: [],
      },
      {
        id: '01-arquivos-csv-json',
        code: '01.3',
        title: 'Arquivos: CSV, JSON e texto',
        side: 'left',
        level: 'jr',
        summary:
          'Ler, limpar e gravar dados. Muito do trabalho de IA é arrumar o texto antes de mandar para o modelo.',
        tags: ['python', 'csv', 'json'],
        resources: [],
      },
      {
        id: '01-python-moderno',
        code: '01.4',
        title: 'Python moderno: tipagem e async',
        side: 'right',
        level: 'jr',
        summary:
          'Usar type hints e entender async/await. O tipo ajuda a achar erro cedo, e o async evita ficar parado esperando a resposta do modelo.',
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
        id: '01-uv-ruff',
        code: '01.5',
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
        id: '01-consumo-apis-httpx',
        code: '01.6',
        title: 'Consumir APIs com HTTPX',
        side: 'right',
        level: 'jr',
        summary:
          'Chamar uma API externa com timeout e tratamento de erro. É o mesmo movimento que você fará com os LLMs.',
        tags: ['python', 'httpx', 'api'],
        resources: [],
      },
    ],
    project: {
      title: 'Analisador de conversas de suporte',
      summary:
        'Um programa que lê um CSV de mensagens de clientes, limpa os textos e gera um relatório com volume, horários e palavras mais usadas.',
      requirements: [
        'Lê um CSV com pelo menos 500 mensagens fictícias',
        'Linhas com erro são separadas em outro arquivo, sem parar o programa',
        'Todas as funções têm type hints e o Ruff passa sem avisos',
        'Gera relatório em JSON e em Markdown',
        'uv.lock no repositório e README com 3 comandos para rodar',
        'Pronto quando: Outra pessoa clona, roda e recebe o relatório em menos de 5 minutos.',
      ],
      stack: ['Python', 'uv', 'Ruff'],
      deliverable,
    },
  },
  {
    number: '02',
    slug: 'sql-e-postgresql',
    title: 'SQL E POSTGRESQL',
    summary:
      'SQL está em 70% das vagas do Brasil. É daqui que o agente vai tirar dados e aqui que o RAG vai guardar os vetores.',
    tone: 'violet',
    stage: 1,
    priority: 'crítico',
    resources: [
      doc(
        'PostgreSQL: definição de dados',
        'https://www.postgresql.org/docs/current/ddl.html',
      ),
      doc(
        'PostgreSQL: usando EXPLAIN',
        'https://www.postgresql.org/docs/current/using-explain.html',
      ),
      doc(
        'PostgreSQL: window functions',
        'https://www.postgresql.org/docs/current/tutorial-window.html',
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
          'Filtrar, juntar e resumir dados de várias tabelas. É o que o teste de SQL de vaga júnior cobra.',
        tags: ['sql', 'join', 'group by'],
        resources: [],
      },
      {
        id: '02-sql-avancado',
        code: '02.3',
        title: 'CTEs e window functions',
        side: 'left',
        level: 'pleno',
        summary:
          'Dividir consultas grandes e comparar linhas entre si. O júnior lê uma consulta assim; o pleno escreve e explica.',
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
        id: '02-indices-explain',
        code: '02.4',
        title: 'Índices e EXPLAIN',
        side: 'right',
        level: 'pleno',
        summary:
          'Descobrir por que uma consulta está lenta e criar o índice certo. O júnior sabe que existe; o pleno prova o ganho com EXPLAIN.',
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
        id: '02-transacoes-locks',
        code: '02.5',
        title: 'Transações',
        side: 'right',
        level: 'pleno',
        summary:
          'Garantir que várias mudanças aconteçam juntas ou não aconteçam. O júnior usa; o pleno sabe o que ocorre com dois acessos ao mesmo tempo.',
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
        id: '02-sql-parametros',
        code: '02.6',
        title: 'SQL no Python com parâmetros',
        side: 'right',
        level: 'jr',
        summary:
          'Passar valores por parâmetro, nunca juntando texto na consulta. Isso evita SQL injection, inclusive quando o valor veio de um modelo.',
        tags: ['sql', 'python', 'segurança'],
        resources: [],
      },
    ],
    project: {
      title: 'Banco de uma central de atendimento',
      summary:
        'Um banco PostgreSQL com clientes, pedidos, chamados e mensagens, mais 12 perguntas de negócio respondidas em SQL.',
      requirements: [
        'Pelo menos 5 tabelas com chaves e restrições',
        'Script que gera 50 mil linhas de dados fictícios',
        '12 consultas comentadas, do JOIN simples à window function',
        'Uma consulta lenta melhorada, com o EXPLAIN de antes e depois',
        'Script Python que recebe filtros e usa só consultas com parâmetros',
        'Pronto quando: O README mostra o diagrama do banco e o ganho de tempo medido.',
      ],
      stack: ['PostgreSQL', 'Python', 'psycopg'],
      deliverable,
    },
  },
  {
    number: '03',
    slug: 'apis-com-fastapi',
    title: 'APIS COM FASTAPI',
    summary:
      'APIs REST e integrações estão em 72% das vagas do Brasil. Com FastAPI, o seu Python vira um serviço que outros sistemas conseguem usar.',
    tone: 'teal',
    stage: 1,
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
        'pytest: como usar fixtures',
        'https://docs.pytest.org/en/stable/how-to/fixtures.html',
      ),
    ],
    topics: [
      {
        id: '03-design-apis-rest',
        code: '03.1',
        title: 'Design de APIs REST',
        side: 'left',
        level: 'jr',
        summary:
          'Escolher rotas, métodos, status e paginação que façam sentido para quem consome. É o idioma comum entre back-end, front-end e IA.',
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
        id: '03-fastapi',
        code: '03.2',
        title: 'FastAPI',
        side: 'left',
        level: 'jr',
        summary:
          'Criar rotas tipadas com documentação automática. A família FastAPI, Flask e Django aparece em 22% das vagas, e este é um caminho direto para entregar uma API em Python.',
        tags: ['python', 'fastapi', 'api'],
        resources: [
          doc('FastAPI: tutorial', 'https://fastapi.tiangolo.com/tutorial/'),
        ],
      },
      {
        id: '03-pydantic',
        code: '03.3',
        title: 'Pydantic e validação de entrada',
        side: 'left',
        level: 'jr',
        summary:
          'Descrever o formato dos dados e recusar o que vier errado. Você vai usar o mesmo recurso para validar o JSON que o modelo devolve.',
        tags: ['python', 'pydantic', 'validação'],
        resources: [
          doc(
            'Pydantic: documentação oficial',
            'https://docs.pydantic.dev/latest/',
          ),
        ],
      },
      {
        id: '03-sqlalchemy-alembic',
        code: '03.4',
        title: 'SQLAlchemy e Alembic',
        side: 'left',
        level: 'pleno',
        summary:
          'Ler e gravar no banco pelo Python e versionar as tabelas. O júnior segue o modelo pronto; o pleno evita consultas repetidas e escreve migrations seguras.',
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
        id: '03-autenticacao-autorizacao',
        code: '03.5',
        title: 'Autenticação e autorização',
        side: 'right',
        level: 'jr',
        summary:
          'Saber quem está chamando e o que essa pessoa pode ver. Segurança, autenticação ou LGPD aparecem em 28% das vagas do Brasil.',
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
      {
        id: '03-erros-logs',
        code: '03.6',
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
        id: '03-pytest',
        code: '03.7',
        title: 'Testes com pytest',
        side: 'right',
        level: 'jr',
        summary:
          'Testar o caminho certo e os casos de erro. Testes aparecem em 30% das vagas do Brasil e em metade das de fora.',
        tags: ['python', 'pytest', 'testes'],
        resources: [
          doc(
            'pytest: como usar fixtures',
            'https://docs.pytest.org/en/stable/how-to/fixtures.html',
          ),
        ],
      },
      {
        id: '03-webhooks',
        code: '03.8',
        title: 'Webhooks',
        side: 'right',
        level: 'jr',
        summary:
          'Receber avisos de outros sistemas e confirmar que são legítimos. É por aqui que uma mensagem costuma chegar até o agente.',
        tags: ['webhook', 'integração', 'assinatura'],
        resources: [],
      },
    ],
    project: {
      title: 'API de chamados',
      summary:
        'Uma API para abrir, listar e responder chamados de suporte, com login, permissões e um webhook de entrada.',
      requirements: [
        'CRUD de chamados com filtros e paginação',
        'Login e duas permissões: cliente e atendente',
        'Webhook com assinatura verificada',
        'Migrations com Alembic e PostgreSQL',
        'Testes com pytest e cobertura de 70% ou mais',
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
    number: '04',
    slug: 'llms-na-pratica',
    title: 'LLMS NA PRÁTICA',
    summary:
      'LLMs aparecem em 90% das vagas do Brasil. Aqui você sai do chat e passa a usar o modelo dentro do código, com formato fixo e custo conhecido.',
    tone: 'amber',
    stage: 2,
    priority: 'crítico',
    resources: [
      doc(
        'Gemini API: saída estruturada',
        'https://ai.google.dev/gemini-api/docs/structured-output',
      ),
      doc(
        'Gemini API: estratégias de prompt',
        'https://ai.google.dev/gemini-api/docs/prompting-strategies',
      ),
      doc(
        'Gemini API: entendendo tokens',
        'https://ai.google.dev/gemini-api/docs/tokens',
      ),
    ],
    topics: [
      {
        id: '04-tokens-contexto-custo',
        code: '04.1',
        title: 'Tokens, contexto e custo',
        side: 'left',
        level: 'jr',
        summary:
          'Entender como o texto vira tokens e quanto cada chamada custa. Você precisa estimar o gasto antes de publicar.',
        tags: ['llm', 'tokens', 'custo'],
        resources: [
          doc(
            'Gemini API: entendendo tokens',
            'https://ai.google.dev/gemini-api/docs/tokens',
          ),
        ],
      },
      {
        id: '04-apis-llm',
        code: '04.2',
        title: 'APIs de LLM (Gemini, OpenAI, Claude)',
        side: 'left',
        level: 'jr',
        summary:
          'Chamar o modelo pelo código e trocar de fornecedor sem reescrever tudo. Aparece em 25% das vagas do Brasil e em 4 das 10 de fora.',
        tags: ['llm', 'api', 'gemini', 'openai'],
        resources: [],
      },
      {
        id: '04-prompt-engineering',
        code: '04.3',
        title: 'Prompt engineering',
        side: 'left',
        level: 'jr',
        summary:
          'Escrever instruções claras, com exemplos e limites, e versionar o prompt no Git. Aparece em 38% das vagas do Brasil.',
        tags: ['llm', 'prompt', 'versionamento'],
        resources: [],
      },
      {
        id: '04-saida-estruturada',
        code: '04.4',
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
        id: '04-erros-retry-limites',
        code: '04.5',
        title: 'Erros, limites e novas tentativas',
        side: 'right',
        level: 'jr',
        summary:
          'Tratar timeout, limite de uso e resposta inválida, tentando de novo com espera. A API do modelo vai falhar, e o seu programa não pode cair junto.',
        tags: ['retry', 'timeout', 'rate limit'],
        resources: [],
      },
      {
        id: '04-streaming',
        code: '04.6',
        title: 'Streaming de respostas',
        side: 'right',
        level: 'jr',
        summary:
          'Mostrar o texto conforme ele é gerado. O usuário espera menos e percebe que o sistema está trabalhando.',
        tags: ['llm', 'streaming', 'ux'],
        resources: [],
      },
      {
        id: '04-primeiros-evals',
        code: '04.7',
        title: 'Primeiros evals: 20 casos com resposta esperada',
        side: 'right',
        level: 'jr',
        summary:
          'Montar uma lista pequena de casos e medir quantos o modelo acerta. Evals aparecem em 8 das 10 vagas de fora e em só 8% das do Brasil.',
        tags: ['evals', 'qualidade', 'llm'],
        resources: [],
      },
      {
        id: '04-privacidade-dados',
        code: '04.8',
        title: 'O que não enviar para o modelo',
        side: 'right',
        level: 'jr',
        summary:
          'Remover dados pessoais antes da chamada e conhecer a política do fornecedor. No plano grátis do Gemini, o conteúdo pode ser usado para melhorar os produtos.',
        tags: ['privacidade', 'dados pessoais', 'llm'],
        resources: [],
      },
    ],
    project: {
      title: 'Extrator de notas e recibos',
      summary:
        'Uma API que recebe o texto de uma nota ou recibo fictício e devolve os dados em JSON validado, com a taxa de acerto medida.',
      requirements: [
        'Saída validada por Pydantic, com nova tentativa quando vier inválida',
        '20 documentos fictícios com a resposta certa anotada',
        'Comando que mostra o acerto por campo',
        'Duas versões do prompt comparadas no README',
        'Custo e tempo médios por documento registrados',
        'Nenhum dado pessoal real no repositório',
        'Pronto quando: O README mostra o acerto da versão 1 e da versão 2 do prompt.',
      ],
      stack: ['Python', 'FastAPI', 'Pydantic', 'Gemini API'],
      deliverable,
    },
  },
  {
    number: '05',
    slug: 'rag-respostas-com-base-em-documentos',
    title: 'RAG: RESPOSTAS COM BASE EM DOCUMENTOS',
    summary:
      'RAG aparece em 38% das vagas do Brasil e em 9 das 10 de fora. É o que faz a IA responder com os documentos da empresa, e não de memória.',
    tone: 'violet',
    stage: 2,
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
        'PostgreSQL: busca textual',
        'https://www.postgresql.org/docs/current/textsearch.html',
      ),
    ],
    topics: [
      {
        id: '05-embeddings',
        code: '05.1',
        title: 'Embeddings',
        side: 'left',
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
        code: '05.2',
        title: 'pgvector no PostgreSQL',
        side: 'left',
        level: 'jr',
        summary:
          'Guardar e buscar embeddings no banco que você já conhece. Nenhuma marca de banco vetorial se destacou nas vagas, então comece pelo mais simples.',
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
        code: '05.3',
        title: 'Ingestão e chunking',
        side: 'left',
        level: 'jr',
        summary:
          'Ler o documento e dividir em trechos que façam sentido sozinhos. Trecho mal cortado é causa comum de resposta ruim.',
        tags: ['rag', 'ingestão', 'chunking'],
        resources: [],
      },
      {
        id: '05-rag-sem-framework',
        code: '05.4',
        title: 'RAG do zero, sem framework',
        side: 'left',
        level: 'jr',
        summary:
          'Buscar os trechos, montar o prompt e gerar a resposta com o seu próprio código. Assim você consegue explicar cada etapa na entrevista.',
        tags: ['rag', 'python', 'prompt'],
        resources: [],
      },
      {
        id: '05-reranking-citacoes',
        code: '05.5',
        title: 'Citações e saber dizer “não encontrei”',
        side: 'right',
        level: 'jr',
        summary:
          'Mostrar de qual trecho veio a resposta e recusar quando não houver base. É isso que torna o sistema confiável.',
        tags: ['rag', 'citações', 'confiança'],
        resources: [],
      },
      {
        id: '05-avaliacao-rag',
        code: '05.6',
        title: 'Avaliar busca e resposta em separado',
        side: 'right',
        level: 'jr',
        summary:
          'Medir se o trecho certo foi encontrado e, depois, se a resposta está correta. Sem separar, você não sabe o que consertar.',
        tags: ['rag', 'evals', 'métricas'],
        resources: [],
      },
      {
        id: '05-rag-langchain',
        code: '05.7',
        title: 'RAG com LangChain',
        side: 'right',
        level: 'jr',
        summary:
          'Refazer uma parte com o framework e comparar. LangChain, LangGraph e similares aparecem em 38% das vagas do Brasil.',
        tags: ['rag', 'langchain', 'framework'],
        resources: [],
      },
      {
        id: '05-chunking-busca-hibrida',
        code: '05.8',
        title: 'Busca híbrida e reranking',
        side: 'right',
        level: 'pleno',
        summary:
          'Somar busca por palavra e por sentido e reordenar os resultados. Só 1 das 50 vagas cita, então use apenas se os seus testes mostrarem ganho.',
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
      title: 'Assistente de documentos (vitrine 1)',
      summary:
        'A pessoa envia PDFs, faz perguntas e recebe a resposta com o trecho de origem. É o primeiro projeto principal do portfólio.',
      requirements: [
        'Envio de PDF com chunking e embeddings no pgvector',
        'Toda resposta cita o trecho e a página',
        'Responde “não encontrei” quando não há base',
        '30 perguntas com resposta esperada, medindo busca e resposta',
        'Uma melhoria com o acerto de antes e depois',
        'Cada usuário só consulta os próprios documentos',
        'Pronto quando: O README mostra a taxa de acerto antes e depois de uma melhoria.',
      ],
      stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'Gemini API', 'pytest'],
      deliverable,
    },
  },
  {
    number: '06',
    slug: 'docker-ci-e-deploy-na-aws',
    title: 'DOCKER, CI E DEPLOY NA AWS',
    summary:
      'Sem estágios, cloud aparece em 53% das vagas do Brasil e Docker em 43%. Uma cloud só: a AWS, que já está no seu plano.',
    tone: 'red',
    stage: 2,
    priority: 'crítico',
    resources: [
      doc(
        'Docker: builds multi-stage',
        'https://docs.docker.com/build/building/multi-stage/',
      ),
      doc(
        'GitHub Actions: documentação oficial',
        'https://docs.github.com/actions',
      ),
      doc(
        'AWS IAM: boas práticas',
        'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
      ),
      doc(
        'Amazon ECS: documentação oficial',
        'https://docs.aws.amazon.com/ecs/',
      ),
    ],
    topics: [
      {
        id: '06-dockerfile-multi-stage',
        code: '06.1',
        title: 'Dockerfile',
        side: 'left',
        level: 'jr',
        summary:
          'Empacotar a aplicação para rodar igual em qualquer máquina. Aparece em 40% das vagas do Brasil e em metade das de fora.',
        tags: ['docker', 'imagens', 'build'],
        resources: [
          doc(
            'Docker: builds multi-stage',
            'https://docs.docker.com/build/building/multi-stage/',
          ),
        ],
      },
      {
        id: '06-docker-compose',
        code: '06.2',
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
        id: '06-github-actions',
        code: '06.3',
        title: 'CI com GitHub Actions',
        side: 'left',
        level: 'jr',
        summary:
          'Rodar lint e testes a cada Pull Request. Mostra que você trabalha como em um time.',
        tags: ['ci', 'github actions', 'automação'],
        resources: [],
      },
      {
        id: '06-logs-metricas-health-checks',
        code: '06.4',
        title: 'Logs e health checks',
        side: 'left',
        level: 'jr',
        summary:
          'Saber se a aplicação está viva e ler o que aconteceu. É a primeira coisa que você olha quando algo quebra.',
        tags: ['observabilidade', 'logs', 'health check'],
        resources: [
          doc('The Twelve-Factor App: logs', 'https://12factor.net/logs'),
          doc(
            'Kubernetes: liveness, readiness e startup probes',
            'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/',
          ),
        ],
      },
      {
        id: '06-iam',
        code: '06.5',
        title: 'IAM e alerta de gasto',
        side: 'right',
        level: 'jr',
        summary:
          'Dar só as permissões necessárias e criar um alerta de orçamento no primeiro dia. Cloud sem limite é o erro mais caro do iniciante.',
        tags: ['aws', 'iam', 'segurança', 'custo'],
        resources: [
          doc(
            'AWS IAM: boas práticas',
            'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
          ),
        ],
      },
      {
        id: '06-s3',
        code: '06.6',
        title: 'Arquivos no S3',
        side: 'right',
        level: 'jr',
        summary:
          'Guardar os PDFs fora do servidor, em bucket privado. Quase toda aplicação com documentos precisa disso.',
        tags: ['aws', 's3', 'armazenamento'],
        resources: [
          doc(
            'Amazon S3: documentação oficial',
            'https://docs.aws.amazon.com/s3/',
          ),
        ],
      },
      {
        id: '06-ecs-fargate',
        code: '06.7',
        title: 'Deploy de container na AWS',
        side: 'right',
        level: 'jr',
        summary:
          'Publicar a imagem no Lightsail ou no ECS e acessar por um endereço público. Projeto no ar vale mais que projeto só no GitHub.',
        tags: ['aws', 'ecs', 'lightsail', 'containers'],
        resources: [
          doc(
            'Amazon ECS: documentação oficial',
            'https://docs.aws.amazon.com/ecs/',
          ),
        ],
      },
      {
        id: '06-banco-producao',
        code: '06.8',
        title: 'Banco em produção',
        side: 'right',
        level: 'pleno',
        summary:
          'Rodar o PostgreSQL gerenciado, com backup e migrations. O júnior conecta e usa; o pleno planeja restauração e custo.',
        tags: ['postgres', 'backup', 'migrations'],
        resources: [],
      },
    ],
    project: {
      title: 'Esteira de deploy de uma API de IA',
      summary:
        'Uma API pequena que classifica mensagens com um LLM, publicada na AWS por uma esteira automática. Depois, a mesma esteira publica o assistente da parte 05.',
      requirements: [
        'docker compose up sobe tudo localmente',
        'O Pull Request só entra com lint e testes verdes',
        'O merge na main publica na AWS',
        'Chaves guardadas fora da imagem e do repositório',
        'Alerta de orçamento criado antes do primeiro recurso',
        'Assistente da parte 05 no ar pela mesma esteira',
        'Pronto quando: Os dois endereços abrem e uma mudança chega ao ar sem passo manual.',
      ],
      stack: ['Docker', 'GitHub Actions', 'AWS', 'FastAPI'],
      deliverable,
    },
  },
  {
    number: '07',
    slug: 'react-e-typescript-para-produtos-de-ia',
    title: 'REACT E TYPESCRIPT PARA PRODUTOS DE IA',
    summary:
      'JavaScript ou TypeScript aparece em 35% das vagas do Brasil e em 7 das 10 de fora. Aqui o seu lado full-stack vira diferencial.',
    tone: 'blue',
    stage: 3,
    priority: 'alto',
    resources: [
      doc(
        'TypeScript Handbook: Narrowing',
        'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
      ),
      doc('React: aprenda React', 'https://react.dev/learn'),
      doc(
        'TanStack Query: documentação oficial',
        'https://tanstack.com/query/latest',
      ),
    ],
    topics: [
      {
        id: '07-typescript-estrito',
        code: '07.1',
        title: 'TypeScript essencial',
        side: 'left',
        level: 'jr',
        summary:
          'Tipar dados, funções e respostas da API sem usar any. O tipo acusa quando o back-end muda e a tela não.',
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
        id: '07-componentes-hooks-estado',
        code: '07.2',
        title: 'Componentes, hooks e estado',
        side: 'left',
        level: 'jr',
        summary:
          'Dividir a tela em partes e controlar o que muda. É a base de qualquer interface em React.',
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
        id: '07-react-query',
        code: '07.3',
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
        id: '07-chat-streaming',
        code: '07.4',
        title: 'Chat com streaming',
        side: 'right',
        level: 'jr',
        summary:
          'Mostrar a resposta chegando aos poucos, com botão de parar. É a interface mais comum em produtos com LLM.',
        tags: ['react', 'chat', 'streaming'],
        resources: [],
      },
      {
        id: '07-formularios-validacao',
        code: '07.5',
        title: 'Formulários e login',
        side: 'right',
        level: 'jr',
        summary:
          'Validar dados na tela e proteger páginas. O painel de aprovação do agente vai precisar disso.',
        tags: ['react', 'formulários', 'validação'],
        resources: [
          doc(
            'React Hook Form: documentação oficial',
            'https://react-hook-form.com',
          ),
        ],
      },
      {
        id: '07-estados-ia',
        code: '07.6',
        title: 'Carregando, erro e fonte da resposta',
        side: 'right',
        level: 'jr',
        summary:
          'Mostrar que a IA está pensando, que falhou ou de onde tirou a informação. É o que separa uma demo de um produto.',
        tags: ['react', 'ux', 'estados'],
        resources: [],
      },
    ],
    project: {
      title: 'Comparador de respostas de IA',
      summary:
        'Uma tela em que a mesma pergunta vai para dois prompts ou modelos, as respostas chegam lado a lado e a pessoa escolhe a melhor.',
      requirements: [
        'Duas respostas em streaming ao mesmo tempo, com botão de parar',
        'Voto salvo e histórico com filtro',
        'Carregamento, erro e vazio tratados em todas as telas',
        'Funciona pelo teclado e no celular',
        'TypeScript estrito, sem any',
        'A chave da API nunca chega ao navegador',
        'Pronto quando: Alguém de fora compara 5 perguntas sem pedir ajuda.',
      ],
      stack: ['React', 'TypeScript', 'TanStack Query', 'FastAPI'],
      deliverable,
    },
  },
  {
    number: '08',
    slug: 'agentes-tool-calling-e-mcp',
    title: 'AGENTES, TOOL CALLING E MCP',
    summary:
      'Agentes aparecem em 68% das vagas do Brasil e nas 10 de fora. A IA deixa de só responder e passa a agir, com limites e aprovação humana.',
    tone: 'amber',
    stage: 3,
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
      doc('n8n: documentação oficial', 'https://docs.n8n.io'),
    ],
    topics: [
      {
        id: '08-tool-calling',
        code: '08.1',
        title: 'Tool calling',
        side: 'left',
        level: 'jr',
        summary:
          'Descrever funções que o modelo pode pedir para usar, enquanto o seu código valida e executa. Aparece em 7 das 10 vagas de fora e em só 8% das do Brasil.',
        tags: ['agentes', 'tool calling', 'llm'],
        resources: [
          doc(
            'Gemini API: function calling',
            'https://ai.google.dev/gemini-api/docs/function-calling',
          ),
        ],
      },
      {
        id: '08-agentes-multiagente',
        code: '08.2',
        title: 'O ciclo do agente',
        side: 'left',
        level: 'jr',
        summary:
          'Entender o laço de decidir, usar a ferramenta e olhar o resultado. Saber quando um fluxo fixo resolve melhor conta pontos na entrevista.',
        tags: ['agentes', 'ciclo', 'arquitetura'],
        resources: [],
      },
      {
        id: '08-langgraph',
        code: '08.3',
        title: 'LangGraph: estado e retomada',
        side: 'left',
        level: 'pleno',
        summary:
          'Montar o agente como um grafo que salva o progresso e continua depois de uma falha. O júnior adapta um exemplo; o pleno desenha o grafo.',
        tags: ['langgraph', 'estado', 'checkpoint'],
        resources: [
          doc(
            'LangGraph: documentação oficial',
            'https://langchain-ai.github.io/langgraph/',
          ),
        ],
      },
      {
        id: '08-aprovacao-humana',
        code: '08.4',
        title: 'Aprovação humana',
        side: 'left',
        level: 'jr',
        summary:
          'Pausar antes de ações sensíveis e esperar o sim de uma pessoa. É o jeito seguro de dar poder a um agente.',
        tags: ['agentes', 'human-in-the-loop', 'segurança'],
        resources: [],
      },
      {
        id: '08-mcp',
        code: '08.5',
        title: 'MCP: servidor e cliente',
        side: 'right',
        level: 'jr',
        summary:
          'Expor as suas ferramentas em um padrão que outros agentes entendem. Aparece em 22% das vagas do Brasil e em 7 das 10 de fora.',
        tags: ['mcp', 'agentes', 'integração'],
        resources: [
          doc(
            'Model Context Protocol: documentação oficial',
            'https://modelcontextprotocol.io',
          ),
        ],
      },
      {
        id: '08-n8n',
        code: '08.6',
        title: 'Automação com n8n',
        side: 'right',
        level: 'jr',
        summary:
          'Ligar sistemas em um fluxo visual e chamar a sua API no meio. Low-code aparece em 35% das vagas do Brasil e em nenhuma de fora.',
        tags: ['n8n', 'low-code', 'automação'],
        resources: [],
      },
      {
        id: '08-erros-ferramentas',
        code: '08.7',
        title: 'Falhas e ações repetidas',
        side: 'right',
        level: 'pleno',
        summary:
          'Tratar ferramenta que falha e impedir que a mesma ação rode duas vezes. O júnior trata o erro; o pleno garante que repetir não cause estrago.',
        tags: ['agentes', 'erros', 'idempotência'],
        resources: [],
      },
      {
        id: '08-agentes-producao',
        code: '08.8',
        title: 'Limites, custo e plano B',
        side: 'right',
        level: 'pleno',
        summary:
          'Definir máximo de passos, tempo e gasto por execução. O júnior respeita os limites; o pleno decide o que acontece quando eles estouram.',
        tags: ['agentes', 'limites', 'custo', 'fallback'],
        resources: [],
      },
    ],
    project: {
      title: 'Agente de triagem de suporte (vitrine 2)',
      summary:
        'Uma mensagem chega, o agente classifica, consulta o pedido no banco e propõe uma ação. Uma pessoa aprova ou recusa em um painel. É o segundo projeto principal do portfólio.',
      requirements: [
        'Entrada por webhook',
        'Pelo menos 3 ferramentas, com argumentos validados',
        'Nenhuma ação sensível roda sem aprovação',
        'Continua de onde parou depois de uma falha',
        'Limite de passos e de gasto por execução',
        'Ferramentas expostas também por um servidor MCP',
        'Painel em React com login',
        'Pronto quando: Alguém usa o painel do começo ao fim sem a sua ajuda.',
      ],
      stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'MCP', 'React'],
      deliverable,
    },
  },
  {
    number: '09',
    slug: 'evals-observabilidade-e-seguranca',
    title: 'EVALS, OBSERVABILIDADE E SEGURANÇA',
    summary:
      'É a maior distância entre as vagas daqui e as de fora: evals aparecem em 8% das do Brasil e em 8 das 10 internacionais. Aqui você prova que a sua IA funciona.',
    tone: 'teal',
    stage: 4,
    priority: 'alto',
    resources: [
      doc('Langfuse: documentação oficial', 'https://langfuse.com/docs'),
      doc(
        'OWASP Top 10 para aplicações com LLM',
        'https://genai.owasp.org/llm-top-10/',
      ),
      doc(
        'LGPD: texto da Lei nº 13.709/2018',
        'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
      ),
    ],
    topics: [
      {
        id: '09-evals-golden-set',
        code: '09.1',
        title: 'Conjunto de testes (golden set)',
        side: 'left',
        level: 'jr',
        summary:
          'Juntar casos reais e difíceis com a resposta esperada. É a régua que diz se uma mudança melhorou ou piorou.',
        tags: ['evals', 'golden set', 'qualidade'],
        resources: [],
      },
      {
        id: '09-llm-as-judge',
        code: '09.2',
        title: 'LLM como avaliador',
        side: 'left',
        level: 'pleno',
        summary:
          'Usar um modelo para dar nota a respostas abertas. O júnior roda a avaliação; o pleno confere se a nota do modelo bate com a de uma pessoa.',
        tags: ['evals', 'llm-as-judge', 'qualidade'],
        resources: [],
      },
      {
        id: '09-evals-ci',
        code: '09.3',
        title: 'Evals no CI',
        side: 'left',
        level: 'pleno',
        summary:
          'Rodar a avaliação a cada Pull Request e barrar quando a qualidade cair. O júnior roda à mão; o pleno torna isso automático.',
        tags: ['evals', 'ci', 'regressão'],
        resources: [
          doc(
            'GitHub Actions: documentação oficial',
            'https://docs.github.com/actions',
          ),
        ],
      },
      {
        id: '09-avaliacao-agentes',
        code: '09.4',
        title: 'Avaliação de agentes',
        side: 'left',
        level: 'pleno',
        summary:
          'Medir se a tarefa foi concluída, em quantos passos e a que custo. O júnior olha a resposta final; o pleno avalia o caminho.',
        tags: ['evals', 'agentes', 'qualidade'],
        resources: [],
      },
      {
        id: '09-observabilidade-llm',
        code: '09.5',
        title: 'Traces e custo com Langfuse',
        side: 'right',
        level: 'jr',
        summary:
          'Ver cada chamada, ferramenta, tempo e gasto de uma execução. Sem isso, depurar um agente é adivinhação.',
        tags: ['observabilidade', 'traces', 'langfuse', 'custo'],
        resources: [
          doc(
            'OpenTelemetry: convenções semânticas para IA generativa',
            'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
          ),
        ],
      },
      {
        id: '09-guardrails-prompt-injection',
        code: '09.6',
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
      {
        id: '09-permissoes-ferramentas',
        code: '09.7',
        title: 'Permissões das ferramentas',
        side: 'right',
        level: 'pleno',
        summary:
          'Dar ao agente só o acesso necessário para a tarefa. O júnior valida a entrada; o pleno limita o estrago quando a validação falha.',
        tags: ['segurança', 'permissões', 'agentes'],
        resources: [],
      },
      {
        id: '09-lgpd',
        code: '09.8',
        title: 'LGPD na prática',
        side: 'right',
        level: 'jr',
        summary:
          'Coletar o mínimo, saber por que guarda e conseguir apagar. Vale para o banco, para os logs e para o que vai ao modelo.',
        tags: ['lgpd', 'privacidade', 'dados pessoais'],
        resources: [],
      },
    ],
    project: {
      title: 'Laboratório de testes de IA',
      summary:
        'Uma ferramenta que roda os mesmos casos em duas versões de um prompt e mostra qual foi melhor em acerto, custo e segurança.',
      requirements: [
        'Lê os casos de um arquivo e aceita qualquer API como alvo',
        'Compara duas versões e mostra os casos que pioraram',
        '15 tentativas de prompt injection incluídas',
        'Nota do modelo avaliador conferida em 20 casos por você',
        'Roda no CI e barra quando o acerto cai',
        'Traces com custo e tempo no Langfuse',
        'Pronto quando: Você aplica nos dois projetos vitrine e publica os números no README deles.',
      ],
      stack: ['Python', 'Deepeval', 'Langfuse', 'GitHub Actions'],
      deliverable,
    },
  },
  {
    number: '10',
    slug: 'algoritmos-e-teste-tecnico',
    title: 'ALGORITMOS E TESTE TÉCNICO',
    summary:
      'De 2 a 3 problemas por semana, da parte 02 à 09, agora em Python. Aqui o objetivo é passar no teste técnico, não virar competidor.',
    tone: 'sand',
    stage: 'continua',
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
        id: '10-arrays-hash-two-pointers',
        code: '10.1',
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
        id: '10-pilhas-filas-arvores',
        code: '10.2',
        title: 'Pilhas, filas, árvores e busca binária',
        side: 'left',
        level: 'jr',
        summary:
          'Escolher a estrutura certa e praticar recursão. Faça depois que o primeiro grupo estiver natural.',
        tags: ['estruturas de dados', 'árvores', 'recursão'],
        resources: [],
      },
      {
        id: '10-grafos-bfs-dfs',
        code: '10.3',
        title: 'Grafos: BFS e DFS',
        side: 'right',
        level: 'jr',
        summary:
          'Percorrer relações e achar caminhos. Um agente em LangGraph também é um grafo, então a ideia volta.',
        tags: ['grafos', 'bfs', 'dfs'],
        resources: [],
      },
      {
        id: '10-entrevistas-simuladas',
        code: '10.4',
        title: 'Teste técnico em voz alta',
        side: 'right',
        level: 'jr',
        summary:
          'Explicar o raciocínio enquanto resolve, primeiro em português e depois em inglês. O entrevistador avalia como você pensa.',
        tags: ['entrevista', 'comunicação', 'inglês'],
        resources: [],
      },
    ],
    project: {
      title: 'Caderno de problemas',
      summary:
        'Um repositório com os problemas que você resolveu em Python, organizados por padrão e com a explicação nas suas palavras.',
      requirements: [
        '80 problemas resolvidos',
        'Cada solução com teste e complexidade comentada',
        'Cada problema errado refeito uma semana depois',
        'Nenhuma solução escrita por IA',
        '4 simulações gravadas, 2 delas em inglês',
        'Pronto quando: Você resolve um problema médio em 30 minutos explicando em voz alta.',
      ],
      stack: ['Python', 'pytest'],
      deliverable,
    },
  },
  {
    number: '11',
    slug: 'portfolio-ingles-e-candidaturas',
    title: 'PORTFÓLIO, INGLÊS E CANDIDATURAS',
    summary:
      'Comece a se candidatar assim que terminar a parte 06, com o primeiro projeto vitrine no ar. Não espere terminar o roadmap.',
    tone: 'red',
    stage: 'continua',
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
        id: '11-curriculo-linkedin-portfolio',
        code: '11.1',
        title: 'Currículo e LinkedIn para IA',
        side: 'left',
        level: 'jr',
        summary:
          'Usar no perfil as palavras da vaga que você já sabe provar com projeto. Faça uma versão em português e outra em inglês.',
        tags: ['carreira', 'currículo', 'linkedin'],
        resources: [],
      },
      {
        id: '11-estudo-de-caso',
        code: '11.2',
        title: 'README como estudo de caso',
        side: 'left',
        level: 'jr',
        summary:
          'Contar o problema, as escolhas, os números e o que deu errado. Dois projetos bem explicados valem mais que doze sem contexto.',
        tags: ['portfólio', 'readme', 'comunicação'],
        resources: [],
      },
      {
        id: '11-ingles-c1',
        code: '11.3',
        title: 'Inglês técnico e EF SET',
        side: 'right',
        level: 'jr',
        summary:
          'Estudar um pouco sempre e medir o nível no começo e no fim do roadmap. Nas vagas de fora, a entrevista inteira é em inglês.',
        tags: ['inglês', 'carreira', 'ef set'],
        resources: [],
      },
      {
        id: '11-candidaturas',
        code: '11.4',
        title: 'Candidaturas e entrevistas',
        side: 'right',
        level: 'jr',
        summary:
          'Enviar candidaturas com regularidade, anotar as respostas e ajustar o currículo. Comece por vagas remotas brasileiras de dev júnior com IA.',
        tags: ['carreira', 'vagas', 'entrevista'],
        resources: [],
      },
    ],
    project: {
      title: 'Site de portfólio',
      summary:
        'Uma página em português e inglês com os dois projetos vitrine como estudos de caso, no ar e com vídeo curto.',
      requirements: [
        'Os 2 projetos vitrine com link, vídeo de até 2 minutos e números',
        'Versão em português e em inglês',
        'Bom no celular e pelo teclado',
        'Contato e currículo a um clique',
        'Lighthouse de 90 ou mais',
        'Pronto quando: Uma pessoa que não programa entende em 1 minuto o que você faz.',
      ],
      stack: ['React ou Next.js', 'Vercel'],
      deliverable,
    },
  },
];

/** Prática de algoritmos que corre em paralelo às partes, da 02 à 09. */
export const continuousTrack: ContinuousTrack = {
  title: 'Trilha contínua de algoritmos',
  summary: '2 a 3 problemas por semana, em Python, da parte 02 à 09.',
  fromPart: '02',
  toPart: '09',
  topicsPart: '10',
  url: 'https://neetcode.io/practice',
};
