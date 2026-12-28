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
  { id: 'claude-code-101', partNumber: '01', name: 'Claude Code 101', provider: 'Anthropic', language: 'en', url: 'https://academy.claude.com/courses/claude-code-101', topics: ['01-desenvolvimento-com-ia'] },
  { id: 'uv-projects', partNumber: '01', name: 'Guia de projetos com uv', provider: 'Astral', language: 'en', url: 'https://docs.astral.sh/uv/guides/projects/', topics: ['01-uv-ruff'] },
  { id: 'httpx-docs', partNumber: '01', name: 'Documentação do HTTPX', provider: 'HTTPX', language: 'en', url: 'https://www.python-httpx.org', topics: ['01-python-moderno'] },
  { id: 'cs50-sql', partNumber: '02', name: 'CS50 SQL: Introduction to Databases', provider: 'Harvard', language: 'en', url: 'https://cs50.harvard.edu/sql', topics: ['02-modelagem-relacional', '09-indices-explain'] },
  { id: 'fastapi-do-zero', partNumber: '02', name: 'FastAPI do Zero', provider: 'Eduardo Mendes', language: 'pt', url: 'https://fastapidozero.dunossauro.com/estavel/', topics: ['02-fastapi', '02-sqlalchemy-alembic', '02-autenticacao-autorizacao', '01-pytest', '03-github-actions'] },
  { id: 'twelve-factor-config', partNumber: '03', name: 'The Twelve-Factor App: Config', provider: '12factor.net', language: 'en', url: 'https://12factor.net/config', topics: ['03-variaveis-segredos'] },
  { id: 'docker-workshop', partNumber: '03', name: 'Docker workshop', provider: 'Docker', language: 'en', url: 'https://docs.docker.com/get-started/workshop/', topics: ['03-docker-compose'] },
  { id: 'aws-cp-essentials', partNumber: '03', name: 'AWS Cloud Practitioner Essentials', provider: 'AWS', language: 'en', url: 'https://aws.amazon.com/pt/training/course-descriptions/cloud-practitioner-essentials/', topics: ['03-iam'] },
  { id: 'claude-api', partNumber: '05', name: 'Building with the Claude API', provider: 'Anthropic', language: 'en', url: 'https://academy.claude.com/courses/building-with-the-claude-api', topics: ['05-chat-streaming', '05-saida-estruturada', '07-evals-golden-set', '06-tool-calling', '12-chunking-busca-hibrida'] },
  { id: 'google-embeddings', partNumber: '05', name: 'Curso intensivo de ML: Embeddings', provider: 'Google', language: 'pt', url: 'https://developers.google.com/machine-learning/crash-course/embeddings?hl=pt-br', topics: ['05-embeddings'] },
  { id: 'pgvector-tigerdata', partNumber: '05', name: 'PostgreSQL como banco vetorial com pgvector', provider: 'Tiger Data', language: 'en', url: 'https://www.tigerdata.com/blog/postgresql-as-a-vector-database-using-pgvector', topics: ['05-vector-databases-pgvector', '05-rag-sem-framework'] },
  { id: 'claude-reduce-hallucinations', partNumber: '05', name: 'Reduzir alucinações: citações e “não sei”', provider: 'Anthropic', language: 'en', url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations', topics: ['05-reranking-citacoes'] },
  { id: 'langgraph-intro', partNumber: '06', name: 'Introduction to LangGraph', provider: 'LangChain Academy', language: 'en', url: 'https://academy.langchain.com/courses/intro-to-langgraph', topics: ['06-langgraph', '06-aprovacao-humana', '06-erros-ferramentas'] },
  { id: 'mcp-intro', partNumber: '06', name: 'Introduction to Model Context Protocol', provider: 'Anthropic', language: 'en', url: 'https://academy.claude.com/courses/introduction-to-model-context-protocol', topics: ['06-mcp'] },
  { id: 'hf-agents', partNumber: '06', name: 'Agents Course', provider: 'Hugging Face', language: 'en', url: 'https://huggingface.co/learn/agents-course', topics: ['06-agentes-multiagente', '06-tool-calling'] },
  { id: 'portswigger-llm', partNumber: '06', name: 'Web LLM attacks, com laboratórios', provider: 'PortSwigger', language: 'en', url: 'https://portswigger.net/web-security/learning-paths/llm-attacks', topics: ['06-guardrails-prompt-injection', '10-permissoes-ferramentas'] },
  { id: 'hf-agents-eval', partNumber: '07', name: 'Agents Course: observabilidade e avaliação', provider: 'Hugging Face', language: 'en', url: 'https://huggingface.co/learn/agents-course/bonus-unit2/introduction', topics: ['07-avaliacao-agentes', '07-observabilidade-llm'] },
  { id: 'hamel-evals', partNumber: '07', name: 'AI Evals, curso por e-mail', provider: 'Hamel Husain', language: 'en', url: 'https://ai.hamel.dev/eval-course', topics: ['07-evals-golden-set', '07-llm-as-judge', '07-avaliacao-rag'] },
  { id: 'github-webhooks', partNumber: '08', name: 'Validar entregas de webhook, com exemplo em Python', provider: 'GitHub', language: 'en', url: 'https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries', topics: ['08-webhooks'] },
  { id: 'postgres-window', partNumber: '09', name: 'Tutorial de window functions', provider: 'PostgreSQL', language: 'en', url: 'https://www.postgresql.org/docs/current/tutorial-window.html', topics: ['09-sql-avancado'] },
  { id: 'neetcode-150', partNumber: '15', name: 'NeetCode 150', provider: 'NeetCode', language: 'en', url: 'https://neetcode.io/practice/practice/neetcode150', topics: ['15-arrays-hash-two-pointers', '15-pilhas-filas-arvores', '15-grafos-bfs-dfs'] },
  { id: 'tech-interview-handbook', partNumber: '15', name: 'Tech Interview Handbook', provider: 'Yangshun Tay', language: 'en', url: 'https://techinterviewhandbook.org/', topics: ['15-entrevistas-simuladas', '16-curriculo-linkedin-portfolio', '16-candidaturas'] },
  { id: 'fcc-b1-english', partNumber: '16', name: 'B1 English for Developers', provider: 'freeCodeCamp', language: 'en', url: 'https://www.freecodecamp.org/learn/b1-english-for-developers/', topics: ['16-candidaturas'] },
];
