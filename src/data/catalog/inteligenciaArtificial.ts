import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const inteligenciaArtificialCourse: Course = {
  id: 'inteligencia-artificial-modelos-agentes',
  title: 'Inteligência Artificial e Agentes',
  category: 'inteligencia-artificial',
  language: 'EN',
  imageUrl: ASSETS.covers.inteligenciaArtificial,
  heroImageUrl: ASSETS.covers.inteligenciaArtificial,
  altText: 'Capa do curso Inteligência Artificial e Agentes',
  duration: '19h 55m',
  rating: 5.0,
  totalReviews: 234,
  description:
    'Este curso percorre dos fundamentos matemáticos de redes neurais e Transformers à construção de agentes autônomos em produção. A trilha reúne aulas de 3Blue1Brown, Andrej Karpathy, Andrew Ng e Lex Fridman, além de oficinas da Anthropic, do Google e de automação com n8n.',
  resources: [],
  modules: [
    {
      id: 'ia-mod-1',
      title: 'Módulo 1: Fundamentos — Redes Neurais, Transformers e LLMs',
      coverVariant: 'royal-charcoal',
      lessons: [
        {
          id: 'ia-nn-1',
          title: '1.1 But What Is a Neural Network? (3Blue1Brown)',
          duration: '19 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('aircAruvnKk'),
          channelName: '3Blue1Brown',
          description:
            'A aula oferece intuição visual sobre neurônios, pesos, vieses e descida do gradiente. Esse repertório prepara a base necessária para entender redes profundas.',
          completed: false,
        },
        {
          id: 'ia-nn-2',
          title: '1.2 Transformers, the Tech Behind LLMs (3Blue1Brown)',
          duration: '27 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('wjZofJX0v4M'),
          channelName: '3Blue1Brown',
          description:
            'O vídeo apresenta tokens, embeddings e a estrutura geral da arquitetura Transformer. A explicação visual esclarece como operam os grandes modelos de linguagem.',
          completed: false,
        },
        {
          id: 'ia-nn-3',
          title: '1.3 Attention in Transformers, Step-by-Step (3Blue1Brown)',
          duration: '26 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('eMlx5fFNoYc'),
          channelName: '3Blue1Brown',
          description:
            'A apresentação explica as matrizes query, key e value etapa por etapa. Com isso, o estudante acompanha com precisão o funcionamento do mecanismo de atenção.',
          completed: false,
        },
        {
          id: 'ia-1',
          title: '1.4 Intro to Large Language Models (Andrej Karpathy)',
          duration: '1h 00m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('zjkBMFhNj_g'),
          channelName: 'Andrej Karpathy',
          description:
            'Andrej Karpathy traça um panorama de pré-treinamento, ajuste fino e alinhamento de modelos. A palestra também introduz a integração de LLMs com ferramentas externas.',
          completed: false,
        },
        {
          id: 'ia-2',
          title: '1.5 How I Use LLMs: ChatGPT, Claude & Gemini Playbook',
          duration: '2h 11m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('EWvNQjAaOHw'),
          channelName: 'Andrej Karpathy',
          description:
            'O guia direto explica o uso de janelas de contexto, pesquisa fundamentada e execução de código. As demonstrações orientam a aplicação desses modelos no trabalho diário.',
          completed: false,
        },
        {
          id: 'ia-k-3',
          title: '1.6 Deep Dive into LLMs like ChatGPT (Andrej Karpathy)',
          duration: '3h 31m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('7xTGNNLPyMI'),
          channelName: 'Andrej Karpathy',
          description:
            'A aula aprofunda tokenização, pós-treinamento e aprendizado por reforço. O percurso detalha as etapas que sustentam o raciocínio em modelos recentes.',
          completed: false,
        },
        {
          id: 'ia-k-4',
          title: '1.7 State of GPT — Microsoft Build Keynote (Andrej Karpathy)',
          duration: '42 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('bZQun8Y4L2A'),
          channelName: 'Microsoft Developer · Andrej Karpathy',
          description:
            'A apresentação percorre o ciclo completo de treinamento até o ajuste por feedback humano. Ao final, propõe critérios objetivos para redigir instruções mais eficazes.',
          completed: false,
        },
        {
          id: 'ia-k-5',
          title: '1.8 Let’s Build GPT from Scratch, in Code (Andrej Karpathy)',
          duration: '1h 56m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('kCc8FmEb1nY'),
          channelName: 'Andrej Karpathy',
          description:
            'Andrej Karpathy constrói um modelo GPT funcional do zero em PyTorch. O exercício transforma os conceitos teóricos do módulo em código executável.',
          completed: false,
        },
        {
          id: 'ia-k-6',
          title: '1.9 Neural Networks: Zero to Hero — Micrograd (Andrej Karpathy)',
          duration: '2h 25m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('VMj-3S1tku0'),
          channelName: 'Andrej Karpathy',
          description:
            'A aula implementa retropropagação e diferenciação automática diretamente em Python. O exercício consolida o entendimento algébrico do aprendizado profundo.',
          completed: false,
        },
        {
          id: 'ia-ng-1',
          title: '1.10 Stanford CS229: Machine Learning — Lecture 1 (Andrew Ng)',
          duration: '1h 08m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('UzxYlbK2c7E'),
          channelName: 'Stanford · Andrew Ng',
          description:
            'Andrew Ng abre o curso CS229 com as definições de aprendizado supervisionado e não supervisionado. A aula acrescenta rigor acadêmico ao estudo dos modelos modernos.',
          completed: false,
        },
        {
          id: 'ia-lf-1',
          title: '1.11 Deep Learning Basics: Introduction and Overview (Lex Fridman)',
          duration: '1h 02m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('OIoG-1gBMBw'),
          channelName: 'MIT · Lex Fridman',
          description:
            'Lex Fridman apresenta uma visão geral do aprendizado profundo em visão computacional e linguagem. A palestra amplia as referências universitárias reunidas no módulo.',
          completed: false,
        },
      ],
    },
    {
      id: 'ia-mod-2',
      title: 'Módulo 2: Engenharia de Prompt, Claude Code e Agentes Autônomos',
      coverVariant: 'bordeaux-charcoal',
      lessons: [
        {
          id: 'ia-3',
          title: '2.1 Visual Breakdown: Practical LLM Reasoning & Tool Use',
          duration: '18 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('0aXXIYtSIAQ'),
          channelName: 'Hyperautomation Labs',
          description:
            'O vídeo descreve ciclos de raciocínio e geração de saídas estruturadas em modelos de linguagem. Também mostra como realizar chamadas seguras a APIs externas.',
          completed: false,
        },
        {
          id: 'ia-4',
          title: '2.2 Anthropic Prompting 101 | Official Workshop',
          duration: '46 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('ysPbXH0LpIE'),
          channelName: 'Anthropic',
          description:
            'A oficina oficial ensina a organizar instruções em XML, incluir exemplos e avaliar resultados. Esse método aumenta a previsibilidade das respostas do modelo.',
          completed: false,
        },
        {
          id: 'ia-cl-101',
          title: '2.3 Claude AI 101: Complete Beginner’s Guide',
          duration: '38 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('W5vC905Z9Zs'),
          channelName: 'AI Guide',
          description:
            'O guia percorre os recursos centrais do Claude, com foco em Projects e Artifacts. As demonstrações facilitam o uso organizado do sistema em estudos e tarefas.',
          completed: false,
        },
        {
          id: 'ia-5',
          title: '2.4 Google Gemini Full Tutorial: Multimodal & Workspace AI',
          duration: '29 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('PDMcpthR88U'),
          channelName: 'Kevin Stratvert',
          description:
            'O tutorial explora recursos multimodais aplicados a texto, documentos e imagens. O vídeo mostra como integrar o Gemini à rotina digital de produtividade.',
          completed: false,
        },
        {
          id: 'ia-6',
          title: '2.5 Building Your First AI Application with Claude Code',
          duration: '25 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('s-Mc26Ytz10'),
          channelName: "Teacher's Tech",
          description:
            'A aula introduz a programação apoiada por agentes no terminal. O estudante acompanha cada etapa da criação de uma primeira aplicação funcional.',
          completed: false,
        },
        {
          id: 'ia-cc-master',
          title: '2.6 Mastering Claude Code — Official Anthropic Walkthrough',
          duration: '32 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('zJ5b712oai0'),
          channelName: 'Anthropic',
          description:
            'A demonstração detalha padrões avançados, memória em CLAUDE.md e atalhos de produtividade. Esse conjunto apoia o uso consistente do agente em projetos reais.',
          completed: false,
        },
        {
          id: 'ia-7',
          title: '2.7 Building Effective AI Agents Explained (Anthropic Patterns)',
          duration: '08 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('A6yWYh_yckQ'),
          channelName: 'ChapFrame',
          description:
            'O vídeo resume padrões de arquitetura como encadeamento, roteamento e paralelização. A síntese ajuda a escolher a estrutura compatível com cada problema.',
          completed: false,
        },
        {
          id: 'ia-8',
          title: '2.8 How We Build Effective Agents — Barry Zhang (Anthropic)',
          duration: '19 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('D7_ipDqhtwk'),
          channelName: 'AI Engineer',
          description:
            'Barry Zhang compartilha aprendizados reais sobre agentes em ambiente de produção. A palestra defende a simplicidade como critério central de projeto.',
          completed: false,
        },
        {
          id: 'ia-9',
          title: '2.9 n8n Self-Hosted AI Agents & Business Automation Pipeline',
          duration: '24 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('CWxoDT05ED0'),
          channelName: 'Metics Media',
          description:
            'O tutorial monta uma esteira de automação ligando webhooks, bancos de dados e agentes inteligentes. A aula encerra o curso com uma aplicação voltada a operações reais.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
