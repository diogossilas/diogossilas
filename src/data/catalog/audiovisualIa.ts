import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const audiovisualIaCourse: Course = {
  id: 'audiovisual-voz-musica-ia',
  title: 'IA para Áudio, Música e Audiovisual',
  category: 'audiovisual-ia',
  language: 'PT-BR / EN',
  imageUrl: ASSETS.covers.audiovisualIa,
  heroImageUrl: ASSETS.covers.audiovisualIa,
  altText: 'Capa do curso IA para Áudio, Música e Audiovisual',
  duration: '4h 10m',
  rating: 4.9,
  totalReviews: 193,
  description:
    'Este curso percorre as principais etapas da criação sonora e audiovisual com inteligência artificial. Inicialmente, estudam-se voz e efeitos sonoros no ElevenLabs, vídeo no Sora e composição no Suno AI; em seguida, o módulo bônus analisa todas as faixas selecionadas do canal Arrodes JP, além das obras de MF Noctis.',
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
            'A lição conduz o estudante desde o cadastro até a primeira narração profissional. Assim, demonstram-se ajustes de estabilidade, clareza e estilo vocal.',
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
            'Apresentam-se boas práticas de captação de amostras para clonagem vocal. Por conseguinte, alcança-se entonação natural e coerente em projetos narrativos.',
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
            'Explora-se a geração de efeitos sonoros, ambiências e foley por meio de descrições textuais. Dessa maneira, enriquece-se a imersão de vídeos e podcasts.',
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
            'O guia demonstra como orientar enquadramento, iluminação e movimento de câmera no Sora. Com isso, obtêm-se sequências visuais mais consistentes e expressivas.',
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
            'Introduz-se a geração de faixas completas e a exportação de stems independentes. Logo, o aluno conquista maior controle durante a edição musical.',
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
            'Abordam-se a marcação de versos, refrões e pontes instrumentais. Ademais, esclarecem-se os parâmetros essenciais relacionados ao licenciamento comercial.',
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
            'Examinam-se técnicas refinadas para combinação de timbres e progressão dinâmica. Assim, garante-se maior coesão estética entre diferentes faixas de um álbum.',
          completed: false,
        },
      ],
    },
    {
      id: 'aud-mod-2',
      title: 'Módulo Bônus: Música com IA — Acervo Arrodes JP & MF Noctis',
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
            'A faixa evidencia narrativa musical e atmosfera temática apurada. Por meio dela, observa-se como a letra orienta o clima instrumental.',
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
            'Destacam-se a cadência rítmica e o arranjo coral dramático. Desse modo, percebe-se a construção gradual de tensão ao longo da obra.',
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
            'Em registro mais leve e irônico, a composição mostra versatilidade estilística. Assim, evidencia-se que a IA também comporta humor e contraste tonal.',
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
            'A percussão vigorosa e a ambiência orquestral sustentam um caráter épico. Portanto, trata-se de excelente referência para trilhas de confronto.',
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
            'A obra articula imponência melódica e progressão narrativa ligada ao personagem. Desse modo, exemplifica-se a caracterização sonora de figuras históricas ou ficcionais.',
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
            'O arranjo equilibra mistério, solenidade e reviravoltas rítmicas. Logo, o estudante observa como camadas sonoras reforçam a dualidade da letra.',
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
            'Com estética grandiosa e coral denso, a composição encerra o ciclo de estudos do canal Arrodes JP. Assim, sintetizam-se as técnicas de direção musical aplicadas ao longo do módulo.',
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
            'A faixa privilegia minimalismo solene e desenho vocal etéreo. Por conseguinte, ilustra bem o uso econômico de instrumentos para gerar impacto.',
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
            'Por fim, apresenta-se uma referência de escala ampla e harmonia majestosa. Desse modo, conclui-se o panorama de possibilidades estéticas da música gerada com IA.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
