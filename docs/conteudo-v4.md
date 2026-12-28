# Conteúdo v4: Engenheiro de IA em duas fases

Fonte única dos textos do site. 16 partes, 102 tópicos (69 jr, 33 pleno, 0 senior), 16 projetos. Fase 1: 01 a 08 (62 tópicos). Fase 2: 09 a 14 (33). Contínuas: 15 e 16 (7). Copie os textos como estão.

## 01 · PYTHON, TESTES, GIT E LINUX

- fase: Fase 1
- rótulo: Etapa
- prioridade: crítico
- frase: Python está em 60% das vagas de IA do Brasil. Você já programa, então o foco é escrever Python limpo, tipado e testado.
- recursos: https://docs.python.org/pt-br/3/tutorial/ · https://docs.astral.sh/uv/ · https://docs.pytest.org/en/stable/ · https://git-scm.com/doc

### Esquerda

- id: 01-git-pull-requests | título: Git e Pull Requests | nível: jr
  - frase: Trabalhar em branches, abrir Pull Requests pequenos e resolver conflitos. Git aparece em 60% das vagas de IA júnior e pleno.
- id: 01-terminal-linux | título: Terminal e Linux básico | nível: jr
  - frase: Navegar em pastas, ver processos, permissões e variáveis de ambiente. Containers, servidores e CI rodam Linux.
- id: 01-fundamentos-python | título: Tipos, funções, arquivos e erros | nível: jr
  - frase: Usar listas, dicionários, funções e try/except, e ler CSV e JSON. É a base de todo o resto e o que costuma cair no teste técnico.
- id: 01-classes-dataclasses | título: Classes e dataclasses | nível: jr
  - frase: Agrupar dados e comportamento sem exagerar em herança. FastAPI, Pydantic e SQLAlchemy usam classes o tempo todo.

### Direita

- id: 01-python-moderno | título: Tipagem, async e chamadas HTTP | nível: jr
  - frase: Usar type hints, entender async/await e chamar uma API com HTTPX e timeout. Você fará isso em toda chamada a um LLM.
- id: 01-uv-ruff | título: uv e Ruff: ambiente e qualidade | nível: jr
  - frase: Criar o projeto, travar versões e padronizar o código. Quem clona o seu repositório precisa conseguir rodar de primeira.
- id: 01-pytest | título: Testes com pytest | nível: jr
  - frase: Testar o caminho certo e os casos de erro. Testes automatizados aparecem em 30% das vagas de IA júnior e pleno.
- id: 01-desenvolvimento-com-ia | título: Programar com IA e saber explicar | nível: jr
  - frase: Pedir código a partir de uma especificação, revisar tudo e contar no README como você revisou. IA para programar aparece em 38% das vagas.

### Projeto

- título: Analisador de conversas de suporte
- resumo: Um programa de terminal que lê um CSV de mensagens de clientes, limpa os textos e gera um relatório com volume, horários e palavras mais usadas.
- repositório: Repositório novo
- requisitos:
  - Lê um CSV com pelo menos 500 mensagens fictícias
  - Linhas com erro vão para outro arquivo, sem parar o programa
  - Type hints em todas as funções e Ruff sem avisos
  - Testes com pytest para a limpeza e para os casos de erro
  - Relatório em JSON e em Markdown
  - Todo o trabalho entra por Pull Requests pequenos
  - README com 3 comandos para rodar
- stack: Python · uv · Ruff · pytest · Git
- pronto quando: Outra pessoa clona, roda e recebe o relatório sem pedir ajuda.

## 02 · FASTAPI, SQL E POSTGRES

- fase: Fase 1
- rótulo: Etapa
- prioridade: crítico
- frase: APIs estão em 76% das vagas de IA do Brasil e SQL em 47%. Aqui o seu Python vira um serviço com banco, login e regras.
- recursos: https://fastapi.tiangolo.com/tutorial/ · https://docs.pydantic.dev/latest/ · https://docs.sqlalchemy.org/en/20/ · https://www.postgresql.org/docs/current/ddl.html

### Esquerda

- id: 02-modelagem-relacional | título: Modelagem relacional | nível: jr
  - frase: Transformar um problema em tabelas, chaves e relacionamentos. Banco mal modelado vira resposta errada da IA.
- id: 02-select-join-group | título: SELECT, JOIN e GROUP BY | nível: jr
  - frase: Filtrar, juntar e resumir dados de várias tabelas sem copiar da IA. SQL aparece em 60% das vagas de IA júnior e pleno.
- id: 02-sql-parametros | título: SQL no Python com parâmetros | nível: jr
  - frase: Passar valores por parâmetro, nunca juntando texto na consulta. Isso evita SQL injection, inclusive quando o valor veio de um modelo.
- id: 02-sqlalchemy-alembic | título: SQLAlchemy e Alembic | nível: jr
  - frase: Ler e gravar no banco pelo Python e versionar as tabelas. Assim, qualquer pessoa recria o banco com um comando.

### Direita

- id: 02-design-apis-rest | título: HTTP, JSON e APIs REST | nível: jr
  - frase: Escolher rotas, métodos, status e paginação que façam sentido para quem consome. É o idioma comum entre back-end, tela e IA.
- id: 02-fastapi | título: FastAPI | nível: jr
  - frase: Criar rotas tipadas com documentação automática. É um caminho direto para entregar uma API em Python.
- id: 02-pydantic | título: Pydantic e validação de entrada | nível: jr
  - frase: Descrever o formato dos dados e recusar o que vier errado. O mesmo recurso valida depois o JSON que o modelo devolve.
- id: 02-autenticacao-autorizacao | título: Autenticação e autorização | nível: jr
  - frase: Saber quem está chamando e o que essa pessoa pode ver. O curso da Alura usa cookies; no projeto, use JWT.

### Projeto

- título: API de chamados
- resumo: Uma API para abrir, listar e responder chamados de suporte, com PostgreSQL, login e permissões. As etapas 03, 04 e 06 usam esta API.
- repositório: Repositório novo
- requisitos:
  - Pelo menos 5 tabelas: clientes, pedidos, chamados, mensagens e usuários
  - Migrations com Alembic e um script que gera dados fictícios
  - CRUD de chamados com filtros e paginação
  - Login com JWT e duas permissões: cliente e atendente
  - 8 perguntas de negócio respondidas em SQL, com JOIN e GROUP BY
  - Testes com pytest, incluindo os casos de erro
  - Documentação OpenAPI com exemplos
- stack: FastAPI · Pydantic · SQLAlchemy · Alembic · PostgreSQL · pytest
- pronto quando: Um cliente não consegue ver o chamado de outro, e existe um teste que prova isso.

## 03 · DOCKER E DEPLOY NA NUVEM

- fase: Fase 1
- rótulo: Etapa
- prioridade: crítico
- frase: Docker aparece em 39% das vagas de IA do Brasil e alguma cloud em 67%. Só o básico: a API no ar, com testes a cada push.
- recursos: https://docs.docker.com/get-started/workshop/ · https://docs.github.com/actions · https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html

### Esquerda

- id: 03-dockerfile-multi-stage | título: Dockerfile | nível: jr
  - frase: Empacotar a aplicação para rodar igual em qualquer máquina. É o formato que as clouds esperam receber.
- id: 03-docker-compose | título: Docker Compose | nível: jr
  - frase: Subir API e banco com um comando. Facilita a vida de quem vai avaliar o seu projeto.
- id: 03-github-actions | título: CI com GitHub Actions | nível: jr
  - frase: Rodar lint e testes a cada Pull Request. CI/CD aparece em 41% das vagas de IA; o básico entra já na fase 1.
- id: 03-variaveis-segredos | título: Chaves e variáveis de ambiente | nível: jr
  - frase: Guardar chaves fora do código, com .env no .gitignore e segredos na cloud. Chave vazada no GitHub vira conta para pagar.

### Direita

- id: 03-ecs-fargate | título: Deploy de container na AWS | nível: jr
  - frase: Publicar a imagem e acessar por um endereço público. Projeto no ar vale mais que projeto só no GitHub.
- id: 03-iam | título: IAM e alerta de gasto | nível: jr
  - frase: Dar só as permissões necessárias e criar um alerta de orçamento no primeiro dia. Cloud sem limite é um erro caro.
- id: 03-erros-logs | título: Erros e logs estruturados | nível: jr
  - frase: Devolver erros claros e registrar o que aconteceu, sem dados pessoais no log. É como você descobre um problema em produção.
- id: 03-logs-metricas-health-checks | título: Health check e retorno à versão anterior | nível: jr
  - frase: Saber se a aplicação está viva e voltar atrás quando um deploy quebra. É a primeira coisa que você olha quando algo falha.

### Projeto

- título: Esteira de deploy da API de chamados
- resumo: A API da etapa 02 empacotada em container e publicada na AWS por uma esteira automática. As próximas etapas usam a mesma esteira.
- repositório: Mesmo repositório da API de chamados (etapa 02)
- requisitos:
  - docker compose up sobe API e banco localmente
  - O Pull Request só entra com lint e testes verdes
  - O merge na main publica na AWS
  - Chaves fora da imagem e do repositório
  - Alerta de orçamento criado antes do primeiro recurso
  - Health check e um passo a passo para voltar à versão anterior
- stack: Docker · GitHub Actions · AWS · PostgreSQL gerenciado (Supabase ou RDS)
- pronto quando: O endereço abre e uma mudança chega ao ar sem passo manual.

## 04 · REACT E TYPESCRIPT

- fase: Fase 1
- rótulo: Etapa
- prioridade: alto
- frase: Etapa curta, para provar o que você já usa. React aparece em 20% das vagas de IA e em 64% das full stack do Brasil, a sua segunda porta de entrada.
- recursos: https://react.dev/learn · https://www.typescriptlang.org/docs/handbook/2/narrowing.html · https://tanstack.com/query/latest · https://zod.dev/basics

### Esquerda

- id: 04-typescript-estrito | título: TypeScript estrito e Zod | nível: jr
  - frase: Tipar as respostas da API sem usar any e validar o que chega com Zod. O erro aparece quando o back-end muda e a tela não.
- id: 04-componentes-hooks-estado | título: Componentes, hooks e estado | nível: jr
  - frase: Dividir a tela em partes e controlar o que muda. É o que se pede em um teste técnico de React.
- id: 04-react-query | título: Dados do servidor com React Query | nível: jr
  - frase: Buscar, guardar em cache e atualizar dados da API. Trata carregamento e erro sem código repetido.

### Direita

- id: 04-formularios-validacao | título: Formulários e login | nível: jr
  - frase: Validar dados na tela e proteger páginas. O painel de aprovação do agente vai precisar disso.
- id: 04-estados-ia | título: Carregando, erro e vazio | nível: jr
  - frase: Tratar todos os estados de uma tela, não só o que deu certo. É o que separa uma demo de um produto.

### Projeto

- título: Painel de chamados
- resumo: Uma tela para o atendente entrar, buscar, abrir e responder chamados da API que já está no ar. Comece sem curso e sem IA: esse é o teste da etapa.
- repositório: Repositório novo, ligado à API de chamados
- requisitos:
  - Login e lista vinda da API, com busca e filtro
  - Formulário com validação e mensagens de erro claras
  - Carregamento, erro e vazio tratados em todas as telas
  - TypeScript estrito, sem nenhum any
  - Funciona pelo teclado e no celular
- stack: React · TypeScript · TanStack Query · Zod
- pronto quando: A tela funciona sem tutorial. Se travar, estude só o ponto em que travou e volte.

## 05 · LLMS E RAG

- fase: Fase 1
- rótulo: Etapa
- prioridade: crítico
- frase: LLMs aparecem em 85% das vagas de IA do Brasil e RAG em 59%. A IA passa a responder com os documentos certos e a mostrar a fonte.
- recursos: https://github.com/pgvector/pgvector · https://ai.google.dev/gemini-api/docs/embeddings · https://ai.google.dev/gemini-api/docs/structured-output · https://ai.google.dev/gemini-api/docs/tokens

### Esquerda

- id: 05-tokens-contexto-custo | título: Tokens, contexto e custo | nível: jr
  - frase: Entender como o texto vira tokens e prever o custo antes de rodar. Você precisa estimar o gasto antes de publicar.
- id: 05-apis-llm | título: APIs de LLM e troca de modelo | nível: jr
  - frase: Chamar o modelo pelo código e trocar de fornecedor mudando um arquivo só. Deixe pronto para Gemini, OpenAI, Claude ou Azure OpenAI.
- id: 05-prompt-engineering | título: Prompts versionados | nível: jr
  - frase: Escrever instruções claras, com exemplos e limites, e guardar cada versão no Git. Prompt aparece em 40% das vagas de IA.
- id: 05-saida-estruturada | título: Saída estruturada em JSON | nível: jr
  - frase: Exigir uma resposta que siga um modelo Pydantic e validar antes de usar. Sem isso, o resto do sistema não pode confiar na resposta.
- id: 05-erros-retry-limites | título: Erros, limites e novas tentativas | nível: jr
  - frase: Tratar timeout, limite de uso e resposta inválida, tentando de novo com espera. A API do modelo vai falhar em algum momento.
- id: 05-chat-streaming | título: Chat com streaming | nível: jr
  - frase: Mostrar a resposta chegando aos poucos, com botão de parar. A pessoa espera menos e percebe que o sistema está trabalhando.
- id: 05-privacidade-dados | título: LGPD: o que não enviar ao modelo | nível: jr
  - frase: Coletar o mínimo e remover dados pessoais antes da chamada. No plano grátis do Gemini, o conteúdo pode ser usado para melhorar os produtos.

### Direita

- id: 05-embeddings | título: Embeddings | nível: jr
  - frase: Transformar textos em números que ficam próximos quando o sentido é parecido. É a base da busca por significado.
- id: 05-vector-databases-pgvector | título: pgvector no PostgreSQL | nível: jr
  - frase: Guardar e buscar embeddings no banco que você já conhece. Os cursos usam outros bancos; aprenda este pela documentação.
- id: 05-ingestao-chunking | título: Ingestão e chunking | nível: jr
  - frase: Dividir o documento em trechos e testar pelo menos 3 formas de cortar. Trecho mal cortado é causa comum de resposta ruim.
- id: 05-rag-sem-framework | título: RAG do zero, sem framework | nível: jr
  - frase: Buscar os trechos, montar o prompt e gerar a resposta com o seu próprio código. Assim você consegue explicar cada passo na entrevista.
- id: 05-reranking-citacoes | título: Citações e saber dizer “não encontrei” | nível: jr
  - frase: Mostrar de qual trecho veio a resposta e recusar quando não houver base. É isso que torna o sistema confiável.
- id: 05-rag-langchain | título: RAG com LangChain | nível: jr
  - frase: Refazer uma parte com o framework e comparar com a sua. LangChain ou LangGraph aparecem em 31% das vagas de IA.

### Projeto

- título: Assistente de documentos (vitrine 1)
- resumo: A pessoa envia PDFs, faz perguntas em um chat e recebe a resposta com o trecho de origem. É o primeiro projeto principal do portfólio.
- repositório: Repositório novo
- requisitos:
  - Envio de PDF com chunking e embeddings no pgvector
  - Chat em React com streaming e fontes clicáveis
  - Toda resposta cita o trecho e a página
  - Responde “não encontrei” quando não há base
  - 3 formas de cortar o texto comparadas, com a escolha explicada
  - 30 perguntas com resposta esperada e a taxa de acerto no README
  - Trocar de modelo mexe em um arquivo só
  - Cada usuário só consulta os próprios documentos
  - No ar pela esteira da etapa 03
- stack: FastAPI · PostgreSQL · pgvector · Gemini API · React · Docker
- pronto quando: Alguém de fora usa o link sem ajuda, e o README mostra o acerto antes e depois de uma melhoria.

## 06 · AGENTES, TOOL CALLING E MCP

- fase: Fase 1
- rótulo: Etapa
- prioridade: crítico
- frase: Agentes aparecem em 65% das vagas de IA do Brasil e em 73% das júnior e pleno. A IA deixa de só responder e passa a agir, com limites.
- recursos: https://ai.google.dev/gemini-api/docs/function-calling · https://docs.langchain.com/oss/python/langgraph/overview · https://modelcontextprotocol.io · https://genai.owasp.org/llm-top-10/

### Esquerda

- id: 06-tool-calling | título: Tool calling | nível: jr
  - frase: Descrever funções que o modelo pode pedir para usar, enquanto o seu código valida e executa. É a peça central de um agente.
- id: 06-agentes-multiagente | título: O ciclo do agente, feito à mão | nível: jr
  - frase: Escrever o laço de decidir, usar a ferramenta e olhar o resultado. Saber quando um fluxo fixo resolve melhor conta pontos na entrevista.
- id: 06-langgraph | título: LangGraph: estado e retomada | nível: jr
  - frase: Refazer o agente como um grafo que salva o progresso e continua depois de uma falha. Confira o código na documentação atual, porque muda rápido.
- id: 06-aprovacao-humana | título: Aprovação humana | nível: jr
  - frase: Pausar antes de ações sensíveis e esperar o sim de uma pessoa. É o jeito seguro de dar poder a um agente.

### Direita

- id: 06-mcp | título: MCP: servidor e cliente | nível: jr
  - frase: Expor as suas ferramentas em um padrão que outros agentes entendem. Aparece em 33% das vagas de IA do Brasil.
- id: 06-erros-ferramentas | título: Falhas e ações repetidas | nível: jr
  - frase: Tratar ferramenta fora do ar e impedir que a mesma ação rode duas vezes. Teste quebrando de propósito.
- id: 06-agentes-producao | título: Limite de passos, tempo e gasto | nível: jr
  - frase: Definir o máximo de passos, tempo e custo por execução. Sem limite, um laço infinito vira conta alta.
- id: 06-guardrails-prompt-injection | título: Prompt injection | nível: jr
  - frase: Tratar documento, e-mail e página como texto não confiável, porque podem trazer ordens escondidas. É o risco número 1 da lista da OWASP para LLMs.

### Projeto

- título: Agente de triagem de suporte (vitrine 2)
- resumo: Um chamado chega, o agente classifica, consulta o pedido e propõe uma ação. Uma pessoa aprova ou recusa no painel. É o segundo projeto principal do portfólio.
- repositório: Repositório novo
- requisitos:
  - Usa a API de chamados da etapa 02 e o painel da etapa 04
  - Pelo menos 3 ferramentas, com argumentos validados
  - Nenhuma ação sensível roda sem aprovação
  - O painel mostra cada passo do agente
  - Continua de onde parou depois de uma falha
  - Limite de passos, tempo e gasto por execução
  - Ferramentas expostas também por um servidor MCP
  - 5 tentativas de prompt injection testadas
- stack: Python · LangGraph · FastAPI · PostgreSQL · MCP · React
- pronto quando: Alguém usa o painel do começo ao fim sem a sua ajuda.

## 07 · EVALS

- fase: Fase 1
- rótulo: Etapa
- prioridade: crítico
- frase: Evals aparecem em 25% das vagas de IA do Brasil e em 39% das de fora. Aqui você troca “parece bom” por uma nota medida.
- recursos: https://deepeval.com/docs/getting-started · https://langfuse.com/docs · https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall

### Esquerda

- id: 07-evals-golden-set | título: Conjunto de testes (golden set) | nível: jr
  - frase: Juntar casos reais e difíceis com a resposta esperada. É a régua que diz se uma mudança melhorou ou piorou.
- id: 07-avaliacao-rag | título: Avaliar busca e resposta em separado | nível: jr
  - frase: Medir se o trecho certo foi encontrado e, depois, se a resposta está correta. Sem separar, você não sabe o que consertar.
- id: 07-avaliacao-agentes | título: Avaliar agentes | nível: jr
  - frase: Medir se a tarefa foi concluída, em quantos passos e a que custo. Olhar só a resposta final esconde problemas.
- id: 07-llm-as-judge | título: LLM como avaliador | nível: jr
  - frase: Usar um modelo para dar nota a respostas abertas e conferir parte das notas à mão. A nota do modelo também erra.

### Direita

- id: 07-evals-ci | título: Evals no CI | nível: jr
  - frase: Rodar a avaliação no Pull Request e avisar quando a qualidade cair. Assim, uma mudança de prompt passa por teste, como código.
- id: 07-observabilidade-llm | título: Custo e tempo por resposta | nível: jr
  - frase: Registrar tokens, custo e tempo de cada chamada. Observabilidade aparece em 44% das vagas de IA; o básico entra já na fase 1.
- id: 07-precisao-recall | título: Precisão, recall, treino e teste | nível: jr
  - frase: Saber o que cada medida mostra e por que não se testa com os dados usados para ajustar. Serve para o RAG e para a entrevista.
- id: 07-prompt-rag-fine-tuning | título: Prompt, RAG ou fine-tuning | nível: jr
  - frase: Explicar quando usar cada um. Falta de informação costuma pedir RAG; formato ou estilo fixo pode pedir fine-tuning.

### Projeto

- título: Laboratório de testes de IA
- resumo: Uma ferramenta que roda os mesmos casos em duas versões e mostra qual foi melhor em acerto, custo e tempo. Você aplica nas duas vitrines.
- repositório: Repositório novo
- requisitos:
  - Lê os casos de um arquivo e aceita qualquer API como alvo
  - 50 casos para o assistente e 30 para o agente
  - Mostra os casos que pioraram, não só a média
  - Nota do modelo avaliador conferida por você em 20 casos
  - Custo e tempo por resposta registrados
  - Roda no GitHub Actions e avisa quando o acerto cai
- stack: Python · Deepeval · GitHub Actions
- pronto quando: Os números das duas vitrines estão no README delas, com o que você mudou por causa deles.

## 08 · AUTOMAÇÃO COM N8N

- fase: Fase 1
- rótulo: Etapa
- prioridade: médio
- frase: Low-code aparece em 27% das vagas de IA júnior e pleno do Brasil. Etapa pequena, que abre a porta de “analista de automação com IA”.
- recursos: https://docs.n8n.io · https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries

### Esquerda

- id: 08-n8n | título: Fluxos no n8n | nível: jr
  - frase: Ligar sistemas em um fluxo visual e chamar a sua API no meio. Você entrega rápido o que levaria mais tempo em código.
- id: 08-webhooks | título: Webhooks | nível: jr
  - frase: Receber avisos de outros sistemas e confirmar que são legítimos. É por aqui que uma mensagem costuma chegar até o agente.

### Direita

- id: 08-n8n-falhas | título: Falhas e avisos no fluxo | nível: jr
  - frase: Tentar de novo quando um passo falha e avisar alguém se continuar falhando. Automação que quebra em silêncio é pior que tarefa manual.
- id: 08-codigo-ou-low-code | título: Código ou low-code | nível: jr
  - frase: Escolher entre n8n e Python e explicar o motivo. Fluxo simples vai bem no n8n; regra complexa e teste pedem código.

### Projeto

- título: Entrada automática de chamados
- resumo: Um formulário ou e-mail chega ao n8n, que chama o agente da etapa 06, registra o chamado e avisa a equipe.
- repositório: Mesmo repositório do agente (etapa 06)
- requisitos:
  - Entrada por webhook, com verificação de origem
  - O n8n chama a API do agente; a regra de negócio fica no código
  - Nova tentativa quando a API falha e aviso se continuar falhando
  - A mesma mensagem enviada duas vezes não cria dois chamados
  - Fluxo exportado em JSON no repositório, sem chaves
- stack: n8n · Webhooks · API do agente
- pronto quando: Uma mensagem de teste percorre o caminho inteiro sozinha, e uma falha provocada gera o aviso.

## 09 · CÓDIGO, BANCO E CI/CD

- fase: Fase 2
- rótulo: Módulo
- prioridade: escolha
- frase: CI/CD está em 41% das vagas de IA do Brasil. Escolha este módulo para deixar um projeto que já funciona rápido e fácil de mudar.
- recursos: https://www.postgresql.org/docs/current/using-explain.html · https://testcontainers.com/guides/getting-started-with-testcontainers-for-python/ · https://docs.github.com/actions

### Esquerda

- id: 09-clean-code-solid | título: SOLID aplicado | nível: pleno
  - frase: Organizar o código para trocar uma peça sem mexer nas outras. O teste é trocar o fornecedor do modelo em um arquivo só.
- id: 09-testcontainers | título: Testes com banco real | nível: pleno
  - frase: Rodar os testes contra um PostgreSQL de verdade, em container. Pega erros que um banco simulado esconde.
- id: 09-entrega-continua | título: Entrega contínua com retorno | nível: pleno
  - frase: Publicar aos poucos e voltar sozinho quando a nova versão falha. Você passa a publicar sem medo.

### Direita

- id: 09-indices-explain | título: Índices e EXPLAIN | nível: pleno
  - frase: Descobrir por que uma consulta está lenta, criar o índice certo e provar o ganho com números.
- id: 09-transacoes-locks | título: Transações | nível: pleno
  - frase: Garantir que várias mudanças aconteçam juntas ou não aconteçam, mesmo com dois acessos ao mesmo tempo.
- id: 09-sql-avancado | título: CTEs e window functions | nível: pleno
  - frase: Dividir consultas grandes e comparar linhas entre si. Útil para relatórios e para analisar o uso do seu sistema.

### Projeto

- título: Assistente, versão 2
- resumo: O assistente de documentos reorganizado e mais rápido, sem mudar o que o usuário vê.
- repositório: Repositório da vitrine 1
- requisitos:
  - Trocar de modelo mexe em um arquivo só, com teste
  - Uma consulta lenta melhorada, com EXPLAIN antes e depois
  - Testes de integração com PostgreSQL em container
  - Deploy com volta automática à versão anterior
- stack: Python · PostgreSQL · Testcontainers · GitHub Actions
- pronto quando: O README mostra o tempo da consulta antes e depois, e uma falha provocada volta sozinha.

## 10 · SEGURANÇA E OBSERVABILIDADE

- fase: Fase 2
- rótulo: Módulo
- prioridade: escolha
- frase: Observabilidade sobe de 23% nas vagas de IA pleno para 56% nas sênior. Escolha este módulo quando houver usuários de verdade.
- recursos: https://genai.owasp.org/llm-top-10/ · https://langfuse.com/docs · https://modelcontextprotocol.io · https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm

### Esquerda

- id: 10-owasp-llm | título: OWASP para LLMs | nível: pleno
  - frase: Conhecer os 10 riscos principais e checar cada um no seu projeto. Vira uma lista de verificação antes de publicar.
- id: 10-permissoes-ferramentas | título: Permissões das ferramentas | nível: pleno
  - frase: Dar ao agente só o acesso necessário para a tarefa. Isso limita o estrago quando a validação falha.
- id: 10-lgpd | título: LGPD na prática | nível: pleno
  - frase: Saber por que você guarda cada dado, por quanto tempo, e conseguir apagar. Vale para o banco, os logs e o que vai ao modelo.

### Direita

- id: 10-traces-langfuse | título: Traces com Langfuse | nível: pleno
  - frase: Ver cada chamada, ferramenta, tempo e gasto de uma execução. Sem isso, depurar um agente é adivinhação.
- id: 10-alertas-custo-latencia | título: Alertas de custo e lentidão | nível: pleno
  - frase: Ser avisado antes do usuário reclamar. Escolha poucos alertas, que peçam uma ação.
- id: 10-servidor-mcp-seguro | título: Servidor MCP com autenticação | nível: pleno
  - frase: Exigir identidade e permissão em cada ferramenta exposta. Um servidor MCP aberto é uma porta aberta.

### Projeto

- título: Agente blindado
- resumo: O agente de triagem atacado, corrigido e monitorado.
- repositório: Repositório da vitrine 2
- requisitos:
  - 30 ataques em um arquivo, rodando no CI
  - Cada ferramenta com a permissão mínima, com teste
  - Traces com custo e tempo de cada execução
  - 2 alertas que chegam até você
  - Servidor MCP com autenticação
  - Rotina que apaga os dados de um cliente
- stack: Python · Langfuse · MCP · GitHub Actions
- pronto quando: O README mostra quantos ataques passavam antes e quantos passam agora.

## 11 · AWS, TERRAFORM, FILAS E AZURE

- fase: Fase 2
- rótulo: Módulo
- prioridade: escolha
- frase: AWS aparece em 41% das vagas de IA do Brasil e Azure em 39%. Aprenda bem a AWS e saiba usar o Azure OpenAI.
- recursos: https://developer.hashicorp.com/terraform/tutorials/aws-get-started · https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/chatgpt · https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html

### Esquerda

- id: 11-s3 | título: Arquivos no S3 | nível: pleno
  - frase: Guardar os PDFs fora do servidor, em bucket privado e com link temporário. Quase toda aplicação com documentos precisa disso.
- id: 11-banco-producao | título: Banco em produção | nível: pleno
  - frase: Rodar o PostgreSQL gerenciado, com backup testado. Backup que nunca foi restaurado não conta.
- id: 11-filas-sqs | título: Filas com SQS | nível: pleno
  - frase: Processar tarefas demoradas em segundo plano. Quem envia 500 PDFs não pode ficar esperando a tela.

### Direita

- id: 11-bedrock | título: Modelos pelo Amazon Bedrock | nível: pleno
  - frase: Usar modelos pela conta AWS da empresa, com as mesmas permissões e a mesma fatura.
- id: 11-terraform | título: Terraform | nível: pleno
  - frase: Descrever a infraestrutura em código para recriar tudo e revisar mudanças. É o primeiro corte se este módulo ficar grande.
- id: 11-azure-openai | título: Azure OpenAI na prática | nível: pleno
  - frase: Ligar o seu projeto ao Azure OpenAI usando a troca de modelo que já existe. Não é outra trilha: é um exercício.

### Projeto

- título: Ingestão em fila na AWS
- resumo: O envio de PDFs do assistente passa a ser processado em segundo plano, com a infraestrutura em código.
- repositório: Repositório da vitrine 1
- requisitos:
  - 500 PDFs fictícios processados sem travar a tela
  - PDF com erro vai para uma fila separada, sem parar os outros
  - Infraestrutura criada e destruída com Terraform
  - Mesmo conjunto de testes rodado no Bedrock ou Gemini e no Azure OpenAI
  - Alerta de orçamento nas duas clouds
- stack: AWS (S3, SQS, RDS) · Terraform · Azure OpenAI
- pronto quando: Você destrói tudo, recria com um comando e o envio volta a funcionar.

## 12 · ARQUITETURA E SYSTEM DESIGN

- fase: Fase 2
- rótulo: Módulo
- prioridade: escolha
- frase: Sistemas distribuídos e design aparecem em 36% das vagas de IA de fora. Escolha este módulo antes de entrevistas para pleno.
- recursos: https://github.com/donnemartin/system-design-primer · https://www.postgresql.org/docs/current/textsearch.html · https://adr.github.io

### Esquerda

- id: 12-padroes-arquiteturais | título: Padrões de arquitetura | nível: pleno
  - frase: Conhecer as formas comuns de dividir um sistema e o preço de cada uma. Inclui saber dizer por que não usar microsserviços.
- id: 12-system-design-cache-filas-lb | título: System design de IA | nível: pleno
  - frase: Desenhar um sistema com LLM em voz alta: dados, modelo, cache, fila e falhas. É tema comum de entrevista.
- id: 12-adrs-trade-offs | título: Decisões registradas (ADR) | nível: pleno
  - frase: Escrever em uma página o que decidiu, o que descartou e por quê. Mostra raciocínio melhor que diagrama bonito.

### Direita

- id: 12-custo-cache-escala | título: Custo, cache e escala | nível: pleno
  - frase: Calcular quanto custa atender 10 mil usuários e reduzir a conta sem perder qualidade.
- id: 12-resiliencia | título: Plano B quando o modelo cai | nível: pleno
  - frase: Trocar de modelo, responder parcialmente ou avisar. O usuário não pode ver um erro cru.
- id: 12-chunking-busca-hibrida | título: Busca híbrida e reranking | nível: pleno
  - frase: Somar busca por palavra e por sentido e reordenar os resultados. Use só se o seu conjunto de testes mostrar ganho.

### Projeto

- título: Plano para 10 mil usuários
- resumo: Um teste de carga em uma vitrine, as correções que ele pedir e o documento que explica as decisões.
- repositório: Repositório da vitrine que tiver mais uso
- requisitos:
  - Custo por mês estimado para 100, 1 mil e 10 mil usuários
  - Cache e troca de modelo funcionando
  - Teste de carga antes e depois, com chamadas ao modelo simuladas
  - Busca híbrida comparada com a atual no conjunto de testes
  - 3 decisões registradas, cada uma com a alternativa descartada
- stack: Python · PostgreSQL · Redis ou cache no banco · Locust ou k6
- pronto quando: Você apresenta o desenho em voz alta, sem ler, e responde “por que não de outro jeito?”.

## 13 · ML BÁSICO E FINE-TUNING

- fase: Fase 2
- rótulo: Módulo
- prioridade: escolha
- frase: Fine-tuning aparece em 10% das vagas de IA do Brasil e em nenhuma júnior ou pleno. Serve para saber quando um modelo menor resolve melhor.
- recursos: https://developers.google.com/machine-learning/crash-course/classification · https://huggingface.co/learn/llm-course/en/chapter11/1 · https://scikit-learn.org/stable/user_guide.html

### Esquerda

- id: 13-amostragem | título: Amostragem e margem de erro | nível: pleno
  - frase: Saber se 30 perguntas bastam para confiar na nota ou se a melhora foi sorte. Uso direto nos seus evals.
- id: 13-classificacao-ml | título: Classificação com ML | nível: pleno
  - frase: Treinar um modelo simples para separar mensagens por tipo. Muitas vezes sai mais barato que um LLM.
- id: 13-metricas-validacao | título: Validação e métricas | nível: pleno
  - frase: Separar treino e teste, usar validação cruzada e escolher a métrica certa para o problema.

### Direita

- id: 13-pytorch-basico | título: Redes neurais com PyTorch | nível: pleno
  - frase: Entender como um modelo aprende, com um exemplo pequeno. O objetivo é ler e explicar, não pesquisar.
- id: 13-fine-tuning-lora | título: Fine-tuning com LoRA | nível: pleno
  - frase: Ajustar um modelo pequeno para uma tarefa repetitiva. Só vale depois de ter evals, para saber se melhorou.

### Projeto

- título: Três jeitos de classificar chamados
- resumo: A mesma tarefa resolvida por um modelo simples, por um LLM com prompt e por um modelo pequeno ajustado.
- repositório: Repositório novo
- requisitos:
  - Mesmos dados de teste para os três
  - Acerto, custo e tempo em uma tabela
  - Margem de erro calculada
  - Escolha final explicada em meia página
- stack: scikit-learn · PyTorch · Hugging Face · Python
- pronto quando: Você explica qual usaria em produção e em que caso mudaria de ideia.

## 14 · KUBERNETES

- fase: Fase 2
- rótulo: Módulo
- prioridade: por último
- frase: Aparece em 21% das vagas de IA do Brasil, mas em só 7% das júnior e pleno. Deixe por último e faça se o seu emprego usar.
- recursos: https://kubernetes.io/docs/tutorials/kubernetes-basics/ · https://kind.sigs.k8s.io

### Esquerda

- id: 14-kubernetes-basico | título: Pods, Deployments e Services | nível: pleno
  - frase: Entender as peças que mantêm um container rodando e acessível. É o vocabulário mínimo para conversar com o time.
- id: 14-configuracao-segredos | título: Configuração e segredos | nível: pleno
  - frase: Passar configuração e chaves sem colocar nada na imagem. Mesma regra das outras etapas, com outra ferramenta.

### Direita

- id: 14-atualizacao-gradual | título: Atualização gradual e retorno | nível: pleno
  - frase: Trocar a versão sem tirar o sistema do ar e voltar quando algo quebra.
- id: 14-escala-saude | título: Saúde e escala | nível: pleno
  - frase: Reiniciar o que travou e aumentar cópias quando a carga sobe. Meça antes de escalar.

### Projeto

- título: Agente no Kubernetes local
- resumo: O agente de triagem rodando em um cluster na sua máquina, sem custo de cloud.
- repositório: Repositório da vitrine 2
- requisitos:
  - Sobe com um comando em um cluster kind
  - Atualiza a versão sem derrubar as requisições em andamento
  - Volta à versão anterior com um comando
  - Uma cópia derrubada de propósito volta sozinha
- stack: Kubernetes · kind · Docker
- pronto quando: Você derruba uma parte ao vivo e explica o que o cluster fez para se recuperar.

## 15 · ALGORITMOS E TESTE TÉCNICO

- fase: Contínua
- rótulo: Trilha
- prioridade: médio
- frase: De 2 a 3 problemas por semana, em Python, da etapa 02 em diante. O objetivo é passar no teste técnico, não virar competidor.
- recursos: https://neetcode.io/practice · https://docs.python.org/pt-br/3/tutorial/

### Esquerda

- id: 15-arrays-hash-two-pointers | título: Arrays, hash maps e two pointers | nível: jr
  - frase: Resolver buscas e contagens sem percorrer a lista várias vezes. Comece por aqui.
- id: 15-pilhas-filas-arvores | título: Pilhas, filas, árvores e busca binária | nível: jr
  - frase: Escolher a estrutura certa e praticar recursão. Faça depois que o primeiro grupo estiver natural.

### Direita

- id: 15-grafos-bfs-dfs | título: Grafos: BFS e DFS | nível: jr
  - frase: Percorrer relações e achar caminhos. Um agente em LangGraph também é um grafo, então a ideia volta.
- id: 15-entrevistas-simuladas | título: Teste técnico em voz alta | nível: jr
  - frase: Explicar o raciocínio enquanto resolve, sem consultar nada. O entrevistador avalia como você pensa.

### Projeto

- título: Caderno de problemas
- resumo: Um repositório com os problemas que você resolveu em Python, organizados por padrão e com a explicação nas suas palavras.
- repositório: Repositório novo
- requisitos:
  - 80 problemas resolvidos
  - Cada solução com teste e complexidade comentada
  - Cada problema errado refeito uma semana depois
  - Nenhuma solução escrita por IA
  - 4 simulações gravadas
- stack: Python · pytest
- pronto quando: Você resolve um problema médio explicando em voz alta, sem consultar nada.

## 16 · PORTFÓLIO E CANDIDATURAS

- fase: Contínua
- rótulo: Trilha
- prioridade: crítico
- frase: Comece a se candidatar toda semana assim que a primeira vitrine estiver no ar, na etapa 05. Não espere terminar o roadmap.
- recursos: https://developers.google.com/tech-writing · https://docs.github.com/en/account-and-profile

### Esquerda

- id: 16-curriculo-linkedin-portfolio | título: Currículo e LinkedIn para IA | nível: jr
  - frase: Usar no perfil as palavras da vaga que você já sabe provar com projeto. O seu diferencial é entregar o produto inteiro: IA em Python e tela em React.
- id: 16-estudo-de-caso | título: README como estudo de caso | nível: jr
  - frase: Contar o problema, as escolhas, os números e o que deu errado. Dois projetos bem explicados valem mais que dez sem contexto.

### Direita

- id: 16-candidaturas | título: Candidaturas em duas frentes | nível: jr
  - frase: Mirar IA júnior e full stack ou back-end júnior com projeto de IA. Só 8 das 123 vagas de IA do Brasil eram júnior.

### Projeto

- título: Site de portfólio
- resumo: Uma página com as duas vitrines como estudos de caso, no ar e com vídeo curto.
- repositório: Repositório novo
- requisitos:
  - As 2 vitrines com link, vídeo de até 2 minutos e números
  - Bom no celular e pelo teclado
  - Contato e currículo a um clique
- stack: React ou Next.js · Vercel
- pronto quando: Uma pessoa que não programa entende em 1 minuto o que você faz.

## Mapa de progresso A: do site publicado (schemaVersion menor que 3) para a v4

- 00-desenvolvimento-com-ia → 01-desenvolvimento-com-ia
- 00-git-pull-requests → 01-git-pull-requests
- 00-terminal-linux → 01-terminal-linux
- 00-typescript-estrito → 04-typescript-estrito
- 01-componentes-hooks-estado → 04-componentes-hooks-estado
- 01-formularios-validacao → 04-formularios-validacao
- 01-react-query → 04-react-query
- 02-autenticacao-autorizacao → 02-autenticacao-autorizacao
- 02-design-apis-rest → 02-design-apis-rest
- 02-erros-logs → 03-erros-logs
- 03-indices-explain → 09-indices-explain
- 03-modelagem-relacional → 02-modelagem-relacional
- 03-sql-avancado → 09-sql-avancado
- 03-transacoes-locks → 09-transacoes-locks
- 04-testcontainers → 09-testcontainers
- 05-docker-compose → 03-docker-compose
- 05-dockerfile-multi-stage → 03-dockerfile-multi-stage
- 05-github-actions → 03-github-actions
- 05-kubernetes-basico → 14-kubernetes-basico
- 05-logs-metricas-health-checks → 03-logs-metricas-health-checks
- 05-variaveis-segredos → 03-variaveis-segredos
- 06-ecs-fargate → 03-ecs-fargate
- 06-iam → 03-iam
- 06-rds-dynamodb → 11-banco-producao
- 06-s3 → 11-s3
- 06-terraform-cdk → 11-terraform
- 07-filas-sqs-rabbitmq → 11-filas-sqs
- 07-resiliencia → 12-resiliencia
- 09-fastapi → 02-fastapi
- 09-pydantic → 02-pydantic
- 09-pytest → 01-pytest
- 09-python-moderno → 01-python-moderno
- 09-sqlalchemy-alembic → 02-sqlalchemy-alembic
- 09-uv-empacotamento-docker → 01-uv-ruff
- 10-chunking-busca-hibrida → 12-chunking-busca-hibrida
- 10-embeddings → 05-embeddings
- 10-evals-ci → 07-evals-ci
- 10-evals-golden-set → 07-evals-golden-set
- 10-prompting-structured-output → 05-saida-estruturada
- 10-reranking-citacoes → 05-reranking-citacoes
- 10-tokens-contexto-custo → 05-tokens-contexto-custo
- 10-vector-databases-pgvector → 05-vector-databases-pgvector
- 11-agentes-multiagente → 06-agentes-multiagente
- 11-agentes-producao → 06-agentes-producao
- 11-avaliacao-agentes → 07-avaliacao-agentes
- 11-guardrails-prompt-injection → 06-guardrails-prompt-injection
- 11-langgraph → 06-langgraph
- 11-mcp → 06-mcp
- 11-observabilidade-llm → 07-observabilidade-llm
- 11-tool-calling → 06-tool-calling
- 12-arrays-hash-two-pointers → 15-arrays-hash-two-pointers
- 12-entrevistas-simuladas-ingles → 15-entrevistas-simuladas
- 12-grafos-bfs-dfs → 15-grafos-bfs-dfs
- 12-pilhas-filas-arvores → 15-pilhas-filas-arvores
- 12-system-design-cache-filas-lb → 12-system-design-cache-filas-lb
- 13-adrs-trade-offs → 12-adrs-trade-offs
- 13-clean-code-solid → 09-clean-code-solid
- 13-curriculo-linkedin-portfolio → 16-curriculo-linkedin-portfolio

## Mapa de progresso B: da v3 local (schemaVersion 3) para a v4

- 00-desenvolvimento-com-ia → 01-desenvolvimento-com-ia
- 00-git-pull-requests → 01-git-pull-requests
- 00-terminal-linux → 01-terminal-linux
- 00-variaveis-segredos → 03-variaveis-segredos
- 01-classes-dataclasses → 01-classes-dataclasses
- 01-fundamentos-python → 01-fundamentos-python
- 01-python-moderno → 01-python-moderno
- 01-uv-ruff → 01-uv-ruff
- 02-indices-explain → 09-indices-explain
- 02-modelagem-relacional → 02-modelagem-relacional
- 02-select-join-group → 02-select-join-group
- 02-sql-avancado → 09-sql-avancado
- 02-sql-parametros → 02-sql-parametros
- 02-transacoes-locks → 09-transacoes-locks
- 03-autenticacao-autorizacao → 02-autenticacao-autorizacao
- 03-design-apis-rest → 02-design-apis-rest
- 03-erros-logs → 03-erros-logs
- 03-fastapi → 02-fastapi
- 03-pydantic → 02-pydantic
- 03-pytest → 01-pytest
- 03-sqlalchemy-alembic → 02-sqlalchemy-alembic
- 03-webhooks → 08-webhooks
- 04-apis-llm → 05-apis-llm
- 04-erros-retry-limites → 05-erros-retry-limites
- 04-privacidade-dados → 05-privacidade-dados
- 04-prompt-engineering → 05-prompt-engineering
- 04-saida-estruturada → 05-saida-estruturada
- 04-tokens-contexto-custo → 05-tokens-contexto-custo
- 05-avaliacao-rag → 07-avaliacao-rag
- 05-chunking-busca-hibrida → 12-chunking-busca-hibrida
- 05-embeddings → 05-embeddings
- 05-ingestao-chunking → 05-ingestao-chunking
- 05-rag-langchain → 05-rag-langchain
- 05-rag-sem-framework → 05-rag-sem-framework
- 05-reranking-citacoes → 05-reranking-citacoes
- 05-vector-databases-pgvector → 05-vector-databases-pgvector
- 06-banco-producao → 11-banco-producao
- 06-docker-compose → 03-docker-compose
- 06-dockerfile-multi-stage → 03-dockerfile-multi-stage
- 06-ecs-fargate → 03-ecs-fargate
- 06-github-actions → 03-github-actions
- 06-iam → 03-iam
- 06-logs-metricas-health-checks → 03-logs-metricas-health-checks
- 06-s3 → 11-s3
- 07-chat-streaming → 05-chat-streaming
- 07-componentes-hooks-estado → 04-componentes-hooks-estado
- 07-estados-ia → 04-estados-ia
- 07-formularios-validacao → 04-formularios-validacao
- 07-react-query → 04-react-query
- 07-typescript-estrito → 04-typescript-estrito
- 08-agentes-multiagente → 06-agentes-multiagente
- 08-agentes-producao → 06-agentes-producao
- 08-aprovacao-humana → 06-aprovacao-humana
- 08-erros-ferramentas → 06-erros-ferramentas
- 08-langgraph → 06-langgraph
- 08-mcp → 06-mcp
- 08-n8n → 08-n8n
- 08-tool-calling → 06-tool-calling
- 09-avaliacao-agentes → 07-avaliacao-agentes
- 09-evals-ci → 07-evals-ci
- 09-evals-golden-set → 07-evals-golden-set
- 09-guardrails-prompt-injection → 06-guardrails-prompt-injection
- 09-lgpd → 10-lgpd
- 09-llm-as-judge → 07-llm-as-judge
- 09-observabilidade-llm → 07-observabilidade-llm
- 09-permissoes-ferramentas → 10-permissoes-ferramentas
- 10-arrays-hash-two-pointers → 15-arrays-hash-two-pointers
- 10-entrevistas-simuladas → 15-entrevistas-simuladas
- 10-grafos-bfs-dfs → 15-grafos-bfs-dfs
- 10-pilhas-filas-arvores → 15-pilhas-filas-arvores
- 11-candidaturas → 16-candidaturas
- 11-curriculo-linkedin-portfolio → 16-curriculo-linkedin-portfolio
- 11-estudo-de-caso → 16-estudo-de-caso

Id que não está no mapa sai do progresso.
