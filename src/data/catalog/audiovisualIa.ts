import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const audiovisualIaCourse: Course = {
  id: 'audiovisual-voz-musica-ia',
  title: 'Áudio e Música com IA',
  category: 'audiovisual-ia',
  language: 'PT-BR / EN',
  imageUrl: ASSETS.covers.audiovisualIa,
  heroImageUrl: ASSETS.covers.audiovisualIa,
  altText: 'Capa do curso Áudio e Música com IA',
  duration: '4h 18m',
  rating: 4.9,
  totalReviews: 193,
  description:
    'Este curso aborda as etapas essenciais da produção sonora e audiovisual com inteligência artificial. A trilha inclui narração e efeitos no ElevenLabs, vídeo no Sora e música no Suno AI, seguidos por faixas de referência dos canais Arrodes JP, Sefira LF e MF Noctis.',
  resources: [],
  modules: [
    {
      id: 'aud-mod-1',
      title: 'Módulo 1: Voz, Efeitos Sonoros, Vídeo e Música com IA',
      coverVariant: 'royal-gold',
      lessons: [
        {
          id: 'aud-1',
          title: '1.1 ElevenLabs: Criação de Conta, Narração e Configuração Inicial',
          duration: '19 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('yDTbAxJ3sKI'),
          channelName: 'Kevin Stratvert',
          description:
            'O tutorial acompanha o processo da criação da conta à primeira narração em áudio. Também explica os ajustes de estabilidade, clareza e estilo vocal.',
          completed: false,
        },
        {
          id: 'aud-2',
          title: '1.2 ElevenLabs Voice Cloning: Clonagem e Direção Vocal',
          duration: '14 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('6AvhJHQ6SqI'),
          channelName: 'Moe Lueker',
          description:
            'A aula reúne cuidados essenciais para captar amostras usadas na clonagem de voz. Essas etapas resultam em entonação mais natural em projetos de narração.',
          completed: false,
        },
        {
          id: 'aud-3',
          title: '1.3 Sound Effects & Atmosfera Auditiva com ElevenLabs AI',
          duration: '11 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('zu5oRhejSr4'),
          channelName: 'AI2Play',
          description:
            'O vídeo demonstra a criação de efeitos sonoros e ambiências a partir de descrições em texto. O recurso amplia o acabamento de vídeos e podcasts.',
          completed: false,
        },
        {
          id: 'aud-4',
          title: '1.4 Sora AI Tutorial: Direção Audiovisual e Cenas com IA',
          duration: '16 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('i8_Pz7sBp_M'),
          channelName: 'Kevin Stratvert',
          description:
            'O guia mostra como definir enquadramento, iluminação e movimento de câmera no Sora. Com instruções precisas, as sequências ganham maior coerência visual.',
          completed: false,
        },
        {
          id: 'aud-5',
          title: '1.5 Suno AI para Iniciantes: Prompts, Vozes, Studio e Stems',
          duration: '24 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('MI6vwl_ZHN8'),
          channelName: 'Simon Crowe',
          description:
            'A aula introduz a geração de faixas completas e a exportação de stems separados. Esse processo oferece maior controle na edição e na mixagem final.',
          completed: false,
        },
        {
          id: 'aud-6',
          title: '1.6 Suno AI Completo: Letras, Gêneros, Estrutura e Uso Comercial',
          duration: '21 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('YWBy8Lhizlw'),
          channelName: 'Phylux Express',
          description:
            'O vídeo explica como organizar versos, refrões e trechos instrumentais nas instruções. Também esclarece as regras básicas de uso comercial das faixas geradas.',
          completed: false,
        },
        {
          id: 'aud-7',
          title: '1.7 Suno AI Avançado: Engenharia de Prompt Musical e Dinâmica',
          duration: '18 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('Qf6vt4tF5Zo'),
          channelName: 'AI With TechZnap',
          description:
            'A aula trata da combinação de timbres e da variação de intensidade ao longo da música. A técnica favorece a unidade estética entre faixas de um mesmo projeto.',
          completed: false,
        },
      ],
    },
    {
      id: 'aud-mod-2',
      title: 'Módulo Bônus: Música com IA — Acervo Arrodes JP, Sefira LF & MF Noctis',
      coverVariant: 'bordeaux-gold',
      isBonus: true,
      lessons: [
        {
          id: 'aud-8',
          title: 'Bônus 1: Arrodes JP — Erro Divino: Amon (Lord of the Mysteries)',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('QsDs2Lk_Zws'),
          channelName: 'Arrodes JP',
          description:
            'A faixa articula letra narrativa e clima instrumental bem definido. O exemplo mostra como o texto pode orientar a escolha de arranjo e timbre.',
          completed: false,
        },
        {
          id: 'aud-9',
          title: 'Bônus 2: Arrodes JP — A Anarquia: Filho do Caos',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('DTQdn-uXRN4'),
          channelName: 'Arrodes JP',
          description:
            'A composição apoia-se em ritmo marcado e arranjo coral dramático. A progressão constrói tensão gradual do início ao desfecho.',
          completed: false,
        },
        {
          id: 'aud-10',
          title: 'Bônus 3: Arrodes JP — Deus Dependente (Música Cômica)',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('Tv52qZ51QwU'),
          channelName: 'Arrodes JP',
          description:
            'A música adota tom leve e irônico para explorar outro registro estilístico. O resultado demonstra que ferramentas de IA também atendem a propostas de humor.',
          completed: false,
        },
        {
          id: 'aud-11',
          title: 'Bônus 4: Arrodes JP — Deus Tirano: Deus das Tempestades',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('k9GcOxixTwA'),
          channelName: 'Arrodes JP',
          description:
            'A percussão forte e a base orquestral sustentam um caráter épico. A faixa serve como boa referência para trilhas de ação e confronto.',
          completed: false,
        },
        {
          id: 'aud-14',
          title: 'Bônus 5: Arrodes JP — Seu Imperador: Roselle Gustav',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('AEmHi7-jXjI'),
          channelName: 'Arrodes JP',
          description:
            'O arranjo une melodia solene e narrativa ligada à trajetória do personagem. Assim, ilustra a criação de identidade sonora para figuras ficcionais.',
          completed: false,
        },
        {
          id: 'aud-15',
          title: 'Bônus 6: Arrodes JP — Deus do Engano: Klein Moretti — O Tolo',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('pGN2Tm6r0Vo'),
          channelName: 'Arrodes JP',
          description:
            'A faixa alterna mistério, solenidade e mudanças sutis de andamento. O estudante observa como as camadas sonoras acompanham a dualidade da letra.',
          completed: false,
        },
        {
          id: 'aud-16',
          title: 'Bônus 7: Arrodes JP — Digno Celestial: O Senhor dos Mistérios',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('R60Zsky83wg'),
          channelName: 'Arrodes JP',
          description:
            'Com coral denso e escala ampla, a obra encerra a seleção do canal Arrodes JP. Ela sintetiza os recursos de direção musical presentes no módulo.',
          completed: false,
        },
        {
          id: 'aud-12',
          title: 'Bônus 8: MF Noctis — Adam: Visionary',
          duration: '05 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('8jWc6gCFi6Y'),
          channelName: 'MF Noctis',
          description:
            'A faixa privilegia arranjo contido e voz suave para criar atmosfera própria. O exemplo mostra o impacto obtido com poucos elementos bem posicionados.',
          completed: false,
        },
        {
          id: 'aud-13',
          title: 'Bônus 9: MF Noctis — God Almighty',
          duration: '05 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('h_pkLaojcxE'),
          channelName: 'MF Noctis',
          description:
            'A última obra apresenta harmonia aberta e sonoridade majestosa. O encerramento amplia o repertório estético disponível na produção musical com IA.',
          completed: false,
        },
        {
          id: 'aud-17',
          title: 'Bônus 10: Arrodes JP — Calamidade: Demônia Primordial — Cheek (Lord of the Mysteries)',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('uBsIauaBQqw'),
          channelName: 'Arrodes JP',
          description:
            'A faixa combina arranjo sombrio e vocal dramático para construir a identidade sonora da personagem Cheek. O resultado mostra como escolhas de harmonia e andamento sustentam uma narrativa conceitual.',
          completed: false,
        },
        {
          id: 'aud-18',
          title: 'Bônus 11: Sefira LF — ADAM: Deus Ama o Mundo (Lord of the Mysteries)',
          duration: '04 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('TsFipsJ3FoY'),
          channelName: 'Sefira LF',
          description:
            'A composição explora cadência solene e letra inspirada na mitologia do personagem Adam. O exemplo amplia o repertório criativo do módulo ao contrastar interpretação rítmica e clima épico.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
