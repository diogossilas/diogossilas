import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const empreendedorismoCourse: Course = {
  id: 'empreendedorismo-marketing-gestao-empresas',
  title: 'Marketing e Gestão de Empresas',
  category: 'empreendedorismo',
  language: 'PT-BR / EN',
  imageUrl: ASSETS.covers.empreendedorismo,
  heroImageUrl: ASSETS.heroSlides.negocios,
  altText: 'Capa do curso Marketing e Gestão de Empresas',
  duration: '12h 10m',
  rating: 4.9,
  totalReviews: 184,
  description:
    'Este curso reúne fundamentos de empreendedorismo digital, marketing e gestão apoiada por inteligência artificial. A trilha combina aulas sobre operação e automação com referências de Bruno Picinini, Alex Hormozi e Stanford.',
  resources: [],
  modules: [
    {
      id: 'emp-mod-1',
      title: 'Módulo 1: Fundamentos, Negócios com IA e Gestão Operacional',
      coverVariant: 'charcoal-gold',
      lessons: [
        {
          id: 'emp-1',
          title: '1.1 Negócio Multimilionário com IA na Prática (Alan Nicolas)',
          duration: '52 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('BkCpwAu85k8'),
          channelName: 'Felipe Gobbi & Alan Nicolas',
          description:
            'A aula examina como estruturar produtos e serviços com potencial de escala. O exemplo mostra de forma concreta o ganho operacional obtido com inteligência artificial.',
          completed: false,
        },
        {
          id: 'emp-2',
          title: '1.2 IA na Prática: 5 Modelos de Negócio Lucrativos',
          duration: '48 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('zT5sCVP8NdM'),
          channelName: 'Academia Lendária',
          description:
            'O vídeo compara cinco modelos de receita enxutos e de baixa barreira de entrada. Assim, o aluno avalia qual formato se ajusta melhor aos recursos disponíveis.',
          completed: false,
        },
        {
          id: 'emp-3',
          title: '1.3 Estratégia e Escala de +100 Milhões no Marketing Digital',
          duration: '1h 15m',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('dVo1tlWaZ5s'),
          channelName: 'Otávio Passos · Kiwicast',
          description:
            'Otávio Passos analisa um caso real de aquisição e retenção no mercado digital. A conversa detalha funis de venda, construção de oferta e métricas de crescimento.',
          completed: false,
        },
        {
          id: 'emp-4',
          title: '1.4 Um Time de Marketing Inteiro Trabalhando Para Você',
          duration: '24 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('OIHYA_xXyuY'),
          channelName: 'Alan Nicolas',
          description:
            'A aula mostra como organizar fluxos para redação, pesquisa de mercado e distribuição de conteúdo. Esse arranjo amplia a capacidade de entrega da equipe.',
          completed: false,
        },
        {
          id: 'emp-5',
          title: '1.5 A Empresa Que Roda Sozinha: Venda com IA ou Fique Para Trás',
          duration: '36 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('x8Qyp0us3yM'),
          channelName: 'Alan Nicolas',
          description:
            'O vídeo trata da automação aplicada a vendas e atendimento ao cliente. A abordagem reduz gargalos na rotina comercial e ajuda a preservar a margem do negócio.',
          completed: false,
        },
        {
          id: 'emp-6',
          title: '1.6 Gestão com 180+ Funcionários de IA e Delegação Estratégica',
          duration: '42 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('xSwWjoo8C5Y'),
          channelName: 'Alan Nicolas',
          description:
            'Alan Nicolas destaca a documentação de processos e a divisão clara de tarefas. Essa base permite coordenar assistentes digitais em operações com grande volume.',
          completed: false,
        },
        {
          id: 'emp-7',
          title: '1.7 Metodologia Para Transformar Ideias em Sistemas Profissionais',
          duration: '38 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('hn1YCG9ZK9o'),
          channelName: 'Alan Nicolas',
          description:
            'A aula apresenta um percurso gradual para ir além de testes isolados. O método orienta a criação de rotinas repetíveis e integradas à estratégia da empresa.',
          completed: false,
        },
        {
          id: 'emp-8',
          title: '1.8 Os Principais Modelos de IA para Gestão Empresarial',
          duration: '14 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('D_B7cZap7aU'),
          channelName: 'Alan Nicolas',
          description:
            'O vídeo compara modelos de linguagem a partir de critérios objetivos de gestão. A análise facilita a escolha da ferramenta mais adequada a cada demanda.',
          completed: false,
        },
        {
          id: 'emp-9',
          title: '1.9 Seu Sistema Feito com IA Está Seguro? Governança e Riscos',
          duration: '31 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('7CClWrGvKNY'),
          channelName: 'Alan Nicolas',
          description:
            'A exposição aborda cuidados básicos de segurança e proteção de dados corporativos. Também indica critérios de revisão para reduzir riscos em processos automatizados.',
          completed: false,
        },
        {
          id: 'emp-10',
          title: '1.10 How to Start a Startup — Lecture 1 (Stanford / Y Combinator)',
          duration: '47 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('CBYhVcO4WgI'),
          channelName: 'Y Combinator · Sam Altman',
          description:
            'A aula inaugural do curso CS183F examina os quatro pilares de uma startup: ideia, produto, equipe e execução. O conteúdo oferece base sólida para empresas em estágio inicial.',
          completed: false,
        },
      ],
    },
    {
      id: 'emp-mod-2',
      title: 'Módulo 2: Escala, Conversão e Estratégias de Mercado — Outras Referências',
      coverVariant: 'royal-gold',
      lessons: [
        {
          id: 'emp-11',
          title: '2.1 Engenharia de Prompt e Automação para Negócios (Bruno Picinini)',
          duration: '28 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('1VDcke66TRE'),
          channelName: 'Bruno Picinini',
          description:
            'Bruno Picinini mostra como redigir comandos precisos voltados ao marketing digital. Essa técnica ajuda a produzir ativos comerciais com maior consistência.',
          completed: false,
        },
        {
          id: 'emp-12',
          title: '2.2 Sete Estratégias para Dobrar a Conversão de VSL (Bruno Picinini)',
          duration: '22 min',
          language: 'PT-BR',
          videoUrl: toYouTubeEmbedUrl('AqzF_M2mM04'),
          channelName: 'Bruno Picinini',
          description:
            'A aula analisa ajustes objetivos em roteiros e páginas de apresentação de oferta. As mudanças reforçam a clareza da proposta e favorecem a conversão.',
          completed: false,
        },
        {
          id: 'emp-13',
          title: '2.3 Learn 97% of How to Get Rich in 11 Mins (Alex Hormozi)',
          duration: '11 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('fj5uxdv_j5Y'),
          channelName: 'Alex Hormozi',
          description:
            'Alex Hormozi resume princípios de geração de valor, precificação e aquisição de clientes. O vídeo serve como síntese direta para apoiar decisões comerciais.',
          completed: false,
        },
        {
          id: 'emp-14',
          title: '2.4 Full Business Scaling Blueprint (Alex Hormozi)',
          duration: '1h 12m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('AN2KpRBsmRY'),
          channelName: 'Alex Hormozi',
          description:
            'A aula descreve as etapas de construção de um negócio dos primeiros clientes à expansão organizada. Também aponta erros recorrentes que comprometem o crescimento.',
          completed: false,
        },
        {
          id: 'emp-15',
          title: '2.5 The 5 Steps of Entrepreneurship (Alex Hormozi)',
          duration: '19 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('VBoRLJimVzc'),
          channelName: 'Alex Hormozi',
          description:
            'O vídeo descreve o ciclo enfrentado por empreendedores durante a validação de novas ideias. Ao final, propõe critérios objetivos para sustentar a execução.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
