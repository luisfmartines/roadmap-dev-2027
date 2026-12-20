import type { Quarter } from '@/lib/schema';
import { aluraCourses } from './alura';

const plan: Omit<Quarter, 'courses'>[] = [
  {
    id: 'Q1',
    tone: 'navy',
    months: 'jan–mar',
    focus:
      'Tópicos jr de TS, React, NestJS, bancos e testes; algoritmos 3x/semana; inglês diário',
    partNumbers: ['00', '01', '02', '03', '04', '12', '13'],
    deliverable: 'API de candidaturas + encurtador testado',
    milestones: [
      'CV e LinkedIn em PT e EN',
      'Candidaturas Jr a partir de março',
    ],
  },
  {
    id: 'Q2',
    tone: 'teal',
    months: 'abr–jun',
    focus: 'Docker, CI/CD, Kubernetes básico, AWS e Terraform',
    partNumbers: ['05', '06'],
    deliverable:
      'Pipeline com deploy em Kubernetes + processador de imagens na AWS',
    milestones: ['Prova AWS Cloud Practitioner'],
  },
  {
    id: 'Q3',
    tone: 'violet',
    months: 'jul–set',
    focus: 'Next.js, Python e RAG',
    partNumbers: ['07', '08', '09'],
    deliverable: 'Blog Next.js + API de cotações + assistente de documentação',
    milestones: ['1 a 2 posts técnicos', 'AI Practitioner (opcional)'],
  },
  {
    id: 'Q4',
    tone: 'amber',
    months: 'out–dez',
    focus:
      'Agentes de IA, arquitetura distribuída e tópicos pleno das partes anteriores',
    partNumbers: ['10', '11'],
    deliverable: 'Agente de triagem + sistema de pedidos',
    milestones: [
      'EF SET de novo',
      'Primeiras candidaturas a vagas pleno e contratos LATAM',
    ],
  },
];

export const quarters: Quarter[] = plan.map((quarter) => ({
  ...quarter,
  courses: aluraCourses
    .filter((course) => quarter.partNumbers.includes(course.partNumber))
    .map((course) => course.name),
}));
