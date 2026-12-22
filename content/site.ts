import { siteSchema } from '@/lib/schema';

export const site = siteSchema.parse({
  titulo: 'Roadmap Dev 2027',
  subtitulo: 'Fullstack TypeScript → Jr forte / Pleno',
  descricao:
    'Roadmap de estudos fullstack com TypeScript: 14 partes, da base de engenharia ao portfólio, com tópicos por nível, recursos e um projeto prático em cada uma.',
  abas: [
    { id: 'roadmap', label: 'Roadmap', href: '/' },
    { id: 'alura', label: 'Estude na Alura', href: '/alura' },
    { id: 'trimestres', label: 'Trimestres 2027', href: '/trimestres' },
  ],
  alura: {
    descricao:
      'Cursos da Alura na ordem de estudo do roadmap, separados por parte e nível, com carga horária, progresso, certificações e complementos gratuitos.',
    lead: 'Tudo isto está no seu plano Alura, exceto onde indicado.',
    topo: {
      totais: '{itens} itens · {horas}h',
      progresso: '{feitos} de {total} feitos',
      barra: 'Progresso geral na Alura',
      proximo: 'Próximo curso',
      item: '{ordem}. {curso}',
      tudoFeito: 'Tudo feito. Bom trabalho!',
    },
    carreiras: {
      titulo: 'Carreiras de origem',
      principal: 'Carreira principal',
      progresso: '{feitos} de {total} cursos',
      barra: 'Progresso em {carreira}',
    },
    secoes: {
      resumo: '{feitos} de {total} feitos · {horas}h',
      grupos: {
        jr: 'Jr',
        pleno: 'Pleno',
        senior: 'Sênior',
        avulsos: 'Avulsos',
      },
    },
    cursos: {
      horas: '{horas}h',
      semCarga: '—',
      rotuloOrdem: 'Item',
      rotuloStatus: 'Status de {curso}',
      selo: '{carreira} · {nivel}',
      avulso: 'Avulso',
      rotuloSelo: 'Origem:',
      siglas: {
        'Back-End Node.js': 'Node',
        'Front-End React': 'React',
        'Engenharia DevOps': 'DevOps',
        'Back-End Java': 'Java',
        'Back-End Python': 'Python',
        'Engenharia de Agentes de IA': 'Agentes IA',
        'Eng. de Software com IA': 'Eng. IA',
        'Arquitetura de Soluções com IA': 'Arq. IA',
        'Tech Lead na Era da IA': 'Tech Lead',
      },
      opcoes: { todo: 'A fazer', doing: 'Em andamento', done: 'Feito' },
    },
    trilha: {
      praticar: 'Lista de problemas no NeetCode',
    },
    naoCobre: {
      titulo: 'O que a Alura não cobre',
      itens: [
        {
          nome: 'Prática de algoritmos para entrevistas',
          links: [{ label: 'NeetCode', url: 'https://neetcode.io/practice' }],
        },
        {
          nome: 'System design clássico',
          links: [
            {
              label: 'System Design Primer',
              url: 'https://github.com/donnemartin/system-design-primer',
            },
            {
              label: 'Designing Data-Intensive Applications (livro)',
              url: 'https://dataintensive.net/',
            },
          ],
        },
        {
          nome: 'Kafka com Node.js',
          links: [{ label: 'KafkaJS', url: 'https://kafka.js.org/' }],
        },
        {
          nome: 'Busca vetorial no PostgreSQL',
          links: [
            { label: 'pgvector', url: 'https://github.com/pgvector/pgvector' },
          ],
        },
        {
          nome: 'Testcontainers com Node.js',
          links: [
            {
              label: 'Testcontainers for Node.js',
              url: 'https://node.testcontainers.org/',
            },
          ],
        },
      ],
      parcial: {
        titulo: 'Cobre só em parte',
        itens: [
          {
            nome: 'Testes de carga com k6',
            detalhe: 'só dentro do curso de Prometheus e Grafana',
            links: [
              {
                label: 'k6: documentação oficial',
                url: 'https://grafana.com/docs/k6/latest/',
              },
            ],
          },
        ],
      },
      nota: 'Inglês e desafios de system design só existem no plano Pro.',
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
    descricao:
      'O plano de 2027 em quatro trimestres: foco, partes do roadmap, cursos, entregável e marcos de cada um, com o progresso atualizado.',
    ano: 2027,
    ritmo:
      'Ritmo ideal. No ritmo real, cada trimestre pode levar de 4 a 6 meses.',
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
    temaEscuro: 'Tema escuro',
    emBreve: 'Esta página está em construção. Volte em breve.',
    projeto: 'PROJETO PRÁTICO',
    requisitos: 'Requisitos',
    stack: 'Stack',
    entregavel: 'Entregável',
    novaAba: 'abre em nova aba',
    alura: {
      resumo: '{cursos} cursos da Alura · {horas}h',
      ver: 'Ver cursos',
      verParte: 'da parte {parte}',
    },
    trilha: {
      verTopicos: 'Ver tópicos',
      verTopicosParte: 'da parte {parte}',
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
