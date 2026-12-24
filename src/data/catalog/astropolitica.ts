import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const astropoliticaCourse: Course = {
  id: 'astropolitics-space-futurism',
  title: 'Astropolítica e Futurismo Espacial',
  category: 'astropolitica',
  language: 'EN',
  imageUrl: ASSETS.covers.astropolitica,
  heroImageUrl: ASSETS.heroSlides.astropolitica,
  altText: 'Capa do curso Astropolítica e Futurismo Espacial',
  duration: '17h 50m',
  rating: 5.0,
  totalReviews: 179,
  description:
    'Seminário avançado em língua inglesa dedicado à astropolítica, à defesa orbital e ao futurismo espacial. Além das análises clássicas sobre pontos de estrangulamento orbitais, colônias de O’Neill e luas oceânicas de Júpiter, o novo módulo reúne pronunciamentos oficiais do Pentágono (U.S. Space Force), da ONU (UNOOSA), da ESA e da The Planetary Society.',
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
            'Everett Dolman expõe a tese central da astropolítica: órbitas de transferência, pontos de Lagrange e controle do espaço Terra-Lua.',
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
            'Bleddyn Bowen apresenta avaliação realista sobre mecânica orbital, dissuasão, interferência eletrônica e operações antissatélite.',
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
            'Examinam-se as mudanças recentes na doutrina militar espacial e a intensificação da competição estratégica entre grandes potências.',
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
            'Discute-se o papel das constelações comerciais de uso dual e das arquiteturas aliadas de comando espacial.',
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
            'Robert Zubrin descreve a arquitetura Mars Direct, baseada na produção local de propelente para missões humanas permanentes.',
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
            'Analisam-se infraestrutura, blindagem contra radiação e economia política de assentamentos marcianos autossustentáveis.',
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
            'Exploram-se o projeto físico e a organização social de colônias rotativas situadas nos pontos de Lagrange.',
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
            'Avaliam-se cadeias industriais capazes de converter asteroides próximos à Terra em cidades e polos orbitais.',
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
            'Sintetizam-se desafios de suporte vital, geração energética e adaptação psicológica em postos avançados marcianos.',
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
            'Comparam-se propostas de cidades flutuantes na atmosfera de Vênus com projetos de restauração planetária de longo prazo.',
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
            'O modelo teórico sobre fraturas culturais e identitárias é analisado e projetado para futuras fronteiras interplanetárias.',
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
            'O debate aprofunda governança multipolar, divergência de normas sociais e fragmentação política.',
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
            'Relatam-se transformações cognitivas e perceptivas descritas por astronautas ao observarem a Terra em órbita.',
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
            'A exposição apresenta a missão Europa Clipper, com destaque para a proteção contra radiação e os estudos de habitabilidade oceânica.',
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
            'Explica-se por que o campo magnético próprio de Ganimedes o torna um candidato relevante para bases avançadas no sistema joviano.',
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
            'Oferece-se um levantamento comparativo das luas galileanas, contemplando aquecimento de maré e logística de espaço profundo.',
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
            'Discutem-se os chamados Grandes Filtros e as probabilidades de sobrevivência de civilizações tecnológicas em escala cósmica.',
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
            'O pronunciamento oficial no Foreign Press Center expõe a visão de segurança e superioridade operacional adotada pelo Pentágono no domínio espacial.',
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
            'Apresenta-se o papel estratégico dos satélites e das operações orbitais para a segurança nacional e a estabilidade internacional.',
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
            'A liderança militar detalha diretrizes de prontidão, treinamento e dissuasão estratégica voltadas à nova década espacial.',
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
            'Especialistas da ONU e da ESA discutem a mitigação de lixo orbital e as diretrizes internacionais de sustentabilidade espacial de longo prazo.',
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
            'Sintetizam-se os principais instrumentos jurídicos que disciplinam responsabilidade estatal e cooperação científica no espaço.',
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
            'A sessão ministerial de abertura traça os objetivos estratégicos europeus para órbita baixa, Lua e Marte.',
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
            'O diretor-geral da ESA resume as decisões políticas e científicas adotadas pelos Estados-membros para a próxima fase de exploração.',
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
            'Mostra-se como a mobilização científica e cidadã contribuiu para viabilizar a missão destinada ao oceano subterrâneo de Europa.',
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
            'Encerra-se o curso com uma reflexão sobre políticas públicas, financiamento científico e o valor ético da exploração espacial.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
