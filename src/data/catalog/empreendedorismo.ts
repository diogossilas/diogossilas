import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const empreendedorismoCourse: Course = {
  id: 'empreendedorismo-marketing-gestao-empresas',
  title: 'Empreendedorismo, Marketing e Gestão de Empresas',
  category: 'empreendedorismo',
  language: 'PT-BR / EN',
  imageUrl: ASSETS.covers.empreendedorismo,
  heroImageUrl: ASSETS.heroSlides.negocios,
  altText: 'Capa do curso Empreendedorismo, Marketing e Gestão de Empresas',
  duration: '12h 10m',
  rating: 4.9,
  totalReviews: 184,
  description:
    'Este curso reúne fundamentos práticos de empreendedorismo digital, marketing de escala e gestão enxuta apoiada por inteligência artificial. Em primeiro lugar, estudam-se operações e automação com Alan Nicolas e Otávio Passos; em seguida, ampliam-se as referências com aulas de Bruno Picinini, Alex Hormozi e Stanford / Y Combinator.',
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
            'A aula examina como estruturar produtos e serviços escaláveis. Assim, demonstra-se de modo concreto a alavancagem operacional obtida por meio da inteligência artificial.',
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
            'Mapeiam-se cinco modelos de receita enxutos e de baixa fricção. Desse modo, o estudante avalia qual estrutura melhor se ajusta aos seus recursos atuais.',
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
            'Trata-se de um estudo de caso aprofundado sobre aquisição e retenção. Por conseguinte, destacam-se funis de conversão, ofertas consistentes e indicadores essenciais de crescimento.',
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
            'O conteúdo aborda o desenho de fluxos para redação persuasiva, pesquisa de mercado e distribuição. Dessa forma, sistemas especializados ampliam a produtividade da equipe.',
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
            'Examinam-se princípios de automação voltados a vendas e atendimento ao cliente. Com isso, reduzem-se gargalos operacionais ao mesmo tempo em que se preserva a margem.',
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
            'A exposição concentra-se na documentação de processos e na divisão clara de atribuições. Logo, torna-se viável orquestrar assistentes digitais em operações de alto volume.',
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
            'Apresenta-se um método gradual para superar protótipos isolados. Por meio dele, constroem-se rotinas repetíveis, bem documentadas e integradas à estratégia empresarial.',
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
            'O vídeo compara, de maneira objetiva, diferentes modelos de linguagem sob a ótica executiva. Assim, facilita-se a escolha da ferramenta mais adequada a cada demanda.',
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
            'Discutem-se práticas indispensáveis de segurança e proteção de dados corporativos. Ademais, destacam-se critérios de auditoria para mitigar riscos em projetos automatizados.',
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
            'Nesta aula inaugural da série CS183F de Stanford, analisam-se os pilares de uma startup: ideia, produto, equipe e execução. Desse modo, estabelecem-se bases sólidas para empresas escaláveis.',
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
            'Bruno Picinini expõe como estruturar comandos precisos voltados ao mercado digital. Por conseguinte, o profissional aplica a inteligência artificial de maneira sistemática na criação de ativos comerciais.',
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
            'A lição analisa ajustes diretos em roteiros e páginas de apresentação de oferta. Dessa maneira, amplia-se a clareza da mensagem e eleva-se a taxa de conversão.',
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
            'De forma concisa, Alex Hormozi sintetiza princípios de geração de valor, precificação e aquisição de clientes. Assim, oferece um mapa mental claro para decisões comerciais.',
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
            'Nesta aula extensa, descreve-se passo a passo a construção de um negócio sustentável desde os primeiros clientes até a expansão estruturada. Ademais, abordam-se erros recorrentes de gestão.',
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
            'A apresentação examina o ciclo emocional enfrentado por empreendedores durante a validação de ideias. Por fim, propõe critérios práticos para manter a consistência na execução.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
