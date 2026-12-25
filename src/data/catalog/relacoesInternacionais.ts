import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const relacoesInternacionaisCourse: Course = {
  id: 'relacoes-internacionais-geopolitica-politica',
  title: 'Relações Internacionais e Política',
  category: 'relacoes-internacionais',
  language: 'PT-BR / EN',
  imageUrl: ASSETS.covers.relacoesInternacionais,
  heroImageUrl: ASSETS.heroSlides.geopolitica,
  altText: 'Capa do curso Relações Internacionais e Política',
  duration: '36h 53m',
  rating: 4.9,
  totalReviews: 211,
  description:
    'Este curso reúne formação em geopolítica, ordem multipolar, BRICS e ciência política. A trilha combina análises de Professor HOC, Oliver Stuenkel e Sidney Ferreira Leite com conferências de Yale, Harvard, UChicago, Stanford, Columbia e ONU.',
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
            'A aula examina a geografia estratégica e a projeção naval que sustentam a política externa americana. Esses elementos apresentam os conceitos de base do módulo.',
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
            'O vídeo avalia a rivalidade tecnológica, comercial e militar entre Washington e Pequim. A análise identifica os principais eixos de disputa no cenário atual.',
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
            'Professor HOC trata de ações de guerra híbrida e sabotagens no continente europeu. A exposição examina a resposta estratégica da OTAN diante desse tipo de ameaça.',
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
            'O vídeo discute divergências internas da Aliança Atlântica e limites das garantias de defesa europeia. O debate esclarece os dilemas do sistema de segurança coletiva.',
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
            'A aula analisa o não alinhamento pragmático de Nova Délhi diante das três grandes potências. O caso ilustra o peso crescente da autonomia estratégica de países emergentes.',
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
            'A análise aborda o desafio militar imposto por crises simultâneas na Europa, no Indo-Pacífico e no Oriente Médio. O vídeo mostra como frentes múltiplas pressionam recursos aliados.',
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
            'O debate relaciona riscos geopolíticos, cadeias de semicondutores e expansão dos BRICS ao papel do Brasil. A conversa oferece uma leitura integrada do momento internacional.',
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
            'Oliver Stuenkel revisa as origens, a ampliação recente e o alcance dos BRICS na economia global. A aula define com clareza o papel institucional do bloco.',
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
            'A conversa analisa a transição multipolar, a disputa por suprimentos e os debates sobre desdolarização. O formato longo permite aprofundar impactos econômicos e diplomáticos.',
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
            'Oliver Stuenkel avalia cenários da América Latina e alternativas diplomáticas para o Brasil. O argumento parte da política de não alinhamento ativo.',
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
            'O episódio examina a competição tecnológica entre Estados Unidos e China e seus efeitos na indústria mundial. Os exemplos mostram como a política influencia o comércio de chips.',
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
            'A entrevista mapeia as principais frentes de instabilidade internacional. A exposição destaca os limites atuais da dissuasão e da diplomacia de crise.',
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
            'O debate analisa mudanças recentes na política externa dos Estados Unidos. Também avalia as consequências dessas decisões para os países do Sul Global.',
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
            'A conversa discorre sobre o equilíbrio diplomático brasileiro entre Washington e Pequim. O foco recai sobre os custos e ganhos de manter diálogo aberto com ambos.',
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
            'John Mearsheimer examina as origens da hegemonia liberal adotada após a Guerra Fria. A conferência abre a série apresentando a estrutura teórica realista.',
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
            'A palestra desenvolve uma crítica às intervenções externas e à tentativa de impor regimes políticos. O argumento aponta limites estruturais dessa estratégia.',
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
            'John Mearsheimer propõe uma política externa de contenção orientada pelo equilíbrio de poder. A aula fecha o ciclo em Yale com alternativas viáveis à expansão militar.',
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
            'A palestra resume dois séculos e meio de estratégia externa norte-americana. O percurso articula eventos históricos e fundamentos da teoria realista.',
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
            'Ian Shapiro analisa poder, instituições democráticas e mudanças na ordem global. A aula relaciona decisões domésticas às pressões internacionais contemporâneas.',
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
            'O debate aborda as tensões entre soberania estatal, direitos humanos e ação multilateral. Casos recentes ilustram os limites jurídicos e políticos dessas decisões.',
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
            'Graham Allison aplica o conceito da Armadilha de Tucídides à disputa entre Estados Unidos e China. A comparação histórica aponta riscos e caminhos para evitar o conflito aberto.',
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
            'Stephen Kotkin oferece uma análise histórica do reequilíbrio americano, das contradições chinesas e da estagnação europeia. A fala conecta economia interna e peso geopolítico.',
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
            'A conferência discute os custos fiscais e estratégicos produzidos pela própria hegemonia do pós-Guerra Fria. A visão destaca os desafios de sustentar compromissos globais.',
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
            'A aula examina os ativos estratégicos brasileiros, a vizinhança sul-americana e as opções de política externa. O debate situa o país no cenário internacional atual.',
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
            'Oliver Stuenkel analisa as alianças transatlânticas, os órgãos multilaterais e o reposicionamento das potências. A conversa aponta tendências que podem redefinir a década.',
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
            'Jeffrey Sachs defende a diplomacia preventiva, os tratados de segurança e a mediação negociada. A palestra oferece uma leitura histórica sobre a origem de grandes conflitos.',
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
            'A aula examina o peso da geografia física e das rotas marítimas no desenvolvimento econômico. Exemplos globais mostram como o território condiciona oportunidades comerciais.',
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
            'Jeffrey Sachs discute o deslocamento do crescimento econômico para a Ásia e a fragmentação do comércio. A fala avalia os efeitos dessa mudança sobre os países emergentes.',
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
            'O painel analisa focos críticos de tensão nuclear e mudanças na distribuição global de poder. O formato direto ajuda a identificar os riscos mais imediatos.',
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
            'Sidney Ferreira Leite analisa os desdobramentos políticos e militares no Oriente Médio. A fala mostra como tensões regionais repercutem diretamente nas alianças globais.',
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
            'A entrevista contextualiza disputas diplomáticas recentes com base em rigor histórico. O comentário oferece critérios objetivos para interpretar o noticiário internacional.',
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
            'A partir do filme Parasita, o professor analisa a ascensão dos Tigres Asiáticos e suas desigualdades sociais. A aula aproxima cinema e economia política internacional.',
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
            'O escritório da ONU para assuntos espaciais explica como a cooperação internacional organiza serviços orbitais. O vídeo destaca ações voltadas à prevenção de conflitos no espaço.',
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
            'A aula encerra o curso apresentando os tratados que regem o uso pacífico do espaço exterior. O tema conecta o direito internacional às novas disputas tecnológicas.',
          completed: false,
        },
      ],
    },
    {
      id: 'ri-mod-bonus',
      title: 'Módulo Bônus: Política, Poder e Dilemas Coletivos (Arcane)',
      coverVariant: 'bordeaux-gold',
      isBonus: true,
      lessons: [
        {
          id: 'ri-arcane-1',
          title: 'Bônus 1: Arcane: Viktor — Glorious Evolution (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('IB__GskQWIY'),
          channelName: 'SWFT',
          description:
            'O vídeo acompanha a passagem de Viktor do idealismo científico à tentação de suprimir o conflito pela padronização forçada. A trajetória dialoga com debates clássicos da teoria política sobre utopia, controle e liberdade individual.',
          completed: false,
        },
        {
          id: 'ri-arcane-2',
          title: 'Bônus 2: The Arcane Age — Jayce Talis (AMV)',
          duration: '04 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('CYDIZGdg3lU'),
          channelName: 'xSnowflakes',
          description:
            'A montagem observa como o avanço tecnológico altera o equilíbrio entre progresso social, rivalidade política e segurança em Piltover e Zaun. O arco ilustra a tensão recorrente entre idealismo reformista e escolhas de realpolitik.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
