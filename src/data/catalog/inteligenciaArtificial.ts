import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const inteligenciaArtificialCourse: Course = {
  id: 'inteligencia-artificial-modelos-agentes',
  title: 'Inteligência Artificial: Fundamentos e Agentes',
  category: 'inteligencia-artificial',
  language: 'EN',
  imageUrl: ASSETS.covers.inteligenciaArtificial,
  heroImageUrl: ASSETS.covers.inteligenciaArtificial,
  altText: 'Capa do curso Inteligência Artificial: Fundamentos e Agentes',
  duration: '19h 55m',
  rating: 5.0,
  totalReviews: 234,
  description:
    'Este curso abrange desde os fundamentos matemáticos de redes neurais e arquiteturas Transformer até o desenvolvimento de agentes autônomos em produção. Além das aulas clássicas de 3Blue1Brown e Andrej Karpathy, incorporam-se exposições de Andrew Ng (Stanford) e Lex Fridman (MIT), bem como oficinas da Anthropic, do Google e de automação com n8n.',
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
            'A exposição oferece intuição visual clara sobre neurônios, pesos, vieses e descida do gradiente. Assim, prepara-se a base para compreender modelos profundos.',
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
            'Apresentam-se tokens, embeddings e a arquitetura Transformer. Por conseguinte, torna-se compreensível o funcionamento interno dos grandes modelos de linguagem.',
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
            'As matrizes query, key e value são explicadas passo a passo. Dessa maneira, o estudante visualiza com precisão o mecanismo de atenção múltipla.',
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
            'Andrej Karpathy traça um panorama completo de pré-treinamento, ajuste fino e alinhamento. Ademais, introduz o uso de ferramentas externas por modelos de linguagem.',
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
            'Trata-se de um guia prático abrangente sobre janelas de contexto, pesquisa fundamentada e execução de código. Logo, facilita-se a aplicação cotidiana dessas ferramentas.',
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
            'A aula aprofunda tokenização, pós-treinamento e aprendizado por reforço. Desse modo, elucida-se o processo que sustenta o raciocínio em modelos modernos.',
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
            'O keynote percorre todas as etapas do treinamento até o RLHF. Por fim, propõe modelos mentais eficazes para a formulação de instruções.',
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
            'Constrói-se, em PyTorch, um modelo GPT funcional a partir do zero. Com isso, a teoria estudada anteriormente ganha expressão concreta em código.',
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
            'A retropropagação e a diferenciação automática são implementadas em Python. Dessa forma, consolida-se a base algébrica essencial do aprendizado profundo.',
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
            'Andrew Ng inaugura o clássico curso CS229 definindo aprendizado supervisionado e não supervisionado. Assim, estabelece-se rigor conceitual complementar às aulas de Karpathy.',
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
            'Lex Fridman apresenta uma visão panorâmica do aprendizado profundo e de suas aplicações em visão e linguagem. Por conseguinte, ampliam-se as referências acadêmicas do módulo.',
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
            'Examina-se, de modo visual, a arquitetura de ciclos de raciocínio e saídas estruturadas. Além disso, abordam-se chamadas seguras a APIs externas.',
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
            'A oficina oficial demonstra estruturação em XML, exemplos orientadores e avaliação sistemática. Desse modo, aprimora-se a confiabilidade das respostas geradas.',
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
            'O guia percorre recursos centrais do Claude, como Projects e Artifacts. Portanto, facilita a adoção organizada em fluxos de estudo e trabalho.',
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
            'Apresentam-se aplicações multimodais envolvendo texto, documentos e imagens. Assim, integra-se o uso de IA às rotinas de produtividade digital.',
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
            'Introduz-se a programação assistida por agentes diretamente no terminal. Com isso, o estudante acompanha a criação gradual de uma primeira aplicação.',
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
            'A demonstração detalha padrões avançados, memória em CLAUDE.md e atalhos de produtividade. Por conseguinte, consolida-se o uso confiável do agente em projetos reais.',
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
            'Sintetizam-se padrões arquiteturais essenciais, como encadeamento, roteamento e paralelização. Logo, torna-se mais simples escolher a arquitetura adequada a cada problema.',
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
            'Nesta palestra do AI Engineer Summit, compartilham-se lições práticas de agentes em produção. Ademais, enfatiza-se a simplicidade como princípio de engenharia.',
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
            'Por fim, constrói-se uma esteira de automação conectando webhooks, bancos de dados e agentes inteligentes. Desse modo, unem-se teoria e aplicação empresarial.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
