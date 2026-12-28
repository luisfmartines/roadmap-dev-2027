# Conteúdo v3: Engenheiro de IA Júnior

Fonte única dos textos do site. 12 partes, 80 tópicos (67 jr, 13 pleno, 0 senior), 12 projetos. Copie os textos como estão.

## 00 · BASE DE ENGENHARIA

- etapa: Etapa 1
- prioridade: crítico
- frase: O que toda vaga supõe que você já sabe: Git, terminal, HTTP, segredos fora do código e uso consciente de IA para programar.
- recursos: https://git-scm.com/doc · https://docs.github.com/en/pull-requests · https://12factor.net/config

### Esquerda

- id: 00-git-pull-requests | título: Git flow e Pull Requests | nível: jr
  - frase: Trabalhar em branches, abrir Pull Requests pequenos e resolver conflitos. Git aparece em 58% das vagas do Brasil e é como o recrutador vê o seu trabalho.
- id: 00-terminal-linux | título: Terminal e Linux | nível: jr
  - frase: Navegar em pastas, ver processos e usar variáveis de ambiente. Containers, servidores e CI rodam Linux.
- id: 00-http-json | título: HTTP e JSON | nível: jr
  - frase: Entender método, status, cabeçalho e corpo de uma requisição. Toda API de IA é uma chamada HTTP que recebe e devolve JSON.

### Direita

- id: 00-desenvolvimento-com-ia | título: Desenvolvimento com IA (Claude Code, Copilot) | nível: jr
  - frase: Pedir código a partir de uma especificação, ler tudo e testar antes de aceitar. Aparece em 22% das vagas do Brasil e em 7 das 10 de fora.
- id: 00-variaveis-segredos | título: Chaves de API e .env | nível: jr
  - frase: Guardar chaves fora do código, com .env no .gitignore e um .env.example no repositório. Chave vazada no GitHub vira conta para pagar.
- id: 00-documentacao-ingles | título: Documentação técnica em inglês | nível: jr
  - frase: Ler documentação oficial e escrever README em inglês simples. As bibliotecas de IA mudam rápido e a documentação sai primeiro em inglês.

### Projeto

- título: Verificador de repositório
- resumo: Um script de terminal que confere se um repositório está pronto para mostrar: README, .gitignore, .env.example e nenhuma chave exposta.
- requisitos:
  - Roda com um comando e mostra o que passou e o que falhou
  - Acusa um .env versionado e textos com cara de chave de API
  - Devolve código de saída 1 quando algo falha
  - Todo o trabalho entra por Pull Requests pequenos
  - README em inglês com exemplo de uso
- stack: Bash ou Python · Git · GitHub
- pronto quando: Você roda nos seus próprios repositórios e corrige o que ele acusar.
- entregável: Repositório + README com diagrama e números

## 01 · PYTHON

- etapa: Etapa 1
- prioridade: crítico
- frase: A linguagem da vaga: aparece em 85% dos anúncios do Brasil e nos 10 de fora. Você já programa, então o foco é escrever Python limpo e tipado.
- recursos: https://docs.python.org/pt-br/3/tutorial/ · https://docs.astral.sh/uv/ · https://docs.astral.sh/ruff/ · https://www.python-httpx.org

### Esquerda

- id: 01-fundamentos-python | título: Tipos, funções, coleções e erros | nível: jr
  - frase: Listas, dicionários, funções, módulos e try/except. É a base de todo o resto e o que cai no teste técnico.
- id: 01-classes-dataclasses | título: Classes e dataclasses | nível: jr
  - frase: Agrupar dados e comportamento sem exagerar em herança. FastAPI, Pydantic e SQLAlchemy usam classes o tempo todo.
- id: 01-arquivos-csv-json | título: Arquivos: CSV, JSON e texto | nível: jr
  - frase: Ler, limpar e gravar dados. Muito do trabalho de IA é arrumar o texto antes de mandar para o modelo.

### Direita

- id: 01-python-moderno | título: Python moderno: tipagem e async | nível: jr
  - frase: Usar type hints e entender async/await. O tipo ajuda a achar erro cedo, e o async evita ficar parado esperando a resposta do modelo.
- id: 01-uv-ruff | título: uv e Ruff: ambiente e qualidade | nível: jr
  - frase: Criar o projeto, travar versões e padronizar o código. Quem clona o seu repositório precisa conseguir rodar de primeira.
- id: 01-consumo-apis-httpx | título: Consumir APIs com HTTPX | nível: jr
  - frase: Chamar uma API externa com timeout e tratamento de erro. É o mesmo movimento que você fará com os LLMs.

### Projeto

- título: Analisador de conversas de suporte
- resumo: Um programa que lê um CSV de mensagens de clientes, limpa os textos e gera um relatório com volume, horários e palavras mais usadas.
- requisitos:
  - Lê um CSV com pelo menos 500 mensagens fictícias
  - Linhas com erro são separadas em outro arquivo, sem parar o programa
  - Todas as funções têm type hints e o Ruff passa sem avisos
  - Gera relatório em JSON e em Markdown
  - uv.lock no repositório e README com 3 comandos para rodar
- stack: Python · uv · Ruff
- pronto quando: Outra pessoa clona, roda e recebe o relatório em menos de 5 minutos.
- entregável: Repositório + README com diagrama e números

## 02 · SQL E POSTGRESQL

- etapa: Etapa 1
- prioridade: crítico
- frase: SQL está em 70% das vagas do Brasil. É daqui que o agente vai tirar dados e aqui que o RAG vai guardar os vetores.
- recursos: https://www.postgresql.org/docs/current/ddl.html · https://www.postgresql.org/docs/current/using-explain.html · https://www.postgresql.org/docs/current/tutorial-window.html

### Esquerda

- id: 02-modelagem-relacional | título: Modelagem relacional | nível: jr
  - frase: Transformar um problema em tabelas, chaves e relacionamentos. Banco mal modelado vira resposta errada da IA.
- id: 02-select-join-group | título: SELECT, JOIN e GROUP BY | nível: jr
  - frase: Filtrar, juntar e resumir dados de várias tabelas. É o que o teste de SQL de vaga júnior cobra.
- id: 02-sql-avancado | título: CTEs e window functions | nível: pleno
  - frase: Dividir consultas grandes e comparar linhas entre si. O júnior lê uma consulta assim; o pleno escreve e explica.

### Direita

- id: 02-indices-explain | título: Índices e EXPLAIN | nível: pleno
  - frase: Descobrir por que uma consulta está lenta e criar o índice certo. O júnior sabe que existe; o pleno prova o ganho com EXPLAIN.
- id: 02-transacoes-locks | título: Transações | nível: pleno
  - frase: Garantir que várias mudanças aconteçam juntas ou não aconteçam. O júnior usa; o pleno sabe o que ocorre com dois acessos ao mesmo tempo.
- id: 02-sql-parametros | título: SQL no Python com parâmetros | nível: jr
  - frase: Passar valores por parâmetro, nunca juntando texto na consulta. Isso evita SQL injection, inclusive quando o valor veio de um modelo.

### Projeto

- título: Banco de uma central de atendimento
- resumo: Um banco PostgreSQL com clientes, pedidos, chamados e mensagens, mais 12 perguntas de negócio respondidas em SQL.
- requisitos:
  - Pelo menos 5 tabelas com chaves e restrições
  - Script que gera 50 mil linhas de dados fictícios
  - 12 consultas comentadas, do JOIN simples à window function
  - Uma consulta lenta melhorada, com o EXPLAIN de antes e depois
  - Script Python que recebe filtros e usa só consultas com parâmetros
- stack: PostgreSQL · Python · psycopg
- pronto quando: O README mostra o diagrama do banco e o ganho de tempo medido.
- entregável: Repositório + README com diagrama e números

## 03 · APIS COM FASTAPI

- etapa: Etapa 1
- prioridade: crítico
- frase: APIs REST e integrações estão em 72% das vagas do Brasil. Com FastAPI, o seu Python vira um serviço que outros sistemas conseguem usar.
- recursos: https://fastapi.tiangolo.com/tutorial/ · https://docs.pydantic.dev/latest/ · https://docs.sqlalchemy.org/en/20/ · https://docs.pytest.org/en/stable/how-to/fixtures.html

### Esquerda

- id: 03-design-apis-rest | título: Design de APIs REST | nível: jr
  - frase: Escolher rotas, métodos, status e paginação que façam sentido para quem consome. É o idioma comum entre back-end, front-end e IA.
- id: 03-fastapi | título: FastAPI | nível: jr
  - frase: Criar rotas tipadas com documentação automática. A família FastAPI, Flask e Django aparece em 22% das vagas, e este é um caminho direto para entregar uma API em Python.
- id: 03-pydantic | título: Pydantic e validação de entrada | nível: jr
  - frase: Descrever o formato dos dados e recusar o que vier errado. Você vai usar o mesmo recurso para validar o JSON que o modelo devolve.
- id: 03-sqlalchemy-alembic | título: SQLAlchemy e Alembic | nível: pleno
  - frase: Ler e gravar no banco pelo Python e versionar as tabelas. O júnior segue o modelo pronto; o pleno evita consultas repetidas e escreve migrations seguras.

### Direita

- id: 03-autenticacao-autorizacao | título: Autenticação e autorização | nível: jr
  - frase: Saber quem está chamando e o que essa pessoa pode ver. Segurança, autenticação ou LGPD aparecem em 28% das vagas do Brasil.
- id: 03-erros-logs | título: Erros e logs estruturados | nível: jr
  - frase: Devolver erros claros e registrar o que aconteceu, sem dados pessoais no log. É como você descobre um problema em produção.
- id: 03-pytest | título: Testes com pytest | nível: jr
  - frase: Testar o caminho certo e os casos de erro. Testes aparecem em 30% das vagas do Brasil e em metade das de fora.
- id: 03-webhooks | título: Webhooks | nível: jr
  - frase: Receber avisos de outros sistemas e confirmar que são legítimos. É por aqui que uma mensagem costuma chegar até o agente.

### Projeto

- título: API de chamados
- resumo: Uma API para abrir, listar e responder chamados de suporte, com login, permissões e um webhook de entrada.
- requisitos:
  - CRUD de chamados com filtros e paginação
  - Login e duas permissões: cliente e atendente
  - Webhook com assinatura verificada
  - Migrations com Alembic e PostgreSQL
  - Testes com pytest e cobertura de 70% ou mais
  - Documentação OpenAPI com exemplos
- stack: FastAPI · Pydantic · SQLAlchemy · Alembic · PostgreSQL · pytest
- pronto quando: Um cliente não consegue ver o chamado de outro, e existe um teste que prova isso.
- entregável: Repositório + README com diagrama e números

## 04 · LLMS NA PRÁTICA

- etapa: Etapa 2
- prioridade: crítico
- frase: LLMs aparecem em 90% das vagas do Brasil. Aqui você sai do chat e passa a usar o modelo dentro do código, com formato fixo e custo conhecido.
- recursos: https://ai.google.dev/gemini-api/docs/structured-output · https://ai.google.dev/gemini-api/docs/prompting-strategies · https://ai.google.dev/gemini-api/docs/tokens

### Esquerda

- id: 04-tokens-contexto-custo | título: Tokens, contexto e custo | nível: jr
  - frase: Entender como o texto vira tokens e quanto cada chamada custa. Você precisa estimar o gasto antes de publicar.
- id: 04-apis-llm | título: APIs de LLM (Gemini, OpenAI, Claude) | nível: jr
  - frase: Chamar o modelo pelo código e trocar de fornecedor sem reescrever tudo. Aparece em 25% das vagas do Brasil e em 4 das 10 de fora.
- id: 04-prompt-engineering | título: Prompt engineering | nível: jr
  - frase: Escrever instruções claras, com exemplos e limites, e versionar o prompt no Git. Aparece em 38% das vagas do Brasil.
- id: 04-saida-estruturada | título: Saída estruturada em JSON | nível: jr
  - frase: Exigir uma resposta que siga um modelo Pydantic e validar antes de usar. Sem isso, o resto do sistema não pode confiar na resposta.

### Direita

- id: 04-erros-retry-limites | título: Erros, limites e novas tentativas | nível: jr
  - frase: Tratar timeout, limite de uso e resposta inválida, tentando de novo com espera. A API do modelo vai falhar, e o seu programa não pode cair junto.
- id: 04-streaming | título: Streaming de respostas | nível: jr
  - frase: Mostrar o texto conforme ele é gerado. O usuário espera menos e percebe que o sistema está trabalhando.
- id: 04-primeiros-evals | título: Primeiros evals: 20 casos com resposta esperada | nível: jr
  - frase: Montar uma lista pequena de casos e medir quantos o modelo acerta. Evals aparecem em 8 das 10 vagas de fora e em só 8% das do Brasil.
- id: 04-privacidade-dados | título: O que não enviar para o modelo | nível: jr
  - frase: Remover dados pessoais antes da chamada e conhecer a política do fornecedor. No plano grátis do Gemini, o conteúdo pode ser usado para melhorar os produtos.

### Projeto

- título: Extrator de notas e recibos
- resumo: Uma API que recebe o texto de uma nota ou recibo fictício e devolve os dados em JSON validado, com a taxa de acerto medida.
- requisitos:
  - Saída validada por Pydantic, com nova tentativa quando vier inválida
  - 20 documentos fictícios com a resposta certa anotada
  - Comando que mostra o acerto por campo
  - Duas versões do prompt comparadas no README
  - Custo e tempo médios por documento registrados
  - Nenhum dado pessoal real no repositório
- stack: Python · FastAPI · Pydantic · Gemini API
- pronto quando: O README mostra o acerto da versão 1 e da versão 2 do prompt.
- entregável: Repositório + README com diagrama e números

## 05 · RAG: RESPOSTAS COM BASE EM DOCUMENTOS

- etapa: Etapa 2
- prioridade: crítico
- frase: RAG aparece em 38% das vagas do Brasil e em 9 das 10 de fora. É o que faz a IA responder com os documentos da empresa, e não de memória.
- recursos: https://github.com/pgvector/pgvector · https://ai.google.dev/gemini-api/docs/embeddings · https://www.postgresql.org/docs/current/textsearch.html

### Esquerda

- id: 05-embeddings | título: Embeddings | nível: jr
  - frase: Transformar textos em números que ficam próximos quando o sentido é parecido. É a base da busca por significado.
- id: 05-vector-databases-pgvector | título: pgvector no PostgreSQL | nível: jr
  - frase: Guardar e buscar embeddings no banco que você já conhece. Nenhuma marca de banco vetorial se destacou nas vagas, então comece pelo mais simples.
- id: 05-ingestao-chunking | título: Ingestão e chunking | nível: jr
  - frase: Ler o documento e dividir em trechos que façam sentido sozinhos. Trecho mal cortado é causa comum de resposta ruim.
- id: 05-rag-sem-framework | título: RAG do zero, sem framework | nível: jr
  - frase: Buscar os trechos, montar o prompt e gerar a resposta com o seu próprio código. Assim você consegue explicar cada etapa na entrevista.

### Direita

- id: 05-reranking-citacoes | título: Citações e saber dizer “não encontrei” | nível: jr
  - frase: Mostrar de qual trecho veio a resposta e recusar quando não houver base. É isso que torna o sistema confiável.
- id: 05-avaliacao-rag | título: Avaliar busca e resposta em separado | nível: jr
  - frase: Medir se o trecho certo foi encontrado e, depois, se a resposta está correta. Sem separar, você não sabe o que consertar.
- id: 05-rag-langchain | título: RAG com LangChain | nível: jr
  - frase: Refazer uma parte com o framework e comparar. LangChain, LangGraph e similares aparecem em 38% das vagas do Brasil.
- id: 05-chunking-busca-hibrida | título: Busca híbrida e reranking | nível: pleno
  - frase: Somar busca por palavra e por sentido e reordenar os resultados. Só 1 das 50 vagas cita, então use apenas se os seus testes mostrarem ganho.

### Projeto

- título: Assistente de documentos (vitrine 1)
- resumo: A pessoa envia PDFs, faz perguntas e recebe a resposta com o trecho de origem. É o primeiro projeto principal do portfólio.
- requisitos:
  - Envio de PDF com chunking e embeddings no pgvector
  - Toda resposta cita o trecho e a página
  - Responde “não encontrei” quando não há base
  - 30 perguntas com resposta esperada, medindo busca e resposta
  - Uma melhoria com o acerto de antes e depois
  - Cada usuário só consulta os próprios documentos
- stack: FastAPI · PostgreSQL · pgvector · Gemini API · pytest
- pronto quando: O README mostra a taxa de acerto antes e depois de uma melhoria.
- entregável: Repositório + README com diagrama e números

## 06 · DOCKER, CI E DEPLOY NA AWS

- etapa: Etapa 2
- prioridade: crítico
- frase: Sem estágios, cloud aparece em 53% das vagas do Brasil e Docker em 43%. Uma cloud só: a AWS, que já está no seu plano.
- recursos: https://docs.docker.com/build/building/multi-stage/ · https://docs.github.com/actions · https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html · https://docs.aws.amazon.com/ecs/

### Esquerda

- id: 06-dockerfile-multi-stage | título: Dockerfile | nível: jr
  - frase: Empacotar a aplicação para rodar igual em qualquer máquina. Aparece em 40% das vagas do Brasil e em metade das de fora.
- id: 06-docker-compose | título: Docker Compose | nível: jr
  - frase: Subir API e banco com um comando. Facilita a vida de quem vai avaliar o seu projeto.
- id: 06-github-actions | título: CI com GitHub Actions | nível: jr
  - frase: Rodar lint e testes a cada Pull Request. Mostra que você trabalha como em um time.
- id: 06-logs-metricas-health-checks | título: Logs e health checks | nível: jr
  - frase: Saber se a aplicação está viva e ler o que aconteceu. É a primeira coisa que você olha quando algo quebra.

### Direita

- id: 06-iam | título: IAM e alerta de gasto | nível: jr
  - frase: Dar só as permissões necessárias e criar um alerta de orçamento no primeiro dia. Cloud sem limite é o erro mais caro do iniciante.
- id: 06-s3 | título: Arquivos no S3 | nível: jr
  - frase: Guardar os PDFs fora do servidor, em bucket privado. Quase toda aplicação com documentos precisa disso.
- id: 06-ecs-fargate | título: Deploy de container na AWS | nível: jr
  - frase: Publicar a imagem no Lightsail ou no ECS e acessar por um endereço público. Projeto no ar vale mais que projeto só no GitHub.
- id: 06-banco-producao | título: Banco em produção | nível: pleno
  - frase: Rodar o PostgreSQL gerenciado, com backup e migrations. O júnior conecta e usa; o pleno planeja restauração e custo.

### Projeto

- título: Esteira de deploy de uma API de IA
- resumo: Uma API pequena que classifica mensagens com um LLM, publicada na AWS por uma esteira automática. Depois, a mesma esteira publica o assistente da parte 05.
- requisitos:
  - docker compose up sobe tudo localmente
  - O Pull Request só entra com lint e testes verdes
  - O merge na main publica na AWS
  - Chaves guardadas fora da imagem e do repositório
  - Alerta de orçamento criado antes do primeiro recurso
  - Assistente da parte 05 no ar pela mesma esteira
- stack: Docker · GitHub Actions · AWS · FastAPI
- pronto quando: Os dois endereços abrem e uma mudança chega ao ar sem passo manual.
- entregável: Repositório + README com diagrama e números

## 07 · REACT E TYPESCRIPT PARA PRODUTOS DE IA

- etapa: Etapa 3
- prioridade: alto
- frase: JavaScript ou TypeScript aparece em 35% das vagas do Brasil e em 7 das 10 de fora. Aqui o seu lado full-stack vira diferencial.
- recursos: https://www.typescriptlang.org/docs/handbook/2/narrowing.html · https://react.dev/learn · https://tanstack.com/query/latest

### Esquerda

- id: 07-typescript-estrito | título: TypeScript essencial | nível: jr
  - frase: Tipar dados, funções e respostas da API sem usar any. O tipo acusa quando o back-end muda e a tela não.
- id: 07-componentes-hooks-estado | título: Componentes, hooks e estado | nível: jr
  - frase: Dividir a tela em partes e controlar o que muda. É a base de qualquer interface em React.
- id: 07-react-query | título: Dados do servidor com React Query | nível: jr
  - frase: Buscar, guardar em cache e atualizar dados da API. Trata carregamento e erro sem código repetido.

### Direita

- id: 07-chat-streaming | título: Chat com streaming | nível: jr
  - frase: Mostrar a resposta chegando aos poucos, com botão de parar. É a interface mais comum em produtos com LLM.
- id: 07-formularios-validacao | título: Formulários e login | nível: jr
  - frase: Validar dados na tela e proteger páginas. O painel de aprovação do agente vai precisar disso.
- id: 07-estados-ia | título: Carregando, erro e fonte da resposta | nível: jr
  - frase: Mostrar que a IA está pensando, que falhou ou de onde tirou a informação. É o que separa uma demo de um produto.

### Projeto

- título: Comparador de respostas de IA
- resumo: Uma tela em que a mesma pergunta vai para dois prompts ou modelos, as respostas chegam lado a lado e a pessoa escolhe a melhor.
- requisitos:
  - Duas respostas em streaming ao mesmo tempo, com botão de parar
  - Voto salvo e histórico com filtro
  - Carregamento, erro e vazio tratados em todas as telas
  - Funciona pelo teclado e no celular
  - TypeScript estrito, sem any
  - A chave da API nunca chega ao navegador
- stack: React · TypeScript · TanStack Query · FastAPI
- pronto quando: Alguém de fora compara 5 perguntas sem pedir ajuda.
- entregável: Repositório + README com diagrama e números

## 08 · AGENTES, TOOL CALLING E MCP

- etapa: Etapa 3
- prioridade: crítico
- frase: Agentes aparecem em 68% das vagas do Brasil e nas 10 de fora. A IA deixa de só responder e passa a agir, com limites e aprovação humana.
- recursos: https://ai.google.dev/gemini-api/docs/function-calling · https://docs.langchain.com/oss/python/langgraph/overview · https://modelcontextprotocol.io · https://docs.n8n.io

### Esquerda

- id: 08-tool-calling | título: Tool calling | nível: jr
  - frase: Descrever funções que o modelo pode pedir para usar, enquanto o seu código valida e executa. Aparece em 7 das 10 vagas de fora e em só 8% das do Brasil.
- id: 08-agentes-multiagente | título: O ciclo do agente | nível: jr
  - frase: Entender o laço de decidir, usar a ferramenta e olhar o resultado. Saber quando um fluxo fixo resolve melhor conta pontos na entrevista.
- id: 08-langgraph | título: LangGraph: estado e retomada | nível: pleno
  - frase: Montar o agente como um grafo que salva o progresso e continua depois de uma falha. O júnior adapta um exemplo; o pleno desenha o grafo.
- id: 08-aprovacao-humana | título: Aprovação humana | nível: jr
  - frase: Pausar antes de ações sensíveis e esperar o sim de uma pessoa. É o jeito seguro de dar poder a um agente.

### Direita

- id: 08-mcp | título: MCP: servidor e cliente | nível: jr
  - frase: Expor as suas ferramentas em um padrão que outros agentes entendem. Aparece em 22% das vagas do Brasil e em 7 das 10 de fora.
- id: 08-n8n | título: Automação com n8n | nível: jr
  - frase: Ligar sistemas em um fluxo visual e chamar a sua API no meio. Low-code aparece em 35% das vagas do Brasil e em nenhuma de fora.
- id: 08-erros-ferramentas | título: Falhas e ações repetidas | nível: pleno
  - frase: Tratar ferramenta que falha e impedir que a mesma ação rode duas vezes. O júnior trata o erro; o pleno garante que repetir não cause estrago.
- id: 08-agentes-producao | título: Limites, custo e plano B | nível: pleno
  - frase: Definir máximo de passos, tempo e gasto por execução. O júnior respeita os limites; o pleno decide o que acontece quando eles estouram.

### Projeto

- título: Agente de triagem de suporte (vitrine 2)
- resumo: Uma mensagem chega, o agente classifica, consulta o pedido no banco e propõe uma ação. Uma pessoa aprova ou recusa em um painel. É o segundo projeto principal do portfólio.
- requisitos:
  - Entrada por webhook
  - Pelo menos 3 ferramentas, com argumentos validados
  - Nenhuma ação sensível roda sem aprovação
  - Continua de onde parou depois de uma falha
  - Limite de passos e de gasto por execução
  - Ferramentas expostas também por um servidor MCP
  - Painel em React com login
- stack: Python · LangGraph · FastAPI · PostgreSQL · MCP · React
- pronto quando: Alguém usa o painel do começo ao fim sem a sua ajuda.
- entregável: Repositório + README com diagrama e números

## 09 · EVALS, OBSERVABILIDADE E SEGURANÇA

- etapa: Etapa 4
- prioridade: alto
- frase: É a maior distância entre as vagas daqui e as de fora: evals aparecem em 8% das do Brasil e em 8 das 10 internacionais. Aqui você prova que a sua IA funciona.
- recursos: https://langfuse.com/docs · https://genai.owasp.org/llm-top-10/ · https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm

### Esquerda

- id: 09-evals-golden-set | título: Conjunto de testes (golden set) | nível: jr
  - frase: Juntar casos reais e difíceis com a resposta esperada. É a régua que diz se uma mudança melhorou ou piorou.
- id: 09-llm-as-judge | título: LLM como avaliador | nível: pleno
  - frase: Usar um modelo para dar nota a respostas abertas. O júnior roda a avaliação; o pleno confere se a nota do modelo bate com a de uma pessoa.
- id: 09-evals-ci | título: Evals no CI | nível: pleno
  - frase: Rodar a avaliação a cada Pull Request e barrar quando a qualidade cair. O júnior roda à mão; o pleno torna isso automático.
- id: 09-avaliacao-agentes | título: Avaliação de agentes | nível: pleno
  - frase: Medir se a tarefa foi concluída, em quantos passos e a que custo. O júnior olha a resposta final; o pleno avalia o caminho.

### Direita

- id: 09-observabilidade-llm | título: Traces e custo com Langfuse | nível: jr
  - frase: Ver cada chamada, ferramenta, tempo e gasto de uma execução. Sem isso, depurar um agente é adivinhação.
- id: 09-guardrails-prompt-injection | título: Prompt injection | nível: jr
  - frase: Tratar documento, e-mail e página como texto não confiável, porque podem trazer ordens escondidas. É o risco número 1 da lista da OWASP para LLMs.
- id: 09-permissoes-ferramentas | título: Permissões das ferramentas | nível: pleno
  - frase: Dar ao agente só o acesso necessário para a tarefa. O júnior valida a entrada; o pleno limita o estrago quando a validação falha.
- id: 09-lgpd | título: LGPD na prática | nível: jr
  - frase: Coletar o mínimo, saber por que guarda e conseguir apagar. Vale para o banco, para os logs e para o que vai ao modelo.

### Projeto

- título: Laboratório de testes de IA
- resumo: Uma ferramenta que roda os mesmos casos em duas versões de um prompt e mostra qual foi melhor em acerto, custo e segurança.
- requisitos:
  - Lê os casos de um arquivo e aceita qualquer API como alvo
  - Compara duas versões e mostra os casos que pioraram
  - 15 tentativas de prompt injection incluídas
  - Nota do modelo avaliador conferida em 20 casos por você
  - Roda no CI e barra quando o acerto cai
  - Traces com custo e tempo no Langfuse
- stack: Python · Deepeval · Langfuse · GitHub Actions
- pronto quando: Você aplica nos dois projetos vitrine e publica os números no README deles.
- entregável: Repositório + README com diagrama e números

## 10 · ALGORITMOS E TESTE TÉCNICO

- etapa: Contínua
- prioridade: médio
- frase: De 2 a 3 problemas por semana, da parte 02 à 09, agora em Python. Aqui o objetivo é passar no teste técnico, não virar competidor.
- recursos: https://neetcode.io/practice · https://docs.python.org/pt-br/3/tutorial/

### Esquerda

- id: 10-arrays-hash-two-pointers | título: Arrays, hash maps e two pointers | nível: jr
  - frase: Resolver buscas e contagens sem percorrer a lista várias vezes. Comece por aqui.
- id: 10-pilhas-filas-arvores | título: Pilhas, filas, árvores e busca binária | nível: jr
  - frase: Escolher a estrutura certa e praticar recursão. Faça depois que o primeiro grupo estiver natural.

### Direita

- id: 10-grafos-bfs-dfs | título: Grafos: BFS e DFS | nível: jr
  - frase: Percorrer relações e achar caminhos. Um agente em LangGraph também é um grafo, então a ideia volta.
- id: 10-entrevistas-simuladas | título: Teste técnico em voz alta | nível: jr
  - frase: Explicar o raciocínio enquanto resolve, primeiro em português e depois em inglês. O entrevistador avalia como você pensa.

### Projeto

- título: Caderno de problemas
- resumo: Um repositório com os problemas que você resolveu em Python, organizados por padrão e com a explicação nas suas palavras.
- requisitos:
  - 80 problemas resolvidos
  - Cada solução com teste e complexidade comentada
  - Cada problema errado refeito uma semana depois
  - Nenhuma solução escrita por IA
  - 4 simulações gravadas, 2 delas em inglês
- stack: Python · pytest
- pronto quando: Você resolve um problema médio em 30 minutos explicando em voz alta.
- entregável: Repositório + README com diagrama e números

## 11 · PORTFÓLIO, INGLÊS E CANDIDATURAS

- etapa: Contínua
- prioridade: crítico
- frase: Comece a se candidatar assim que terminar a parte 06, com o primeiro projeto vitrine no ar. Não espere terminar o roadmap.
- recursos: https://developers.google.com/tech-writing · https://docs.github.com/en/account-and-profile

### Esquerda

- id: 11-curriculo-linkedin-portfolio | título: Currículo e LinkedIn para IA | nível: jr
  - frase: Usar no perfil as palavras da vaga que você já sabe provar com projeto. Faça uma versão em português e outra em inglês.
- id: 11-estudo-de-caso | título: README como estudo de caso | nível: jr
  - frase: Contar o problema, as escolhas, os números e o que deu errado. Dois projetos bem explicados valem mais que doze sem contexto.

### Direita

- id: 11-ingles-c1 | título: Inglês técnico e EF SET | nível: jr
  - frase: Estudar um pouco sempre e medir o nível no começo e no fim do roadmap. Nas vagas de fora, a entrevista inteira é em inglês.
- id: 11-candidaturas | título: Candidaturas e entrevistas | nível: jr
  - frase: Enviar candidaturas com regularidade, anotar as respostas e ajustar o currículo. Comece por vagas remotas brasileiras de dev júnior com IA.

### Projeto

- título: Site de portfólio
- resumo: Uma página em português e inglês com os dois projetos vitrine como estudos de caso, no ar e com vídeo curto.
- requisitos:
  - Os 2 projetos vitrine com link, vídeo de até 2 minutos e números
  - Versão em português e em inglês
  - Bom no celular e pelo teclado
  - Contato e currículo a um clique
  - Lighthouse de 90 ou mais
- stack: React ou Next.js · Vercel
- pronto quando: Uma pessoa que não programa entende em 1 minuto o que você faz.
- entregável: Repositório + README com diagrama e números

## Mapa de progresso (id antigo → id novo)

- 00-desenvolvimento-com-ia → 00-desenvolvimento-com-ia
- 00-documentacao-ingles → 00-documentacao-ingles
- 00-git-pull-requests → 00-git-pull-requests
- 00-terminal-linux → 00-terminal-linux
- 00-typescript-estrito → 07-typescript-estrito
- 01-componentes-hooks-estado → 07-componentes-hooks-estado
- 01-formularios-validacao → 07-formularios-validacao
- 01-react-query → 07-react-query
- 02-autenticacao-autorizacao → 03-autenticacao-autorizacao
- 02-design-apis-rest → 03-design-apis-rest
- 02-erros-logs → 03-erros-logs
- 03-indices-explain → 02-indices-explain
- 03-modelagem-relacional → 02-modelagem-relacional
- 03-sql-avancado → 02-sql-avancado
- 03-transacoes-locks → 02-transacoes-locks
- 05-docker-compose → 06-docker-compose
- 05-dockerfile-multi-stage → 06-dockerfile-multi-stage
- 05-github-actions → 06-github-actions
- 05-logs-metricas-health-checks → 06-logs-metricas-health-checks
- 05-variaveis-segredos → 00-variaveis-segredos
- 06-ecs-fargate → 06-ecs-fargate
- 06-iam → 06-iam
- 06-s3 → 06-s3
- 09-fastapi → 03-fastapi
- 09-pydantic → 03-pydantic
- 09-pytest → 03-pytest
- 09-python-moderno → 01-python-moderno
- 09-sqlalchemy-alembic → 03-sqlalchemy-alembic
- 09-uv-empacotamento-docker → 01-uv-ruff
- 10-chunking-busca-hibrida → 05-chunking-busca-hibrida
- 10-embeddings → 05-embeddings
- 10-evals-ci → 09-evals-ci
- 10-evals-golden-set → 09-evals-golden-set
- 10-prompting-structured-output → 04-saida-estruturada
- 10-reranking-citacoes → 05-reranking-citacoes
- 10-tokens-contexto-custo → 04-tokens-contexto-custo
- 10-vector-databases-pgvector → 05-vector-databases-pgvector
- 11-agentes-multiagente → 08-agentes-multiagente
- 11-agentes-producao → 08-agentes-producao
- 11-avaliacao-agentes → 09-avaliacao-agentes
- 11-guardrails-prompt-injection → 09-guardrails-prompt-injection
- 11-langgraph → 08-langgraph
- 11-mcp → 08-mcp
- 11-observabilidade-llm → 09-observabilidade-llm
- 11-tool-calling → 08-tool-calling
- 12-arrays-hash-two-pointers → 10-arrays-hash-two-pointers
- 12-entrevistas-simuladas-ingles → 10-entrevistas-simuladas
- 12-grafos-bfs-dfs → 10-grafos-bfs-dfs
- 12-pilhas-filas-arvores → 10-pilhas-filas-arvores
- 13-curriculo-linkedin-portfolio → 11-curriculo-linkedin-portfolio
- 13-ingles-c1 → 11-ingles-c1

Todo id antigo que não está neste mapa sai do progresso.
