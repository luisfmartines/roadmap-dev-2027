import { siteSchema } from '@/lib/schema';

export const site = siteSchema.parse({
  titulo: 'Roadmap Dev 2027',
  subtitulo: 'Fullstack TypeScript → Jr forte / Pleno',
  abas: [
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'cronograma', label: 'Cronograma' },
    { id: 'certificacoes', label: 'Certificações' },
  ],
  abaAtiva: 'roadmap',
  rotulos: {
    navegacao: 'Seções do roadmap',
    projeto: 'PROJETO PRÁTICO',
    requisitos: 'Requisitos',
    stack: 'Stack',
    entregavel: 'Entregável',
    novaAba: 'abre em nova aba',
    niveis: {
      jr: { sigla: 'JR', ariaLabel: 'Nível: Júnior' },
      pleno: { sigla: 'PLENO', ariaLabel: 'Nível: Pleno' },
      senior: { sigla: 'SÊNIOR', ariaLabel: 'Nível: Sênior' },
    },
  },
});
