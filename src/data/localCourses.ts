import type { Course, CourseSectionConfig } from '../types';
import { ASSETS } from '../config';

/**
 * Vídeos verificados do canal YouTube "Arrodes JP" (@Arrodes-JP)
 */
const ARRODES_VIDEOS = {
  deusDoEngano: 'https://www.youtube.com/embed/bU7uFuEObQ0',
  aAnarquia: 'https://www.youtube.com/embed/DTQdn-uXRN4',
  primeiroPesadelo: 'https://www.youtube.com/embed/ts6IvcRK9Ow',
  insanidade: 'https://www.youtube.com/embed/G5NgJHptarM',
  luaCarmesim: 'https://www.youtube.com/embed/pGN2Tm6r0Vo',
  calamidade: 'https://www.youtube.com/embed/uBsIauaBQqw',
  prisioneira: 'https://www.youtube.com/embed/_SSnpcQexbQ',
  flegreaHornacis: 'https://www.youtube.com/embed/S02YkyF9u1o',
  anjoNegro: 'https://www.youtube.com/embed/4GBiUnJHPuw',
  desejosEgoistas: 'https://www.youtube.com/embed/BCHeHFqMX6Q',
  perseguidorSol: 'https://www.youtube.com/embed/6LnIN-QpW8o',
  perseguidorCiel: 'https://www.youtube.com/embed/u1RJzUJQlsQ',
  corrupcao: 'https://www.youtube.com/embed/9Zx51D3M_us',
  deusDependente: 'https://www.youtube.com/embed/Tv52qZ51QwU',
} as const;

export const COURSE_SECTIONS: CourseSectionConfig[] = [
  {
    id: 'tecnologia-ia-negocios',
    category: 'tecnologia',
    title: 'Tecnologia, IA e Negócios',
    subtitle: 'Estratégia digital, engenharia de prompt e organização do conhecimento.',
  },
  {
    id: 'desenvolvimento-pessoal-psicologia',
    category: 'desenvolvimento',
    title: 'Desenvolvimento Pessoal e Psicologia',
    subtitle: 'Comportamento humano, autoconhecimento e relações interpessoais.',
  },
  {
    id: 'filosofia-politica-historia',
    category: 'filosofia',
    title: 'Filosofia, Política, História e Sociedade',
    subtitle: 'Pensamento crítico, geopolítica, ética e processos históricos.',
  },
  {
    id: 'cultura-artes-entretenimento',
    category: 'cultura',
    title: 'Cultura, Artes e Entretenimento',
    subtitle: 'Análises de obras, literatura fantástica, animes, música e artes.',
  },
];

export const LOCAL_COURSES: Course[] = [
  // 2. Tecnologia, IA e Negócios
  {
    id: 'empreendedorismo-negocios-carreira',
    title: 'Empreendedorismo, Negócios e Carreira',
    category: 'tecnologia',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Empreendedorismo, Negócios e Carreira',
    duration: '18 horas',
    rating: 4.9,
    totalReviews: 142,
    description:
      'Construção de visão estratégica, tomada de decisão sob incerteza, posicionamento de carreira e estruturação de negócios sustentáveis.',
    modules: [
      {
        id: 'emp-mod-1',
        title: 'Módulo 1: Estratégia, Risco e Visão de Longo Prazo',
        lessons: [
          {
            id: 'emp-1',
            title: '1.1 Mentalidade Estratégica e Leitura de Cenários',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.deusDoEngano,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'emp-2',
            title: '1.2 Estrutura, Ordem e Liderança em Ambientes Complexos',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.aAnarquia,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
      {
        id: 'emp-mod-2',
        title: 'Módulo 2: Carreira, Resiliência e Execução',
        lessons: [
          {
            id: 'emp-3',
            title: '2.1 Superando Primeiros Desafios e Bloqueios Iniciais',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.primeiroPesadelo,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'engenharia-de-prompt-e-llms',
    title: 'Engenharia de Prompt e LLMs',
    category: 'tecnologia',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Engenharia de Prompt e LLMs',
    duration: '22 horas',
    rating: 4.9,
    totalReviews: 215,
    description:
      'Fundamentos práticos de modelos de linguagem, estruturação de prompts avançados, criação assistida por IA e fluxos de trabalho criativos.',
    modules: [
      {
        id: 'llm-mod-1',
        title: 'Módulo 1: Domínio de Prompts e Direção Criativa',
        lessons: [
          {
            id: 'llm-1',
            title: '1.1 Orquestração de Contexto e Narrativa com IA',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.flegreaHornacis,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'llm-2',
            title: '1.2 Controle de Qualidade, Iteração e Alucinações',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.deusDoEngano,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
      {
        id: 'llm-mod-2',
        title: 'Módulo 2: Produção Multimídia com LLMs',
        lessons: [
          {
            id: 'llm-3',
            title: '2.1 Da Ideia ao Resultado Final — Estudo de Caso Arrodes JP',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.perseguidorSol,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'segundo-cerebro-arquitetura-cognitiva',
    title: 'Segundo Cérebro e Arquitetura Cognitiva',
    category: 'tecnologia',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Segundo Cérebro e Arquitetura Cognitiva',
    duration: '16 horas',
    rating: 4.8,
    totalReviews: 118,
    description:
      'Sistemas de notas conectadas, gestão de conhecimento pessoal, síntese de leitura e organização mental de alto desempenho.',
    modules: [
      {
        id: 'sc-mod-1',
        title: 'Módulo 1: Mapas Mentais e Conexão de Ideias',
        lessons: [
          {
            id: 'sc-1',
            title: '1.1 Captura, Organização e Destilação de Referências',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.anjoNegro,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'sc-2',
            title: '1.2 Memória de Longo Prazo e Revisão Criativa',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.perseguidorCiel,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },

  // 3. Desenvolvimento Pessoal e Psicologia
  {
    id: 'psicologia-personalidade-comportamento',
    title: 'Psicologia, Personalidade e Comportamento',
    category: 'desenvolvimento',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Psicologia, Personalidade e Comportamento',
    duration: '24 horas',
    rating: 4.9,
    totalReviews: 184,
    description:
      'Análise de traços de personalidade, vieses cognitivos, motivações inconscientes, impulsos humanos e regulação emocional.',
    modules: [
      {
        id: 'psi-mod-1',
        title: 'Módulo 1: Arquétipos, Sombra e Personalidade',
        lessons: [
          {
            id: 'psi-1',
            title: '1.1 Desejos, Impulsos e Padrões Comportamentais',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.desejosEgoistas,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'psi-2',
            title: '1.2 Limites da Mente e Equilíbrio Emocional',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.insanidade,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
      {
        id: 'psi-mod-2',
        title: 'Módulo 2: Autocontrole e Consciência',
        lessons: [
          {
            id: 'psi-3',
            title: '2.1 Temperança e Clareza nas Decisões',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.prisioneira,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'reflexoes-desenvolvimento-pessoal',
    title: 'Reflexões e Desenvolvimento Pessoal',
    category: 'desenvolvimento',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Reflexões e Desenvolvimento Pessoal',
    duration: '14 horas',
    rating: 4.8,
    totalReviews: 156,
    description:
      'Construção de disciplina, propósito pessoal, hábitos consistentes e reflexão honesta sobre a própria jornada.',
    modules: [
      {
        id: 'ref-mod-1',
        title: 'Módulo 1: Jornada de Autotransformação',
        lessons: [
          {
            id: 'ref-1',
            title: '1.1 Em Busca de Luz, Propósito e Direção',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.perseguidorSol,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'ref-2',
            title: '1.2 Enfrentando Conflitos Internos e Mudanças',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.primeiroPesadelo,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'relacionamentos-e-seducao',
    title: 'Relacionamentos e Sedução',
    category: 'desenvolvimento',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Relacionamentos e Sedução',
    duration: '15 horas',
    rating: 4.8,
    totalReviews: 129,
    description:
      'Comunicação assertiva, inteligência social, leitura emocional, magnetismo pessoal e construção de vínculos saudáveis.',
    modules: [
      {
        id: 'rel-mod-1',
        title: 'Módulo 1: Dinâmica Social e Atração',
        lessons: [
          {
            id: 'rel-1',
            title: '1.1 Presença, Mistério e Escuta Ativa',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.luaCarmesim,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'rel-2',
            title: '1.2 Desejo, Carisma e Limites Pessoais',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.calamidade,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },

  // 4. Filosofia, Política, História e Sociedade
  {
    id: 'ciencias-politicas-geopolitica',
    title: 'Ciências Políticas e Geopolítica',
    category: 'filosofia',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Ciências Políticas e Geopolítica',
    duration: '26 horas',
    rating: 4.9,
    totalReviews: 163,
    description:
      'Estruturas de poder, soberania, alianças estratégicas, ordem internacional e análise crítica dos jogos políticos.',
    modules: [
      {
        id: 'pol-mod-1',
        title: 'Módulo 1: Poder, Ordem e Conflito',
        lessons: [
          {
            id: 'pol-1',
            title: '1.1 Anarquia, Caos e Formação de Instituições',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.aAnarquia,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'pol-2',
            title: '1.2 Impérios, Legitimidade e Decadência',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.insanidade,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'filosofia-etica-espiritualidade',
    title: 'Filosofia, Ética e Espiritualidade',
    category: 'filosofia',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Filosofia, Ética e Espiritualidade',
    duration: '30 horas',
    rating: 4.9,
    totalReviews: 204,
    description:
      'Tradições filosóficas clássicas e contemporâneas, dilemas éticos, metafísica, simbolismo e busca de sentido.',
    modules: [
      {
        id: 'fil-mod-1',
        title: 'Módulo 1: Consciência, Dever e Mistério',
        lessons: [
          {
            id: 'fil-1',
            title: '1.1 Ilusão, Verdade e Percepção da Realidade',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.deusDoEngano,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'fil-2',
            title: '1.2 Corrupção Moral e Integridade Ética',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.corrupcao,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'historia-e-sociologia',
    title: 'História e Sociologia',
    category: 'filosofia',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso História e Sociologia',
    duration: '20 horas',
    rating: 4.8,
    totalReviews: 112,
    description:
      'Transformações sociais, eras históricas, mitologias culturais e como as narrativas moldam civilizações.',
    modules: [
      {
        id: 'his-mod-1',
        title: 'Módulo 1: Civilizações, Mitos e Sociedade',
        lessons: [
          {
            id: 'his-1',
            title: '1.1 Eras de Transição e Memória Coletiva',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.flegreaHornacis,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'his-2',
            title: '1.2 Estruturas Sociais, Fé e Pertencimento',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.anjoNegro,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },

  // 5. Cultura, Artes e Entretenimento
  {
    id: 'animes-e-mangas',
    title: 'Animes e Mangás',
    category: 'cultura',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Animes e Mangás',
    duration: '12 horas',
    rating: 4.9,
    totalReviews: 198,
    description:
      'Direção visual, construção de mundos, arcos dramáticos e referências filosóficas presentes em animes e mangás.',
    modules: [
      {
        id: 'ani-mod-1',
        title: 'Módulo 1: Narrativas e Estética Oriental',
        lessons: [
          {
            id: 'ani-1',
            title: '1.1 Primeiro Pesadelo — Perdido da Luz (Sunless)',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.primeiroPesadelo,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'ani-2',
            title: '1.2 Prisioneira — Sharron, A Temperança',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.prisioneira,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'literatura-e-ficcao',
    title: 'Literatura e Ficção',
    category: 'cultura',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Literatura e Ficção',
    duration: '19 horas',
    rating: 5.0,
    totalReviews: 237,
    description:
      'Construção de lore, personagens memoráveis, worldbuilding em fantasia sombria e análise de web novels como Lord of the Mysteries.',
    modules: [
      {
        id: 'lit-mod-1',
        title: 'Módulo 1: Universo de Lord of the Mysteries',
        lessons: [
          {
            id: 'lit-1',
            title: '1.1 Deus do Engano — Klein Moretti (O Tolo)',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.deusDoEngano,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'lit-2',
            title: '1.2 Perseguidor da Luz — Ciel Dubois (COI)',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.perseguidorCiel,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'lit-3',
            title: '1.3 Calamidade — Demônia Primordial (Cheek)',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.calamidade,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
  {
    id: 'musica-series-e-artes',
    title: 'Música, Séries e Artes',
    category: 'cultura',
    imageUrl: ASSETS.defaultCourseCover,
    altText: 'Capa do curso Música, Séries e Artes',
    duration: '15 horas',
    rating: 4.9,
    totalReviews: 175,
    description:
      'Trilhas sonoras cinematográficas, ritmo narrativo, humor musical, estética visual e storytelling em séries e artes digitais.',
    modules: [
      {
        id: 'mus-mod-1',
        title: 'Módulo 1: Trilhas Temáticas — Canal Arrodes JP',
        lessons: [
          {
            id: 'mus-1',
            title: '1.1 Lua Carmesim — Ancestral Sanguínea (Lilith)',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.luaCarmesim,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'mus-2',
            title: '1.2 Deus Dependente — Sátira Musical',
            duration: '03 min',
            videoUrl: ARRODES_VIDEOS.deusDependente,
            channelName: 'Arrodes JP',
            completed: false,
          },
          {
            id: 'mus-3',
            title: '1.3 Corrupção — Atmosfera e Tensão Sonora',
            duration: '04 min',
            videoUrl: ARRODES_VIDEOS.corrupcao,
            channelName: 'Arrodes JP',
            completed: false,
          },
        ],
      },
    ],
    reviews: [],
    comments: [],
  },
];
