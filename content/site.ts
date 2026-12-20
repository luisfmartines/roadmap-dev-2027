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
    progresso: {
      marcarFeito: 'Marcar {titulo} como feito',
      resumo:
        '{feitos} de {total} tópicos · {projetosFeitos} de {projetos} projetos',
      porNivel: '{nivel} {feitos}/{total}',
      barraTotal: 'Progresso total do roadmap',
      parteConcluida: 'parte concluída',
      filtro: {
        rotulo: 'Filtrar tópicos por nível',
        todos: 'Todos',
        jr: 'Jr',
        pleno: 'Pleno',
        senior: 'Sênior',
      },
      zerar: {
        botao: 'Zerar progresso',
        titulo: 'Zerar todo o progresso?',
        texto:
          'Tópicos, projetos e cursos marcados voltam a ficar pendentes. Não dá para desfazer.',
        confirmar: 'Zerar',
        cancelar: 'Cancelar',
        aviso: 'Progresso zerado.',
      },
    },
  },
});
