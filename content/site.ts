import { siteSchema } from '@/lib/schema';

export const site = siteSchema.parse({
  titulo: 'Roadmap Dev 2027',
  subtitulo: 'Engenheiro de IA → Júnior',
  descricao:
    'Roadmap de estudos para Engenheiro de IA em duas fases: 16 partes, do Python ao portfólio, com tópicos por nível, recursos e um projeto prático em cada uma.',
  abas: [
    { id: 'roadmap', label: 'Roadmap', href: '/' },
    { id: 'alura', label: 'Estude na Alura', href: '/alura' },
    { id: 'etapas', label: 'Etapas', href: '/etapas' },
  ],
  alura: {
    descricao:
      'Cursos da Alura na ordem de estudo do roadmap, separados por parte, com carga horária, progresso, materiais gratuitos e certificações.',
    lead: 'Tudo isto está no seu plano Alura, exceto onde indicado.',
    topo: {
      totais: '{itens} cursos principais · {carga}',
      progresso: '{feitos} de {total} feitos',
      barra: 'Progresso geral na Alura',
      proximo: 'Próximo curso',
      item: '{ordem}. {curso}',
      tudoFeito: 'Tudo feito. Bom trabalho!',
    },
    carreiras: {
      titulo: 'Carreiras de origem',
      principal: 'Carreira principal',
      progresso: '{feitos} de {total} principais',
      barra: 'Progresso em {carreira}',
    },
    secoes: {
      resumo: '{feitos} de {total} feitos · {carga}',
      apoio: 'Só se travar no tópico',
    },
    cursos: {
      rotuloOrdem: 'Item',
      rotuloStatus: 'Status de {curso}',
      selo: '{carreira} · {nivel}',
      avulso: 'Avulso',
      rotuloSelo: 'Origem:',
      siglas: {
        'Back-End Node.js': 'Node',
        'Front-End React': 'React',
        'Engenharia DevOps': 'DevOps',
        'Back-End Python': 'Python',
        'Engenharia de Agentes de IA': 'Agentes IA',
        'Eng. de Software com IA': 'Eng. IA',
      },
      opcoes: { todo: 'A fazer', doing: 'Em andamento', done: 'Feito' },
    },
    trilha: {
      praticar: 'Lista de problemas no NeetCode',
    },
    gratuitos: {
      titulo: 'Grátis, fora da Alura',
      detalhe: '{origem} · {idioma}',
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
      'O plano em quatro etapas: partes do roadmap, cursos, entregável e o critério para avançar em cada uma, com o progresso atualizado.',
    ritmo: 'Sem datas: você avança quando o projeto da parte fica pronto.',
    etapa: 'Etapa {numero}',
    agora: 'Agora',
    avance: 'Avance quando',
    partes: 'Partes',
    cursos: 'Cursos Alura',
    semCursos: 'Sem curso da Alura nesta etapa.',
    entregavel: 'Entregável',
    marcos: 'Marcos',
    progresso: '{feitos} de {total} itens das partes',
    barra: 'Progresso das partes da etapa {etapa}',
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
    carga: {
      horas: '{horas}h',
      semCarga: 'carga não informada',
    },
    idiomas: { pt: 'português', en: 'inglês' },
    estudo: {
      titulo: 'Onde estudar',
      alura: 'Alura',
      gratis: '{origem} · grátis',
      apoio: 'só se travar no tópico',
    },
    alura: {
      resumo: '{cursos} cursos da Alura · {carga}',
      resumoUm: '1 curso da Alura · {carga}',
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
