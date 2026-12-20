import { siteSchema } from '@/lib/schema';

export const site = siteSchema.parse({
  titulo: 'Roadmap Dev 2027',
  subtitulo: 'Fullstack TypeScript → Jr forte / Pleno',
  abas: [
    { id: 'roadmap', label: 'Roadmap', href: '/' },
    { id: 'alura', label: 'Estude na Alura', href: '/alura' },
    { id: 'trimestres', label: 'Trimestres 2027', href: '/trimestres' },
  ],
  alura: {
    lead: 'Tudo isto está no seu plano Alura, exceto onde indicado.',
    cursos: {
      curso: 'Curso',
      carga: 'Carga',
      status: 'Status',
      semCarga: '—',
      semCursos:
        'Sem curso da Alura para esta parte. Use os recursos do roadmap.',
      rotuloStatus: 'Status de {curso}',
      opcoes: { todo: 'A fazer', doing: 'Em andamento', done: 'Feito' },
    },
    complementos: {
      titulo: 'Complementos gratuitos',
      urls: [
        'https://skillbuilder.aws',
        'https://fullstackopen.com/',
        'https://roadmap.sh',
        'https://neetcode.io',
        'https://cs50.harvard.edu',
        'https://www.deeplearning.ai/short-courses/',
        'https://www.efset.org',
      ],
    },
    certificacoes: {
      titulo: 'Certificações',
      nome: 'Certificação',
      preco: 'Preço',
      prioridade: 'Prioridade',
      quando: 'Quando',
    },
    rodape: 'Preços de dez/2026; dólar ~R$ 5,55 + IOF. Confira antes de pagar.',
  },
  trimestres: {
    ano: 2027,
    faixa: '~15h/semana · 70% construindo, 30% curso',
    agora: 'Agora',
    foco: 'Foco',
    partes: 'Partes',
    cursos: 'Cursos Alura',
    semCursos: 'Sem curso da Alura neste trimestre.',
    entregavel: 'Entregável',
    marcos: 'Marcos',
    progresso: '{feitos} de {total} itens das partes',
    barra: 'Progresso das partes de {trimestre}',
  },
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
