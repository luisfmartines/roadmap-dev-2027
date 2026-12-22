import type { QuarterContent } from '@/lib/schema';

// Os cursos de cada trimestre não ficam aqui: lib/content.ts os deriva de
// content/alura.ts pelas partes do trimestre.
export const quarters: QuarterContent[] = [
  {
    id: 'Q1',
    tone: 'navy',
    months: 'jan–mar',
    focus:
      'Base, React com Next.js, Node, bancos e testes; algoritmos de 2 a 3 vezes por semana; inglês diário',
    partNumbers: ['00', '01', '02', '03', '04', '12', '13'],
    deliverable: 'API de candidaturas + encurtador testado',
    milestones: [
      'CV e LinkedIn em PT e EN depois da parte 04',
      'Candidaturas júnior a partir de março',
    ],
  },
  {
    id: 'Q2',
    tone: 'teal',
    months: 'abr–jun',
    focus: 'Docker, CI/CD, Kubernetes, AWS e arquitetura distribuída',
    partNumbers: ['05', '06', '07'],
    deliverable: 'Processador de imagens na AWS + sistema de pedidos',
    milestones: ['Prova AWS Cloud Practitioner'],
  },
  {
    id: 'Q3',
    tone: 'violet',
    months: 'jul–set',
    focus: 'Java com Spring Boot, Python e RAG',
    partNumbers: ['08', '09', '10'],
    deliverable: 'API de pagamentos + assistente de documentação',
    milestones: ['1 a 2 posts técnicos', 'AI Practitioner (opcional)'],
  },
  {
    id: 'Q4',
    tone: 'amber',
    months: 'out–dez',
    focus: 'Agentes de IA, system design e tópicos sênior',
    partNumbers: ['11', '12', '13'],
    deliverable: 'Agente de triagem + repositório de entrevistas',
    milestones: [
      'EF SET de novo',
      'Candidaturas a vagas pleno, inclusive internacionais',
    ],
  },
];
