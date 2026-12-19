import type { Quarter } from '@/lib/schema';
import { alura } from './alura';

const plan: Omit<Quarter, 'courses'>[] = [
  {
    id: 'Q1',
    months: 'jan–mar',
    focus:
      'TS estrito, NestJS, PostgreSQL, testes; algoritmos 3x/semana; inglês diário',
    partNumbers: ['00', '01', '02', '03', '04', '10'],
    deliverable: 'API de candidaturas + encurtador testado',
    milestones: [
      'CV e LinkedIn em PT e EN',
      'Candidaturas Jr a partir de março',
    ],
  },
  {
    id: 'Q2',
    months: 'abr–jun',
    focus: 'Docker, GitHub Actions, AWS',
    partNumbers: ['05', '06', '10'],
    deliverable: 'Pipeline com Docker + processador de imagens na AWS',
    milestones: ['Prova AWS Cloud Practitioner'],
  },
  {
    id: 'Q3',
    months: 'jul–set',
    focus: 'Next.js e IA aplicada',
    partNumbers: ['07', '08', '10'],
    deliverable: 'Blog Next.js + assistente de documentação',
    milestones: ['1 a 2 posts técnicos', 'AI Practitioner (opcional)'],
  },
  {
    id: 'Q4',
    months: 'out–dez',
    focus: 'Mensageria, system design, frontend criativo',
    partNumbers: ['09', '10', '11'],
    deliverable: 'Sistema de pedidos + portfólio 3D',
    milestones: ['EF SET de novo', 'Primeiras candidaturas a contratos LATAM'],
  },
];

export const quarters: Quarter[] = plan.map((quarter) => ({
  ...quarter,
  courses: alura
    .filter((course) => quarter.partNumbers.includes(course.partNumber))
    .map((course) => course.name),
}));
