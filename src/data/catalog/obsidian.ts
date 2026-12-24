import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const obsidianCourse: Course = {
  id: 'obsidian-basico-ao-terminal-ia',
  title: 'Obsidian: Do Básico ao Terminal com IA',
  category: 'obsidian',
  language: 'EN',
  imageUrl: ASSETS.covers.obsidian,
  heroImageUrl: ASSETS.covers.obsidian,
  altText: 'Capa do curso Obsidian: Do Básico ao Terminal com IA',
  duration: '8h 55m',
  rating: 4.9,
  totalReviews: 162,
  description:
    'Esta trilha, integralmente em inglês, conduz o estudante dos fundamentos do Obsidian à integração avançada com inteligência artificial no terminal. Em primeiro lugar, aborda-se a organização de cofres, pastas e consultas com Dataview e Templater; por conseguinte, aprofunda-se a gestão do Segundo Cérebro ao lado de Nick Milo e Tiago Forte.',
  resources: [],
  modules: [
    {
      id: 'obs-mod-1',
      title: 'Módulo 1: Fundamentos do Cofre e Fluxos com Claude Code CLI',
      coverVariant: 'royal-charcoal',
      lessons: [
        {
          id: 'obs-1',
          title: '1.1 Give Me 15 Minutes — Learn 80% of Obsidian Foundations',
          duration: '15 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('z4AbijUCoKU'),
          channelName: 'Linking Your Thinking (Nick Milo)',
          description:
            'A aula apresenta a criação ágil do primeiro cofre em Markdown. Assim, estabelecem-se conexões internas e o pensamento em rede desde o início.',
          completed: false,
        },
        {
          id: 'obs-2',
          title: '1.2 What Nobody Tells You About Organizing Folders in Obsidian',
          duration: '18 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('RNH4zpVUm3E'),
          channelName: 'Linking Your Thinking (Nick Milo)',
          description:
            'Discute-se o equilíbrio entre hierarquias enxutas de pastas e mapas de conteúdo (MOCs). Dessa forma, evita-se rigidez excessiva na organização das notas.',
          completed: false,
        },
        {
          id: 'obs-3',
          title: '1.3 Beginner Tutorial for Obsidian Dataview Queries',
          duration: '22 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('G8eOF61wmzI'),
          channelName: 'Danny Hatcher',
          description:
            'O tutorial explica propriedades YAML e consultas dinâmicas com o plugin Dataview. Por meio dele, listas e tabelas se atualizam automaticamente em todo o cofre.',
          completed: false,
        },
        {
          id: 'obs-4',
          title: '1.4 Automating Knowledge Workflows with Dataview & Templater',
          duration: '26 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('A3vIrh3s1H4'),
          channelName: 'Scott Novis',
          description:
            'Combinam-se modelos reutilizáveis, datas dinâmicas e painéis de acompanhamento. Por conseguinte, mantém-se consistência editorial em notas diárias e projetos.',
          completed: false,
        },
        {
          id: 'obs-5',
          title: '1.5 Installing Claude Code & Setting Up Your First Project',
          duration: '20 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('dYoURx8GhNQ'),
          channelName: 'AI Dev Log',
          description:
            'Demonstra-se a instalação no terminal, a autenticação e a criação do arquivo CLAUDE.md. Assim, o uso em diretórios locais ocorre com clareza e segurança.',
          completed: false,
        },
        {
          id: 'obs-6',
          title: '1.6 Claude Code CLI Terminal Workflow Masterclass',
          duration: '28 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('q8XybdZf5cI'),
          channelName: 'Mitch Koko',
          description:
            'Exploram-se comandos práticos de terminal e gestão de contexto. Ademais, o vídeo exibe rotinas para refatoração e curadoria automatizada de arquivos Markdown.',
          completed: false,
        },
        {
          id: 'obs-7',
          title: '1.7 The Ultimate AI Idea Garden: Obsidian + Claude Code',
          duration: '34 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('Kd-dyhODoks'),
          channelName: 'Curiosa Felicitas',
          description:
            'Integra-se o Claude Code diretamente ao cofre local. Desse modo, a inteligência artificial sintetiza ideias preservando a integridade dos vínculos entre notas.',
          completed: false,
        },
        {
          id: 'obs-8',
          title: '1.8 Claude Cowork Full Course: Zero to AI Knowledge Employee',
          duration: '1h 05m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('C9gKWTzRukM'),
          channelName: 'KJ Rainey',
          description:
            'Trata-se de uma aula completa dedicada a fluxos autônomos de pesquisa pessoal. Com isso, o Obsidian e ferramentas de terminal passam a operar em conjunto.',
          completed: false,
        },
        {
          id: 'obs-9',
          title: '1.9 How I Use Obsidian + Claude Cowork to Run My Life',
          duration: '29 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('rRa9td4oe7k'),
          channelName: 'Nick Milo (Linking Your Thinking)',
          description:
            'Nick Milo demonstra como estruturar um sistema operacional pessoal apoiado em arquivos locais. Logo, tarefas, notas e sínteses convergem em um único espaço.',
          completed: false,
        },
        {
          id: 'obs-10',
          title: '1.10 Claude Code + Obsidian Tutorial: Mindmapping & Research',
          duration: '24 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('jbHB-rzKBAs'),
          channelName: 'AI Workflows',
          description:
            'Exibe-se o emprego combinado do Claude Code e do Obsidian em mapas mentais e pesquisa estruturada. Assim, acelera-se a produção de notas duradouras.',
          completed: false,
        },
        {
          id: 'obs-11',
          title: '1.11 Get Started with Obsidian & Claude Code — Prompts & Setup',
          duration: '21 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('s3ccD6m6WKc'),
          channelName: 'PKM Lab',
          description:
            'Um roteiro prático orienta a criação de um segundo cérebro persistente. Por meio de instruções objetivas, conecta-se o cofre Markdown ao assistente no terminal.',
          completed: false,
        },
      ],
    },
    {
      id: 'obs-mod-2',
      title: 'Módulo 2: Segundo Cérebro e Curadoria de Projetos — Tiago Forte & Nick Milo',
      coverVariant: 'charcoal-gold',
      lessons: [
        {
          id: 'obs-12',
          title: '2.1 Master Obsidian: From Beginner to Pro (Tiago Forte & Nick Milo)',
          duration: '42 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('nz99I7apNLI'),
          channelName: 'Tiago Forte',
          description:
            'Tiago Forte dialoga com Nick Milo sobre como evoluir do uso básico ao domínio avançado. Assim, combinam-se clareza metodológica e flexibilidade criativa.',
          completed: false,
        },
        {
          id: 'obs-13',
          title: '2.2 Unlock Your Ideas: Obsidian Secrets for Project Success',
          duration: '36 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('uoD6oURbRsc'),
          channelName: 'Tiago Forte',
          description:
            'O episódio analisa estratégias para transformar anotações esparsas em projetos concretos. Dessa maneira, o cofre deixa de ser apenas arquivo e torna-se ferramenta produtiva.',
          completed: false,
        },
        {
          id: 'obs-14',
          title: '2.3 Nick Milo Reads My Obsidian Vault Like a Doctor',
          duration: '32 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('PwUGO74DYJQ'),
          channelName: 'Tiago Forte',
          description:
            'A análise diagnóstica revisa um cofre real em funcionamento. Por conseguinte, revelam-se ajustes simples capazes de melhorar a navegação e a recuperação de ideias.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
