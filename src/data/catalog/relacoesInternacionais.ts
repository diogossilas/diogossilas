import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const relacoesInternacionaisCourse: Course = {
  id: 'relacoes-internacionais-geopolitica-politica',
  title: 'Relações Internacionais e Ciência Política',
  category: 'relacoes-internacionais',
  language: 'PT-BR / EN',
  imageUrl: ASSETS.covers.relacoesInternacionais,
  heroImageUrl: ASSETS.heroSlides.geopolitica,
  altText: 'Capa do curso Relações Internacionais e Ciência Política',
  duration: '36h 45m',
  rating: 4.9,
  totalReviews: 211,
  description:
    'Este curso oferece formação abrangente em geopolítica, ordem multipolar, BRICS e ciência política. Além das análises de Professor HOC e Oliver Stuenkel, reúnem-se conferências de Yale, Harvard, UChicago, Stanford e Columbia; por fim, acrescentam-se aulas do Professor Dr. Sidney Ferreira Leite e exposições da ONU (UNOOSA) sem nenhuma repetição de vídeo.',
  resources: [],
  modules: [
    {
      id: 'ri-mod-1',
      title: 'Módulo 1: Geopolítica Global — Professor HOC',
      coverVariant: 'bordeaux-gold',
      lessons: [
        {
          id: 'ri-1',
          title: '1.1 Geopolítica dos Estados Unidos — Professor HOC',
          duration: '38 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('ALFYCUKB42s'),
          channelName: 'Professor HOC (Heni Ozi Cukier)',
          description:
            'Examina-se a geografia estratégica e a projeção naval que sustentam a política externa norte-americana. Assim, estabelecem-se os conceitos centrais do módulo.',
          completed: false,
        },
        {
          id: 'ri-3',
          title: '1.2 O Impacto da China e dos EUA no Tabuleiro Global',
          duration: '19 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('SDtZWsE9ZnQ'),
          channelName: 'Professor HOC',
          description:
            'Avalia-se a rivalidade tecnológica, comercial e militar entre Washington e Pequim. Desse modo, delineiam-se os principais vetores de disputa do século XXI.',
          completed: false,
        },
        {
          id: 'ri-hoc-3',
          title: '1.3 Rússia e Irã na Europa: Guerra Híbrida e o Papel dos EUA',
          duration: '26 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('qnbM3KZHhYA'),
          channelName: 'Professor HOC',
          description:
            'O estudo trata de operações de guerra híbrida e sabotagens no continente europeu. Por conseguinte, analisa-se a resposta estratégica da OTAN.',
          completed: false,
        },
        {
          id: 'ri-hoc-4',
          title: '1.4 A Crise da OTAN e o Futuro das Alianças Militares',
          duration: '24 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('yi8WVAChhjw'),
          channelName: 'Professor HOC',
          description:
            'Discutem-se divergências internas da Aliança Atlântica e garantias de defesa europeia. Logo, questiona-se a coesão futura do sistema de segurança coletiva.',
          completed: false,
        },
        {
          id: 'ri-hoc-5',
          title: '1.5 Trump, Putin e Xi: A Disputa Estratégica pela Índia',
          duration: '22 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('j1KI2gIxEV8'),
          channelName: 'Professor HOC',
          description:
            'Analisa-se o não alinhamento pragmático de Nova Délhi entre três grandes potências. Dessa forma, evidencia-se a autonomia crescente dos países emergentes.',
          completed: false,
        },
        {
          id: 'ri-hoc-6',
          title: '1.6 O Pesadelo da OTAN: Rússia e China em Duas Frentes',
          duration: '25 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('3w64BcpoUIA'),
          channelName: 'Professor HOC',
          description:
            'A aula examina o dilema militar imposto por conflitos simultâneos no Leste Europeu, no Indo-Pacífico e no Oriente Médio.',
          completed: false,
        },
        {
          id: 'ri-hoc-7',
          title: '1.7 Rússia, China, Irã e EUA: O Novo Mapa da Geopolítica',
          duration: '1h 35m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('xu-aVrELYc4'),
          channelName: 'Professor HOC · Market Makers #424',
          description:
            'Neste debate extenso, relacionam-se riscos geopolíticos, semicondutores e BRICS ao posicionamento estratégico do Brasil.',
          completed: false,
        },
      ],
    },
    {
      id: 'ri-mod-2',
      title: 'Módulo 2: Ordem Multipolar e BRICS — Oliver Stuenkel',
      coverVariant: 'charcoal-gold',
      lessons: [
        {
          id: 'ri-5',
          title: '2.1 BRICS e Sua Importância Atual na Diplomacia',
          duration: '22 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('62TZRFMtLTk'),
          channelName: 'Casa do Saber · Oliver Stuenkel',
          description:
            'Revisam-se as origens, a expansão recente e o alcance institucional dos BRICS na governança econômica mundial.',
          completed: false,
        },
        {
          id: 'ri-4',
          title: '2.2 Nova Ordem Mundial e os BRICS — Debate Completo',
          duration: '2h 05m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('qjOUuNgLQ-A'),
          channelName: 'Oliver Stuenkel · Os Sócios',
          description:
            'Trata-se de exposição abrangente acerca da transição multipolar, das cadeias de suprimento e dos debates sobre desdolarização.',
          completed: false,
        },
        {
          id: 'ri-6',
          title: '2.3 Brasil, América Latina e Política Externa (Inteligência Ltda)',
          duration: '2h 10m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('3o3aGP4Go6c'),
          channelName: 'Oliver Stuenkel · Inteligência Ltda',
          description:
            'Avaliam-se cenários regionais e oportunidades diplomáticas latino-americanas sob a ótica do não alinhamento ativo.',
          completed: false,
        },
        {
          id: 'ri-os-4',
          title: '2.4 Conflitos Simultâneos, EUA, China e Semicondutores — Flow #681',
          duration: '2h 18m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('Tn0ebk15OF8'),
          channelName: 'Oliver Stuenkel · Flow Podcast',
          description:
            'Examina-se a competição tecnológica sino-americana e seus desdobramentos sobre cadeias industriais globais.',
          completed: false,
        },
        {
          id: 'ri-os-5',
          title: '2.5 Tensões Globais: EUA, Irã, Rússia e Europa — Flow #582',
          duration: '2h 04m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('Y8qLz56az98'),
          channelName: 'Oliver Stuenkel · Flow Podcast',
          description:
            'Apresenta-se um panorama das frentes atuais de instabilidade internacional, apontando os limites da dissuasão contemporânea.',
          completed: false,
        },
        {
          id: 'ri-os-6',
          title: '2.6 Trump e o Futuro do Mundo — Inteligência Ltda #1745',
          duration: '2h 12m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('DJCWFlu92S4'),
          channelName: 'Oliver Stuenkel · Inteligência Ltda',
          description:
            'Analisam-se transformações na política externa norte-americana e seus efeitos sobre o Sul Global.',
          completed: false,
        },
        {
          id: 'ri-os-7',
          title: '2.7 Diplomacia Brasil-EUA e Ascensão Econômica da China',
          duration: '1h 58m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('o3nf0mcLXJs'),
          channelName: 'Oliver Stuenkel · Inteligência Ltda',
          description:
            'O debate discorre sobre o equilíbrio diplomático brasileiro entre Washington e Pequim em um ambiente de crescente polarização.',
          completed: false,
        },
      ],
    },
    {
      id: 'ri-mod-3',
      title: 'Módulo 3: Conferências Internacionais — Universidades dos EUA',
      coverVariant: 'royal-gold',
      lessons: [
        {
          id: 'ri-7',
          title: '3.1 The Roots of Liberal Hegemony (Yale Stimson Lecture 1)',
          duration: '1h 12m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('bSj__Vo1pOU'),
          channelName: 'Yale University · John Mearsheimer',
          description:
            'Na primeira conferência da série Henry L. Stimson, John Mearsheimer examina as origens da hegemonia liberal após a Guerra Fria.',
          completed: false,
        },
        {
          id: 'ri-8',
          title: '3.2 The False Promise of Liberal Hegemony (Yale Lecture 2)',
          duration: '1h 08m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('ESwIVY2oimI'),
          channelName: 'Yale University · John Mearsheimer',
          description:
            'Desenvolve-se uma crítica realista às intervenções externas e aos limites estruturais da promoção unilateral de regimes políticos.',
          completed: false,
        },
        {
          id: 'ri-9',
          title: '3.3 The Case for Restraint in Foreign Policy (Yale Lecture 3)',
          duration: '1h 14m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('TsonzzAW3Mk'),
          channelName: 'Yale University · John Mearsheimer',
          description:
            'Propõe-se uma estratégia realista de contenção, pautada pelo equilíbrio de poder entre grandes potências.',
          completed: false,
        },
        {
          id: 'ri-10',
          title: '3.4 250 Years of American Foreign Policy (UChicago)',
          duration: '1h 25m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('8r_NU-1oUUU'),
          channelName: 'University of Chicago · John Mearsheimer',
          description:
            'A palestra sintetiza dois séculos e meio de doutrinas estratégicas norte-americanas, articulando história e teoria realista.',
          completed: false,
        },
        {
          id: 'ri-11',
          title: '3.5 Power and Politics in Today’s World (Yale — Ian Shapiro)',
          duration: '50 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('BDqvzFY72mg'),
          channelName: 'YaleCourses',
          description:
            'Ian Shapiro analisa poder, instituições democráticas e transformações na ordem internacional contemporânea.',
          completed: false,
        },
        {
          id: 'ri-12',
          title: '3.6 Human Rights and International Relations (Harvard)',
          duration: '1h 02m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('sAlp7NQV_E4'),
          channelName: 'Harvard Institute of Politics',
          description:
            'Abordam-se as tensões entre soberania estatal, direitos humanos e governança multilateral em crises atuais.',
          completed: false,
        },
        {
          id: 'ri-guest-7',
          title: '3.7 Meeting the China Challenge: Thucydides’s Trap (Graham Allison)',
          duration: '1h 05m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('xNfAveOZnnI'),
          channelName: 'Harvard Belfer · Presidential Lecture',
          description:
            'Graham Allison aplica a tese da Armadilha de Tucídides à rivalidade estrutural entre Estados Unidos e China.',
          completed: false,
        },
        {
          id: 'ri-guest-8',
          title: '3.8 US Rebalancing, Chinese Contradiction & EU Stagnation',
          duration: '58 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('XrXt8WCuF-U'),
          channelName: 'Stanford Hoover · Stephen Kotkin',
          description:
            'Stephen Kotkin oferece uma leitura histórico-estratégica do reequilíbrio americano, das contradições chinesas e da estagnação europeia.',
          completed: false,
        },
        {
          id: 'ri-guest-9',
          title: '3.9 Strategic Costs of US Global Success (Stanford Hoover)',
          duration: '1h 04m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('f6lYTZ7qcyY'),
          channelName: 'Hoover Institution · Stephen Kotkin',
          description:
            'A conferência discute como a própria hegemonia do pós-Guerra Fria gerou custos fiscais e novos dilemas estratégicos.',
          completed: false,
        },
      ],
    },
    {
      id: 'ri-mod-4',
      title: 'Módulo 4: Aulas Magnas, Debates Longos e Lives',
      coverVariant: 'royal-charcoal',
      lessons: [
        {
          id: 'ri-2',
          title: '4.1 Geopolítica do Brasil e Inserção Global — Live Completa',
          duration: '2h 15m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('kcwab3uCevA'),
          channelName: 'Professor HOC · Inteligência Ltda',
          description:
            'A aula magna examina os ativos estratégicos brasileiros, a vizinhança sul-americana e as opções de inserção diplomática.',
          completed: false,
        },
        {
          id: 'ri-mc-2',
          title: '4.2 A Política Externa dos EUA e o Futuro da Ordem Global',
          duration: '2h 08m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('-s3qq7gks2Q'),
          channelName: 'Oliver Stuenkel · Inteligência Ltda',
          description:
            'O debate estendido percorre as alianças transatlânticas, o sistema multilateral e o reposicionamento das grandes potências.',
          completed: false,
        },
        {
          id: 'ri-mc-3',
          title: '4.3 The Geopolitics of War and Peace (Jeffrey Sachs — Columbia)',
          duration: '56 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('jH_D-3u2ZEA'),
          channelName: 'SDSN · Jeffrey Sachs',
          description:
            'Jeffrey Sachs expõe uma leitura macro-histórica sobre diplomacia preventiva, tratados de segurança e mediação de conflitos.',
          completed: false,
        },
        {
          id: 'ri-mc-4',
          title: '4.4 Geography and the Wealth of Nations (LSE Lecture)',
          duration: '1h 12m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('8GYePkuNbKQ'),
          channelName: 'London School of Economics · Jeffrey Sachs',
          description:
            'Analisa-se a influência da geografia física e das rotas marítimas sobre o desenvolvimento econômico das nações.',
          completed: false,
        },
        {
          id: 'ri-mc-5',
          title: '4.5 The Future of Global Growth: Geopolitics & Fragmentation',
          duration: '1h 06m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('8ewOU8hLws8'),
          channelName: 'GIBS · Jeffrey Sachs',
          description:
            'Discute-se o deslocamento do eixo econômico para a Ásia e suas repercussões geopolíticas sobre o Sul Global.',
          completed: false,
        },
        {
          id: 'ri-mc-6',
          title: '4.6 In Conversation with Graham Allison: Global Flashpoints',
          duration: '54 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('P5T8f2DsJM8'),
          channelName: 'All-In Summit · Graham Allison',
          description:
            'O painel examina pontos críticos de tensão nuclear e as mudanças recentes na arquitetura global de poder.',
          completed: false,
        },
      ],
    },
    {
      id: 'ri-mod-5',
      title: 'Módulo 5: Professor Dr. Sidney Ferreira Leite e Instituições Multilaterais (ONU)',
      coverVariant: 'gold-charcoal',
      lessons: [
        {
          id: 'ri-sl-1',
          title: '5.1 Crises no Oriente Médio e Política Externa — Prof. Sidney Leite (CNN Brasil)',
          duration: '18 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('kqwACzpMG3k'),
          channelName: 'CNN Brasil · Prof. Dr. Sidney Ferreira Leite',
          description:
            'O professor Sidney Ferreira Leite analisa os desdobramentos estratégicos no Oriente Médio. Assim, evidencia como fatores regionais repercutem nas alianças globais.',
          completed: false,
        },
        {
          id: 'ri-sl-2',
          title: '5.2 Cenários Globais e Conflitos Contemporâneos — Prof. Sidney Leite (Jornal da Gazeta)',
          duration: '22 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('G-Jomcofp4o'),
          channelName: 'Jornal da Gazeta · Prof. Dr. Sidney Ferreira Leite',
          description:
            'Na entrevista, Sidney Leite contextualiza tensões diplomáticas contemporâneas sob rigor historiográfico. Desse modo, oferece parâmetros claros para interpretar o noticiário internacional.',
          completed: false,
        },
        {
          id: 'ri-sl-3',
          title: '5.3 Projeto CineGRI: Parasita e os Tigres Asiáticos — Prof. Sidney Leite (USP/NUPRI)',
          duration: '24 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('MdiP8IPrqpo'),
          channelName: 'USP / NUPRI · Prof. Dr. Sidney Ferreira Leite',
          description:
            'Por meio da análise do filme Parasita, o professor examina a ascensão dos Tigres Asiáticos e suas desigualdades estruturais. Logo, integra-se cultura audiovisual à economia política internacional.',
          completed: false,
        },
        {
          id: 'ri-un-1',
          title: '5.4 ONU / UNOOSA — Space For Our Everyday Lives: The Role of the UN',
          duration: '08 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('s1xKDpdrlVk'),
          channelName: 'United Nations · UNOOSA',
          description:
            'O Escritório das Nações Unidas para Assuntos do Espaço Exterior expõe como a cooperação multilateral organiza serviços essenciais e previne disputas orbitais.',
          completed: false,
        },
        {
          id: 'ri-un-2',
          title: '5.5 ONU / UNOOSA — International Space Law (#UNOOSA101)',
          duration: '10 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('Ak0SuIzNwtQ'),
          channelName: 'United Nations · UNOOSA',
          description:
            'Encerrando o módulo, apresentam-se os tratados internacionais que regem a exploração pacífica do espaço exterior. Por conseguinte, articula-se o direito internacional às novas fronteiras tecnológicas.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
