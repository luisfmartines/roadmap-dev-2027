import type { ContinuousStage, StageContent } from '@/lib/schema';

// Os cursos de cada etapa não ficam aqui: lib/content.ts os deriva de
// content/alura.ts pelas partes da etapa.
export const stages: StageContent[] = [
  {
    number: 1,
    tone: 'navy',
    title: 'Fundamentos',
    partNumbers: ['00', '01', '02', '03'],
    deliverable: 'API de chamados com banco e testes',
    advanceWhen: 'a API roda com um comando e os testes passam',
    milestones: [],
  },
  {
    number: 2,
    tone: 'teal',
    title: 'IA no ar',
    partNumbers: ['04', '05', '06'],
    deliverable: 'Assistente de documentos publicado na AWS',
    advanceWhen: 'o endereço abre e o README mostra a taxa de acerto',
    milestones: ['Começar as candidaturas'],
  },
  {
    number: 3,
    tone: 'violet',
    title: 'Produto e agentes',
    partNumbers: ['07', '08'],
    deliverable: 'Agente de triagem com painel',
    advanceWhen: 'alguém usa o painel sem ajuda',
    milestones: [],
  },
  {
    number: 4,
    tone: 'amber',
    title: 'Prova de qualidade',
    partNumbers: ['09'],
    deliverable: 'Evals, custo e segurança medidos nas duas vitrines',
    advanceWhen: 'os números estão nos dois READMEs',
    milestones: [],
  },
];

/** Partes que correm em paralelo às etapas, do começo ao fim. */
export const continuousStage: ContinuousStage = {
  title: 'Contínua',
  partNumbers: ['10', '11'],
  summary:
    'Algoritmos da parte 02 à 09, inglês desde a 00 e candidaturas depois da 06.',
};
