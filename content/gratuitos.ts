// content/gratuitos.ts: cursos e guias gratuitos por tópico, gerada em 27/12/2026.

export type FreeResource = {
  id: string;
  partNumber: string;
  name: string;
  provider: string;
  language: 'pt' | 'en';
  url: string;
  topics: string[]; // ids de tópicos de content/parts.ts
};

export const freeResources: FreeResource[] = [
  { id: 'claude-code-101', partNumber: '00', name: 'Claude Code 101', provider: 'Anthropic', language: 'en', url: 'https://academy.claude.com/courses/claude-code-101', topics: ['00-desenvolvimento-com-ia'] },
  { id: 'twelve-factor-config', partNumber: '00', name: 'The Twelve-Factor App: Config', provider: '12factor.net', language: 'en', url: 'https://12factor.net/config', topics: ['00-variaveis-segredos'] },
  { id: 'uv-projects', partNumber: '01', name: 'Guia de projetos com uv', provider: 'Astral', language: 'en', url: 'https://docs.astral.sh/uv/guides/projects/', topics: ['01-uv-ruff'] },
  { id: 'httpx-docs', partNumber: '01', name: 'Documentação do HTTPX', provider: 'HTTPX', language: 'en', url: 'https://www.python-httpx.org', topics: ['01-consumo-apis-httpx'] },
  { id: 'cs50-sql', partNumber: '02', name: 'CS50 SQL: Introduction to Databases', provider: 'Harvard', language: 'en', url: 'https://cs50.harvard.edu/sql', topics: ['02-modelagem-relacional', '02-indices-explain'] },
  { id: 'postgres-window', partNumber: '02', name: 'Tutorial de window functions', provider: 'PostgreSQL', language: 'en', url: 'https://www.postgresql.org/docs/current/tutorial-window.html', topics: ['02-sql-avancado'] },
  { id: 'fastapi-do-zero', partNumber: '03', name: 'FastAPI do Zero', provider: 'Eduardo Mendes', language: 'pt', url: 'https://fastapidozero.dunossauro.com/estavel/', topics: ['03-fastapi', '03-sqlalchemy-alembic', '03-autenticacao-autorizacao', '03-pytest', '06-github-actions'] },
  { id: 'github-webhooks', partNumber: '03', name: 'Validar entregas de webhook, com exemplo em Python', provider: 'GitHub', language: 'en', url: 'https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries', topics: ['03-webhooks'] },
  { id: 'claude-api', partNumber: '04', name: 'Building with the Claude API', provider: 'Anthropic', language: 'en', url: 'https://academy.claude.com/courses/building-with-the-claude-api', topics: ['04-streaming', '04-saida-estruturada', '04-primeiros-evals', '08-tool-calling', '05-chunking-busca-hibrida'] },
  { id: 'google-embeddings', partNumber: '05', name: 'Curso intensivo de ML: Embeddings', provider: 'Google', language: 'pt', url: 'https://developers.google.com/machine-learning/crash-course/embeddings?hl=pt-br', topics: ['05-embeddings'] },
  { id: 'pgvector-tigerdata', partNumber: '05', name: 'PostgreSQL como banco vetorial com pgvector', provider: 'Tiger Data', language: 'en', url: 'https://www.tigerdata.com/blog/postgresql-as-a-vector-database-using-pgvector', topics: ['05-vector-databases-pgvector', '05-rag-sem-framework'] },
  { id: 'claude-reduce-hallucinations', partNumber: '05', name: 'Reduzir alucinações: citações e “não sei”', provider: 'Anthropic', language: 'en', url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations', topics: ['05-reranking-citacoes'] },
  { id: 'docker-workshop', partNumber: '06', name: 'Docker workshop', provider: 'Docker', language: 'en', url: 'https://docs.docker.com/get-started/workshop/', topics: ['06-docker-compose'] },
  { id: 'aws-cp-essentials', partNumber: '06', name: 'AWS Cloud Practitioner Essentials', provider: 'AWS', language: 'en', url: 'https://aws.amazon.com/pt/training/course-descriptions/cloud-practitioner-essentials/', topics: ['06-iam'] },
  { id: 'langgraph-intro', partNumber: '08', name: 'Introduction to LangGraph', provider: 'LangChain Academy', language: 'en', url: 'https://academy.langchain.com/courses/intro-to-langgraph', topics: ['08-langgraph', '08-aprovacao-humana', '08-erros-ferramentas'] },
  { id: 'mcp-intro', partNumber: '08', name: 'Introduction to Model Context Protocol', provider: 'Anthropic', language: 'en', url: 'https://academy.claude.com/courses/introduction-to-model-context-protocol', topics: ['08-mcp'] },
  { id: 'hf-agents', partNumber: '08', name: 'Agents Course', provider: 'Hugging Face', language: 'en', url: 'https://huggingface.co/learn/agents-course', topics: ['08-agentes-multiagente', '08-tool-calling'] },
  { id: 'hf-agents-eval', partNumber: '09', name: 'Agents Course: observabilidade e avaliação', provider: 'Hugging Face', language: 'en', url: 'https://huggingface.co/learn/agents-course/bonus-unit2/introduction', topics: ['09-avaliacao-agentes', '09-observabilidade-llm'] },
  { id: 'hamel-evals', partNumber: '09', name: 'AI Evals, curso por e-mail', provider: 'Hamel Husain', language: 'en', url: 'https://ai.hamel.dev/eval-course', topics: ['09-evals-golden-set', '09-llm-as-judge', '05-avaliacao-rag'] },
  { id: 'portswigger-llm', partNumber: '09', name: 'Web LLM attacks, com laboratórios', provider: 'PortSwigger', language: 'en', url: 'https://portswigger.net/web-security/learning-paths/llm-attacks', topics: ['09-guardrails-prompt-injection', '09-permissoes-ferramentas'] },
  { id: 'neetcode-150', partNumber: '10', name: 'NeetCode 150', provider: 'NeetCode', language: 'en', url: 'https://neetcode.io/practice/practice/neetcode150', topics: ['10-arrays-hash-two-pointers', '10-pilhas-filas-arvores', '10-grafos-bfs-dfs'] },
  { id: 'tech-interview-handbook', partNumber: '10', name: 'Tech Interview Handbook', provider: 'Yangshun Tay', language: 'en', url: 'https://techinterviewhandbook.org/', topics: ['10-entrevistas-simuladas', '11-curriculo-linkedin-portfolio', '11-candidaturas'] },
  { id: 'fcc-b1-english', partNumber: '11', name: 'B1 English for Developers', provider: 'freeCodeCamp', language: 'en', url: 'https://www.freecodecamp.org/learn/b1-english-for-developers/', topics: ['11-ingles-c1', '00-documentacao-ingles'] },
];
