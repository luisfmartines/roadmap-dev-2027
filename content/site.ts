import { siteSchema } from '@/lib/schema';

export const site = siteSchema.parse({
  titulo: 'Roadmap Dev 2027',
  subtitulo: 'Fullstack TypeScript → Jr forte / Pleno',
  abas: [
    { id: 'roadmap', label: 'Roadmap', href: '/' },
    { id: 'alura', label: 'Estude na Alura', href: '/alura' },
    { id: 'trimestres', label: 'Trimestres 2027', href: '/trimestres' },
  ],
  rotulos: {
    navegacao: 'Seções do roadmap',
    emBreve: 'Esta página está em construção. Volte em breve.',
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
