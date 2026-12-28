import type { StagePlan } from '@/lib/schema';

// Só os textos da aba Etapas. As etapas, os módulos e as trilhas saem de
// content/parts.ts, pela fase de cada parte (lib/stages.ts).
export const stagePlan: StagePlan = {
  phase1: {
    title: 'Fase 1 · Entrar como júnior',
    milestones: [{ after: '05', text: 'Comece a se candidatar toda semana' }],
  },
  phase2: {
    title: 'Fase 2 · Crescer até pleno',
    summary: 'Escolha pelo que o seu emprego ou a próxima vaga pedir.',
  },
  continuous: {
    title: 'Contínuas',
    summary: 'Algoritmos da etapa 02 em diante e candidaturas a partir da 05.',
  },
  rule: {
    title: 'Regra para avançar',
    items: [
      'Refazer sem copiar',
      'Explicar a escolha e a alternativa',
      'Quebrar e consertar',
      'Mostrar um número antes e depois',
    ],
  },
};
