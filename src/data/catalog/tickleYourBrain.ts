import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const tickleYourBrainCourse: Course = {
  id: 'tickle-your-brain',
  title: 'Tickle Your Brain',
  category: 'tickle-your-brain',
  language: 'EN',
  imageUrl: ASSETS.covers.tickleYourBrain,
  heroImageUrl: ASSETS.heroSlides.tickleYourBrain,
  altText:
    'Ilustração conceitual de constelação celestial dourada, esferas orbitais e silhueta etérea sobre fundo bordô e azul real',
  duration: '1h 30m',
  rating: 5.0,
  totalReviews: 94,
  description:
    'A trilha Tickle Your Brain reúne vídeos que eu recomendo pessoalmente no YouTube, acompanhados de opiniões e leituras próprias. A seleção percorre montagens de animação, trilhas sonoras e documentários sobre o futuro cósmico que ampliam o imaginário.',
  resources: [],
  modules: [
    {
      id: 'tyb-mod-1',
      title: 'Módulo 1: AMV & OSTs',
      coverVariant: 'bordeaux-gold',
      lessons: [
        {
          id: 'tyb-1',
          title: '1.1 Space Battleship Yamato 2205 (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('V2FRM1unsBE'),
          channelName: 'YouTube Curadoria',
          description:
            'A montagem condensa a grandiosidade militar e melancólica de Yamato 2205 em poucos minutos. Na minha visão, o corte valoriza o peso dramático das batalhas orbitais sem perder a clareza visual.',
          completed: false,
        },
        {
          id: 'tyb-2',
          title: '1.2 Legend of the Galactic Heroes: Die Neue These — Binary Star (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('OC90kLIs03c'),
          channelName: 'YouTube Curadoria',
          description:
            'A edição cruza a estratégia política de Die Neue These com a força melódica de Binary Star. A meu ver, o vídeo resume bem o choque entre impérios, ideais e custo humano.',
          completed: false,
        },
        {
          id: 'tyb-3',
          title: '1.3 Record of Lodoss War — Adèsso e Fortuna: Honō to Eien (OP)',
          duration: '02 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('kagzOJsHBg4'),
          channelName: 'YouTube Curadoria',
          description:
            'A abertura do OVA combina traço clássico e trilha sinfônica em um registro raro na animação. Considero essa peça uma aula concisa de atmosfera e direção de arte de fantasia.',
          completed: false,
        },
        {
          id: 'tyb-9',
          title: '1.4 Attack on Titan — Erwin Smith: Regrets (AMV/ASMV)',
          duration: '06 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('7rU4iTWbZ68'),
          channelName: 'Wissemoi',
          description:
            'A montagem revisita o sacrifício e a culpa que acompanham o comando de Erwin Smith. Na minha visão, o corte evidencia com força rara o preço moral da liderança diante do desconhecido.',
          completed: false,
        },
        {
          id: 'tyb-10',
          title: '1.5 The Arcane Age — Jayce Talis (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('CYDIZGdg3lU'),
          channelName: 'xSnowflakes',
          description:
            'A edição percorre a ascensão e as contradições de Jayce entre ciência, ambição política e poder em Piltover. Acredito que o vídeo sintetiza bem como boas intenções se desgastam no jogo institucional.',
          completed: false,
        },
        {
          id: 'tyb-11',
          title: '1.6 The Rumbling — Attack on Titan (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('aESfn-7XB9Y'),
          channelName: 'Levi',
          description:
            'O ritmo pesado da trilha e a cadência dos cortes traduzem o avanço inevitável do Estrondo. Recomendo pela intensidade audiovisual e pela forma como condensa o clímax trágico da obra.',
          completed: false,
        },
        {
          id: 'tyb-12',
          title: '1.7 Arcane: Viktor — Glorious Evolution (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('IB__GskQWIY'),
          channelName: 'SWFT',
          description:
            'O vídeo acompanha a transformação de Viktor da busca por cura à tentativa de impor uma ordem racional absoluta. Para mim, é um retrato marcante do limite entre progresso técnico e perda de humanidade.',
          completed: false,
        },
      ],
    },
    {
      id: 'tyb-mod-2',
      title: 'Módulo 2: Música',
      coverVariant: 'royal-gold',
      lessons: [
        {
          id: 'tyb-4',
          title: '2.1 Record of Lodoss War — Adesso e Fortuna (English Version)',
          duration: '05 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('7tszy0VRC9s'),
          channelName: 'YouTube Curadoria',
          description:
            'A versão em inglês preserva a solenidade da composição original e facilita o acompanhamento da letra. Gosto de revisitá-la porque mostra como uma melodia calma pode sustentar um tom épico.',
          completed: false,
        },
        {
          id: 'tyb-5',
          title: '2.2 By Your Side — Kaori Sawada & Takayuki Hattori (Gundam The Origin)',
          duration: '05 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('7iNKxqRzR7M'),
          channelName: 'YouTube Curadoria',
          description:
            'A faixa aproxima orquestração delicada e canto intimista no universo de Gundam The Origin. Para mim, ela funciona como contraponto necessário à dureza dos conflitos narrados na série.',
          completed: false,
        },
        {
          id: 'tyb-6',
          title: '2.3 Don’t Say Goodbye — Amanda Schuckman (Gundam The Origin V)',
          duration: '05 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('-OQnksdGbjQ'),
          channelName: 'YouTube Curadoria',
          description:
            'O tema de Crowley Hamon aposta em arranjo contido e interpretação vocal firme. Acredito que o maior mérito da música está em transmitir despedida sem cair em exagero sentimental.',
          completed: false,
        },
      ],
    },
    {
      id: 'tyb-mod-3',
      title: 'Módulo 3: Documentários',
      coverVariant: 'charcoal-gold',
      lessons: [
        {
          id: 'tyb-7',
          title: '3.1 Timelapse of the Future: A Journey to the End of Time (4K)',
          duration: '29 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('uD4izuDMUQA'),
          channelName: 'Melodysheep',
          description:
            'Melodysheep percorre a evolução futura do universo da morte das estrelas até o silêncio cósmico. Na minha avaliação, poucas obras na internet traduzem escalas de tempo tão vastas com igual rigor visual e sonoro.',
          completed: false,
        },
        {
          id: 'tyb-8',
          title: '3.2 The Human Future: A Case for Optimism',
          duration: '18 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('o48X3_XQ9to'),
          channelName: 'Melodysheep',
          description:
            'O documentário contrapõe o fatalismo comum às possibilidades reais da ciência e da cooperação humana. Recomendo o vídeo por oferecer perspectiva equilibrada e estímulo concreto à curiosidade intelectual.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
