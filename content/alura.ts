import type { AluraCourse } from '@/lib/schema';

const nodeUrl = 'https://www.alura.com.br/cursos-online-programacao/node-js';

export const alura: AluraCourse[] = [
  {
    id: 'cursos-react',
    partNumber: '01',
    name: 'Cursos de React',
    url: 'https://www.alura.com.br/cursos-online-front-end/reactjs',
  },
  {
    id: 'api-rest-nestjs-typescript',
    partNumber: '02',
    name: 'API REST com NestJS e TypeScript',
    url: 'https://www.alura.com.br/curso-online-nestjs-api-rest-typescript',
  },
  {
    id: 'formacao-nodejs-express',
    partNumber: '02',
    name: 'Formação Node.js com Express',
    url: nodeUrl,
  },
  {
    id: 'formacao-autenticacao-testes-seguranca-nodejs',
    partNumber: '02',
    name: 'Formação Autenticação, testes e segurança em Node.js',
    url: nodeUrl,
  },
  {
    id: 'cursos-dados',
    partNumber: '03',
    name: 'Cursos de dados',
    url: 'https://www.alura.com.br/cursos-online-dados',
  },
  {
    id: 'testes-jest-testing-library',
    partNumber: '04',
    name: 'Primeiros testes com Jest e Testing Library',
    url: 'https://www.alura.com.br/curso-online-react-primeiros-testes-jest-testing-library',
  },
  {
    id: 'ci-cd-pipeline',
    partNumber: '05',
    name: 'CI/CD: conceitos e práticas de pipeline',
    url: 'https://www.alura.com.br/curso-online-ci-cd-conceitos-e-praticas-de-pipeline',
  },
  {
    id: 'entrega-continua-docker-github-actions',
    partNumber: '05',
    name: 'Entrega contínua com Docker e GitHub Actions (Python)',
    url: 'https://www.alura.com.br/curso-online-entrega-continua-docker-githubactions-python',
  },
  {
    id: 'formacao-aws-cloud-practitioner',
    partNumber: '06',
    name: 'Formação AWS Certified Cloud Practitioner',
    url: 'https://www.alura.com.br/formacao-aws-certified-cloud-practitioner',
  },
  {
    id: 'formacao-containers-aws',
    partNumber: '06',
    name: 'Formação Containers na AWS',
    url: 'https://www.alura.com.br/formacao-containers-aws',
  },
  {
    id: 'formacao-next-js',
    partNumber: '07',
    name: 'Formação Next.js',
    url: 'https://cursos.alura.com.br/formacao-next-js',
  },
  {
    id: 'formacao-criando-agentes-ia',
    partNumber: '08',
    name: 'Formação Criando Agentes de IA',
    url: 'https://www.alura.com.br/formacao-criando-agentes-ia',
  },
  {
    id: 'cursos-inteligencia-artificial',
    partNumber: '08',
    name: 'Cursos de Inteligência Artificial',
    url: 'https://www.alura.com.br/cursos-online-inteligencia-artificial',
  },
  {
    id: 'nodejs-monolito-microsservico',
    partNumber: '09',
    name: 'Node.js: migração de monolito para microsserviço',
    url: 'https://www.alura.com.br/curso-online-nodejs-migracao-monolito-para-microsservico',
  },
  {
    id: 'cursos-cloud',
    partNumber: '09',
    name: 'Cursos de Cloud',
    url: 'https://www.alura.com.br/cursos-online-cloud',
  },
  {
    id: 'alura-lingua-ingles-devs',
    partNumber: '11',
    name: 'Alura Língua — Inglês para Devs (plano Pro, upgrade 12x R$ 39)',
    url: 'https://www.alura.com.br/planos-cursos-online',
  },
];
