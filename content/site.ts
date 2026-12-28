import { siteSchema } from '@/lib/schema';

export const site = siteSchema.parse({
  titulo: 'Roadmap Dev 2027',
  subtitulo: 'Engenheiro de IA → Júnior',
  descricao:
    'Roadmap de estudos para Engenheiro de IA em duas fases: 16 partes, do Python ao portfólio, com tópicos por nível, recursos e um projeto prático em cada uma.',
  abas: [
    { id: 'roadmap', label: 'Roadmap', href: '/' },
    { id: 'cursos', label: 'Cursos', href: '/alura' },
    { id: 'etapas', label: 'Etapas', href: '/etapas' },
  ],
  cursos: {
    descricao:
      'Cursos da Alura e gratuitos em uma lista só, na ordem de estudo do roadmap, separados por fase e por parte, com progresso e certificações.',
    lead: 'Alura e gratuitos em uma lista só, na ordem de estudo.',
    topo: {
      totais: '{itens} cursos na fase 1 · {carga} de cursos da Alura',
      progresso: '{feitos} de {total} feitos',
      barra: 'Progresso dos cursos da fase 1',
      proximo: 'Próximo curso',
      item: '{ordem}. {curso}',
      tudoFeito: 'Fase 1 toda feita. Bom trabalho!',
    },
    filtro: {
      rotulo: 'Filtrar cursos por origem',
      todos: 'Todos',
      alura: 'Alura',
      gratuitos: 'Gratuitos',
    },
    fases: {
      2: '{carga} de cursos da Alura · escolha o que precisar',
      continua: '{carga} de cursos da Alura',
    },
    parte: '{feitos} de {total} feitos',
    rotuloOrdem: 'Item',
    rotuloStatus: 'Status de {curso}',
    gratuitos: {
      ensina: 'Ensina',
      ingles: 'em inglês',
    },
    trilha: {
      praticar: 'Lista de problemas no NeetCode',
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
  etapas: {
    descricao:
      'O plano em duas fases: oito etapas para entrar como júnior, com entregável e critério para avançar, seis módulos à escolha e duas trilhas contínuas.',
    ritmo: 'Sem datas: você avança quando o projeto da parte fica pronto.',
    etapa: 'Etapa {numero}',
    agora: 'Agora',
    avance: 'Avance quando',
    parte: 'No roadmap',
    cursos: 'Cursos',
    semCursos: 'Sem curso nesta etapa.',
    entregavel: 'Entregável',
    progresso: '{feitos} de {total} itens',
    barra: 'Progresso da etapa {etapa}',
  },
  rotulos: {
    navegacao: 'Seções do roadmap',
    temaEscuro: 'Tema escuro',
    emBreve: 'Esta página está em construção. Volte em breve.',
    projeto: 'PROJETO PRÁTICO',
    requisitos: 'Requisitos',
    stack: 'Stack',
    repositorio: 'Repositório',
    entregavel: 'Entregável',
    novaAba: 'abre em nova aba',
    carga: '{horas}h',
    statusCurso: { todo: 'A fazer', doing: 'Em andamento', done: 'Feito' },
    estudo: { titulo: 'Onde estudar' },
    cursos: {
      resumo: '{cursos} cursos · {carga} de cursos da Alura',
      resumoUm: '1 curso · {carga} de cursos da Alura',
      ver: 'Ver cursos',
    },
    fases: {
      1: 'Fase 1 · Entrar como júnior',
      2: 'Fase 2 · Crescer até pleno (escolha o que precisar)',
      continua: 'Contínuas',
    },
    partes: {
      Etapa: { de: 'da etapa {parte}', concluida: 'etapa concluída' },
      Módulo: { de: 'do módulo {parte}', concluida: 'módulo concluído' },
      Trilha: { de: 'da trilha {parte}', concluida: 'trilha concluída' },
    },
    trilha: {
      verTopicos: 'Ver tópicos',
      praticar: 'Lista de problemas',
    },
    painel: {
      verDetalhes: 'Ver detalhes',
      verDetalhesDe: 'Ver detalhes de {titulo}',
      fechar: 'Fechar',
    },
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
      barraTotal: 'Progresso da fase 1',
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
