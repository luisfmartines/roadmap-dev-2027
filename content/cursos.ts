// content/cursos.ts: a lista única do plano, com Alura e gratuitos juntos. Versão 4.2, 28/12/2026.
// A tela lê só este arquivo. Os dados de cada curso continuam em alura.ts e gratuitos.ts.

import { aluraCourses, type AluraPhase } from './alura';
import { freeResources, type FreeResource } from './gratuitos';

export type CourseSource = 'alura' | 'gratuito';
export type CourseItem = {
  id: string;
  order: number; // posição no plano
  partNumber: string;
  phase: AluraPhase;
  name: string;
  url: string;
  source: CourseSource;
  origin: string; // linha de baixo do card: "Alura" ou "Gratuito · canal ou site"
  provider: string;
  kind: FreeResource['kind'];
  language: 'pt' | 'en';
  hours: number | null; // null: gratuito, sem carga informada
  topics: string[]; // ids de content/parts.ts
};

/** Ordem do plano, uma linha por parte. Para tirar um curso, apague o id daqui. */
const plan: string[] = [
  'git-colaborativo-workflows-e-boas-praticas-em-equipe', 'linux-operacoes-fundamentos-comandos', 'uv-projects', 'python-aplicando-orientacao-objetos', 'python-avance-orientacao-objetos-consuma-api', 'python-aplicando-boas-praticas-pep-8', 'praticando-python-programacao-assincrona', 'httpx-docs', 'python-testes-automatizados-qualidade-codigo', 'claude-code-101', 'engenharia-software-ia-no-fluxo-real-de-desenvolvimento',
  'modelagem-banco-relacional-entidade-relacionamento-atributo', 'persistencia-dados-python-banco-de-dados-arquivos-apis-rest', 'consultas-com-sql-joins-views-e-transacoes', 'cs50-sql', 'python-sql-integrando-banco-consultas', 'padroes-api-http-modelagem-apis', 'api-rest-fastapi-bancodedados-python-web', 'fastapi-do-zero', 'seguranca-apis-owasp-top-10',
  'docker-criando-gerenciando-containers', 'docker-workshop', 'twelve-factor-config', 'integracao-continua-pipelines-testes-automatizados-github-actions', 'aws-cp-essentials', 'gestao-identidades-acesso-iam', 'cloud-realize-deploy-aplicacoes-aws', 'scripting-crie-pipelines-github-actions-deploy-aws', 'gestao-segredos-aplicacoes', 'logs-estrategias-de-coleta-e-gestao',
  'react-utilizando-hooks-gerenciar-estados', 'react-desenvolva-aplicacoes-tipadas-escalaveis-typescript', 'react-consumindo-apis-http', 'react-query-gerenciando-http-state', 'react-eleve-nivel-formularios-zod-react-hook-form',
  'ai-apps-llms', 'gemini-python-criando-ferramentas-api', 'prompt-engineering-ai', 'claude-api', 'google-embeddings', 'langchain-chatbots-rag', 'pgvector-tigerdata', 'langchain-rag-avancado', 'claude-reduce-hallucinations', 'langchain-criando-chatbots-inteligentes-rag', 'vercel-ia-sdk-construindo-chatbot-next-js',
  'langchain-agente-ia', 'hf-agents', 'langgraph-intro', 'langgraph-multiagentes', 'mcp-intro', 'protocolos-agentes-inteligentes', 'projeto-agente-inteligente',
  'google-ml-classificacao', 'hamel-evals', 'gitactions-mlflow-deepeval', 'produtos-ia-evals-observabilidade-conformidade', 'hf-agents-eval',
  'n8n-devs-construindo-workflows-inteligentes', 'n8n-docs', 'automacao-n8n-integracao-bases-de-conhecimento', 'n8n-devs-automatizando-recuperacao-incidentes', 'github-webhooks',
  'design-python-solid-boas-praticas', 'postgres-window', 'administracao-postgresql-desempenho-otimizacao', 'testcontainers-python', 'entrega-continua-docker-githubactions-python',
  'prompt-injection-jailbreak', 'owasp-top-10-para-llms', 'portswigger-llm', 'ia-seguranca-desenvolvimento-software', 'ia-mcp-servers-tools-integracao', 'langfuse-observabilidade-llms', 'lgpd-conhecendo-legislacao-proteger-dados-pessoais',
  'amazon-s3-manipule-armazene-objetos-nuvem', 'banco-dados-aws-rds-dynamodB', 'aws-sqs-mensageria-desacoplamento-sistemas', 'terraform-aws', 'terraform-provisionando-infraestrutura-na-nuvem', 'amazon-bedrock-ia-aws', 'amazon-bedrock-aws-ia', 'azure-openai-chat',
  'padroes-arquiteturais-software', 'adr-github', 'system-design-primer', 'system-design-projetando-sistemas-para-cenarios-reais', 'arquitetura-de-solucoes-com-ia-e-agentes',
  'estatistica-probabilidade-e-amostragem', 'classificacao-aprendendo-classificar-dados-machine-learning', 'classificacao-validacao-modelos-metricas-avaliacao', 'pytorch-redes-neurais', 'hf-finetuning', 'fine-tuning-ia',
  'kubernetes-basics', 'kubernetes-foundation',
  'praticando-python-estruturas-dados', 'python-collections-conjuntos-e-dicionarios', 'neetcode-150', 'tech-interview-handbook',
  'technical-writing-estrategias-ferramentas-boas-praticas',
];

const phaseOfPart = (partNumber: string): AluraPhase => {
  const n = Number(partNumber);
  return n <= 8 ? 1 : n <= 14 ? 2 : 'continua';
};

type Entry = Omit<CourseItem, 'order'>;

const entries = new Map<string, Entry>([
  ...aluraCourses.map((c): [string, Entry] => [
    c.id,
    {
      id: c.id,
      partNumber: c.partNumber,
      phase: c.phase,
      name: c.name,
      url: c.url,
      source: 'alura',
      origin: 'Alura',
      provider: 'Alura',
      kind: 'Curso',
      language: 'pt',
      hours: c.hours,
      topics: c.topics,
    },
  ]),
  ...freeResources.map((f): [string, Entry] => [
    f.id,
    {
      id: f.id,
      partNumber: f.partNumber,
      phase: phaseOfPart(f.partNumber),
      name: f.name,
      url: f.url,
      source: 'gratuito',
      origin: `Gratuito · ${f.provider}`,
      provider: f.provider,
      kind: f.kind,
      language: f.language,
      hours: null,
      topics: f.topics,
    },
  ]),
]);

export const courses: CourseItem[] = plan.map((id, i) => {
  const entry = entries.get(id);
  if (!entry) throw new Error(`Curso do plano sem dados: ${id}`);
  return { ...entry, order: i + 1 };
});

export const freeCourses: CourseItem[] = courses.filter((c) => c.source === 'gratuito');
export const coursesByPart = (partNumber: string): CourseItem[] => courses.filter((c) => c.partNumber === partNumber);
export const coursesByTopic = (topicId: string): CourseItem[] => courses.filter((c) => c.topics.includes(topicId));
export const coursesByPhase = (phase: AluraPhase): CourseItem[] => courses.filter((c) => c.phase === phase);

/** Horas de uma fase. Só a Alura informa carga; os gratuitos ficam fora desta soma. */
export const hoursByPhase = (phase: AluraPhase): number => coursesByPhase(phase).reduce((s, c) => s + (c.hours ?? 0), 0);
