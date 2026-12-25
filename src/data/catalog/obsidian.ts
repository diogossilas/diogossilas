import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const obsidianCourse: Course = {
  id: 'obsidian-basico-ao-terminal-ia',
  title: 'Obsidian: Aplicativo de Gestão',
  category: 'obsidian',
  language: 'EN',
  imageUrl: ASSETS.covers.obsidian,
  heroImageUrl: ASSETS.covers.obsidian,
  altText: 'Capa do curso Obsidian: Aplicativo de Gestão',
  duration: '8h 55m',
  rating: 4.9,
  totalReviews: 162,
  description:
    'Esta trilha em inglês apresenta o uso do Obsidian da organização inicial do cofre à integração com inteligência artificial no terminal. O conteúdo reúne aulas sobre pastas, Dataview, Templater e gestão do conhecimento com Nick Milo e Tiago Forte.',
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
            'A aula mostra como criar o primeiro cofre em Markdown e ligar notas entre si. Assim, o usuário inicia uma estrutura em rede sem etapas desnecessárias.',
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
            'O vídeo examina o equilíbrio entre pastas simples e mapas de conteúdo. Essa escolha evita estruturas rígidas que dificultam a consulta futura das notas.',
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
            'O tutorial explica propriedades YAML e consultas dinâmicas com o plugin Dataview. Com esse recurso, listas e tabelas se atualizam conforme o cofre cresce.',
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
            'A aula combina modelos reutilizáveis, datas automáticas e painéis de acompanhamento. Esse fluxo mantém padrão claro em registros diários e páginas de projeto.',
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
            'O guia cobre a instalação no terminal, a autenticação e a criação do arquivo CLAUDE.md. Isso prepara o diretório local para interagir com o assistente com segurança.',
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
            'O vídeo apresenta comandos de terminal e diretrizes eficazes de gestão de contexto. Ele também mostra rotinas para revisar e organizar arquivos Markdown em lote.',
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
            'A demonstração conecta o Claude Code diretamente a um cofre local do Obsidian. A ferramenta sintetiza rascunhos e preserva os vínculos existentes entre as notas.',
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
            'O curso reúne fluxos completos para organizar pesquisa pessoal com auxílio de IA no terminal. A integração permite tratar o cofre como base ativa de consulta e escrita.',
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
            'Nick Milo exibe uma rotina pessoal estruturada em arquivos locais e revisões assistidas. Tarefas, anotações e sínteses ficam reunidas no mesmo ambiente.',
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
            'O tutorial aplica o Obsidian e o Claude Code na criação de mapas mentais e sínteses de leitura. O método acelera o registro de conexões entre temas distintos.',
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
            'A aula organiza os passos iniciais para ligar o cofre Markdown ao assistente no terminal. Instruções diretas ajudam o usuário a manter um arquivo pessoal persistente.',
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
            'Tiago Forte e Nick Milo discutem a passagem do uso simples para rotinas avançadas no Obsidian. A conversa equilibra clareza de método e liberdade na escrita.',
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
            'O episódio mostra critérios para converter anotações soltas em entregas concretas. Com isso, o cofre apoia projetos em andamento em vez de acumular arquivos parados.',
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
            'Nick Milo revisa um cofre em uso real e aponta ajustes de estrutura. As recomendações facilitam a navegação e tornam a busca por ideias mais eficiente.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
