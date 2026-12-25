import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const astropoliticaCourse: Course = {
  id: 'astropolitics-space-futurism',
  title: 'Astropolítica e Espaço',
  category: 'astropolitica',
  language: 'EN',
  imageUrl: ASSETS.covers.astropolitica,
  heroImageUrl: ASSETS.heroSlides.astropolitica,
  altText: 'Capa do curso Astropolítica e Espaço',
  duration: '17h 50m',
  rating: 5.0,
  totalReviews: 179,
  description:
    'Este curso em inglês reúne aulas sobre astropolítica, defesa orbital e futurismo espacial. O percurso inclui pontos de estrangulamento orbitais, colônias de O’Neill e luas de Júpiter, seguidos por pronunciamentos da U.S. Space Force, da ONU, da ESA e da The Planetary Society.',
  resources: [],
  modules: [
    {
      id: 'astro-mod-1',
      title: 'Módulo 1: Astropolítica Clássica e Estratégia Orbital',
      coverVariant: 'royal-gold',
      lessons: [
        {
          id: 'astro-1',
          title: '1.1 Space Strategy & Astropolitics — Dr. Everett Dolman',
          duration: '1h 04m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('9iNd9FDj-DM'),
          channelName: 'Strategy&Future · Everett Dolman',
          description:
            'Everett Dolman expõe a tese central da astropolítica ao analisar órbitas de transferência e pontos de Lagrange. A palestra estabelece os conceitos que guiam o controle do espaço Terra-Lua.',
          completed: false,
        },
        {
          id: 'astro-2',
          title: '1.2 What Space War Really Looks Like — Dr. Bleddyn Bowen',
          duration: '49 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('BmZvnSBLPwU'),
          channelName: 'National Space Centre',
          description:
            'Bleddyn Bowen avalia mecânica orbital, dissuasão e operações antissatélite com realismo técnico. O vídeo afasta exageros comuns ao tratar de conflitos fora da atmosfera.',
          completed: false,
        },
        {
          id: 'astro-3',
          title: '1.3 US Space Weapons & New Era of Orbital Warfare',
          duration: '22 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('I9cUuRV7MAw'),
          channelName: 'Times Radio',
          description:
            'A reportagem examina mudanças recentes na doutrina militar espacial. O conteúdo contextualiza o aumento da competição estratégica entre grandes potências em órbita.',
          completed: false,
        },
        {
          id: 'astro-4',
          title: '1.4 Strategic Shifts in Military Space Power',
          duration: '44 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('21LsyAD28No'),
          channelName: 'SpaceWatch.Global TV',
          description:
            'O painel analisa o uso dual de constelações comerciais e a coordenação entre comandos espaciais aliados. A discussão mostra como o setor privado altera o cálculo militar.',
          completed: false,
        },
      ],
    },
    {
      id: 'astro-mod-2',
      title: 'Módulo 2: Marte, Mineração Espacial e Habitats de O’Neill',
      coverVariant: 'bordeaux-gold',
      lessons: [
        {
          id: 'astro-5',
          title: '2.1 Mars Direct: Humans to the Red Planet — Dr. Robert Zubrin',
          duration: '1h 08m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('EKQSijn9FBs'),
          channelName: "NASA's Ames Research Center",
          description:
            'Robert Zubrin apresenta a arquitetura Mars Direct, apoiada na produção local de propelente. O modelo propõe reduzir o custo e a massa de missões humanas ao planeta vermelho.',
          completed: false,
        },
        {
          id: 'astro-2-3',
          title: '2.2 Colonizing Mars — Engineering & Long-Term Economics',
          duration: '34 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('B1J2RMorJXM'),
          channelName: 'Science & Futurism with Isaac Arthur',
          description:
            'A aula examina infraestrutura, proteção contra radiação e viabilidade econômica de assentamentos marcianos. O foco recai sobre condições necessárias para autonomia de longo prazo.',
          completed: false,
        },
        {
          id: 'astro-2-4',
          title: '2.3 O’Neill Cylinders — Giant Rotating Space Habitats',
          duration: '32 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('gTDlSORhI-k'),
          channelName: 'Science & Futurism with Isaac Arthur',
          description:
            'O vídeo descreve o projeto físico e a organização social de colônias rotativas nos pontos de Lagrange. A análise mostra como a gravidade artificial sustenta habitats orbitais duráveis.',
          completed: false,
        },
        {
          id: 'astro-2-5',
          title: '2.4 Asteroid Mining & Orbital Settlements',
          duration: '31 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('xTAxjJ6KY7M'),
          channelName: 'Science & Futurism with Isaac Arthur',
          description:
            'A apresentação avalia cadeias industriais para extrair matéria-prima de asteroides próximos à Terra. Esses recursos apoiam a construção de cidades e estações fora do planeta.',
          completed: false,
        },
        {
          id: 'astro-2-6',
          title: '2.5 Building a Marsbase — Challenges & Realities',
          duration: '11 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('HXvj_LmgqhM'),
          channelName: 'Kurzgesagt – In a Nutshell',
          description:
            'O vídeo resume os desafios de suporte vital, geração de energia e adaptação psicológica em Marte. A síntese expõe os principais limites das primeiras bases humanas.',
          completed: false,
        },
        {
          id: 'astro-2-7',
          title: '2.6 How to Terraform Venus (Quickly)',
          duration: '12 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('G2WDrgOioio'),
          channelName: 'Kurzgesagt – In a Nutshell',
          description:
            'A animação compara propostas de cidades flutuantes nas nuvens de Vênus com projetos de terraformação. O contraste esclarece diferenças de prazo e escala tecnológica.',
          completed: false,
        },
      ],
    },
    {
      id: 'astro-mod-3',
      title: 'Módulo 3: Psicologia Espacial, Civilizações e Luas de Júpiter',
      coverVariant: 'charcoal-gold',
      lessons: [
        {
          id: 'astro-7',
          title: '3.1 The Clash of Civilizations — Prof. Samuel Huntington',
          duration: '54 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('t2eRSQqSXn0'),
          channelName: 'Samuel Huntington Archive',
          description:
            'Samuel Huntington discute divisões culturais e identitárias na política internacional. O modelo serve como ponto de partida para pensar comunidades humanas em futuras fronteiras espaciais.',
          completed: false,
        },
        {
          id: 'astro-8',
          title: '3.2 Civilizational Fault Lines & Identity — AEI Bradley Lecture',
          duration: '1h 02m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('AU7lz003Rs4'),
          channelName: 'AEI Podcast Channel',
          description:
            'A conferência examina governança multipolar, divergência de normas e fragmentação política. O debate amplia a leitura sobre como culturas distintas lidam com o poder.',
          completed: false,
        },
        {
          id: 'astro-9',
          title: '3.3 The Overview Effect: Collective Psychology Beyond Earth',
          duration: '19 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('1SJ1ENmfgmE'),
          channelName: 'Virgin Galactic',
          description:
            'O vídeo reúne relatos de astronautas sobre as mudanças de percepção causadas pela vista da Terra em órbita. O fenômeno ajuda a entender a dimensão psicológica do voo espacial.',
          completed: false,
        },
        {
          id: 'astro-10',
          title: '3.4 Europa Clipper: Exploring Jupiter’s Subsurface Ocean Moon',
          duration: '16 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('q88fSdGMbys'),
          channelName: 'NASA Jet Propulsion Laboratory',
          description:
            'A NASA apresenta os objetivos científicos e a blindagem contra radiação da missão Europa Clipper. O estudo busca avaliar a habitabilidade do oceano oculto sob o gelo.',
          completed: false,
        },
        {
          id: 'astro-11',
          title: '3.5 Ganymede: Jupiter’s Largest Oceanic Moon & Magnetosphere',
          duration: '24 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('630tA8NxpKs'),
          channelName: 'Insane Curiosity',
          description:
            'O vídeo explica como o campo magnético próprio de Ganimedes oferece proteção adicional contra a radiação joviana. Essa característica torna a lua candidata a bases avançadas.',
          completed: false,
        },
        {
          id: 'astro-12',
          title: '3.6 The Jovian System: Europa, Ganymede & Outer Outposts',
          duration: '31 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('v3TXwDOllS8'),
          channelName: 'Astronomy Lecture Series',
          description:
            'A palestra compara as luas galileanas a partir do aquecimento de maré e da logística de acesso. O levantamento ajuda a priorizar alvos no sistema solar externo.',
          completed: false,
        },
        {
          id: 'astro-3-7',
          title: '3.7 The Fermi Paradox — Where Are All The Aliens?',
          duration: '07 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('sNhhvQGsMEc'),
          channelName: 'Kurzgesagt – In a Nutshell',
          description:
            'A animação discute a hipótese dos Grandes Filtros e a sobrevivência de civilizações tecnológicas. O tema aproxima astrofísica, probabilidade e futuro humano.',
          completed: false,
        },
      ],
    },
    {
      id: 'astro-mod-4',
      title: 'Módulo 4: Defesa e Governança — Pentágono, ONU, ESA e Planetary Society',
      coverVariant: 'royal-charcoal',
      lessons: [
        {
          id: 'astro-dod-1',
          title: '4.1 Pentágono / U.S. Space Force — Competitive Advantage in Space',
          duration: '34 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('Lkvs-YIf2KQ'),
          channelName: 'U.S. Department of Defense · Space Force',
          description:
            'O pronunciamento apresenta a doutrina norte-americana de superioridade operacional no espaço. As falas esclarecem prioridades de defesa e coordenação internacional.',
          completed: false,
        },
        {
          id: 'astro-dod-2',
          title: '4.2 U.S. Space Force — Critical Role in National Security',
          duration: '38 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('oJUwWttwDGc'),
          channelName: 'U.S. Department of Defense',
          description:
            'O painel explica o papel dos satélites e das operações orbitais na segurança nacional. O conteúdo destaca a dependência crescente de sistemas espaciais críticos.',
          completed: false,
        },
        {
          id: 'astro-dod-3',
          title: '4.3 U.S. Space Forces — Leadership Briefing & Orbital Strategy',
          duration: '42 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('BzvgFAyByCw'),
          channelName: 'U.S. Space Force',
          description:
            'A liderança militar detalha metas de prontidão, treinamento e dissuasão para a década atual. O briefing ilustra a organização efetiva de uma força espacial moderna.',
          completed: false,
        },
        {
          id: 'astro-un-3',
          title: '4.4 ONU / UNOOSA — Space Sustainability (#UNOOSA101)',
          duration: '09 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('D0HhmZj8nFA'),
          channelName: 'United Nations · UNOOSA',
          description:
            'Representantes da ONU e da ESA discutem a redução de lixo orbital e normas de uso sustentável. O vídeo apresenta diretrizes voltadas à preservação das órbitas úteis.',
          completed: false,
        },
        {
          id: 'astro-un-4',
          title: '4.5 ONU / UNOOSA — Understanding Space Law (#SpaceLaw101)',
          duration: '11 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('lxKfDAlUJw0'),
          channelName: 'United Nations · UNOOSA',
          description:
            'A aula resume os tratados que regem responsabilidade estatal e cooperação científica no espaço. Esse quadro jurídico orienta a atuação de governos e empresas.',
          completed: false,
        },
        {
          id: 'astro-esa-4',
          title: '4.6 ESA — IMM26 Opening Session: Europe’s Exploration Roadmap',
          duration: '1h 06m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('FQKqSaulE7M'),
          channelName: 'European Space Agency (ESA)',
          description:
            'A sessão ministerial expõe o plano europeu para órbita baixa, Lua e Marte. Os discursos situam prioridades orçamentárias e metas científicas de médio prazo.',
          completed: false,
        },
        {
          id: 'astro-esa-5',
          title: '4.7 ESA — IMM26 Press Conference (Josef Aschbacher)',
          duration: '46 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('lemxzw2zKGo'),
          channelName: 'European Space Agency (ESA)',
          description:
            'Josef Aschbacher resume as decisões políticas e técnicas aprovadas pelos Estados-membros da ESA. A coletiva esclarece os próximos compromissos do programa europeu.',
          completed: false,
        },
        {
          id: 'astro-tps-3',
          title: '4.8 The Planetary Society — Clipper’s Champions: The Fight for Europa',
          duration: '17 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('zwnI8BCfgZc'),
          channelName: 'The Planetary Society',
          description:
            'O vídeo mostra como a mobilização científica e pública ajudou a viabilizar a missão Europa Clipper. A história destaca o peso da comunicação na política espacial.',
          completed: false,
        },
        {
          id: 'astro-tps-4',
          title: '4.9 The Planetary Society — The Moral Case for Space Science',
          duration: '44 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('FsFKKOxURcY'),
          channelName: 'The Planetary Society · Space Policy Edition',
          description:
            'A conversa analisa políticas públicas, financiamento científico e o valor ético da exploração espacial. O episódio encerra o curso ligando estratégia e interesse coletivo.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
