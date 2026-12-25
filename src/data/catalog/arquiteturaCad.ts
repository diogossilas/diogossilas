import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const arquiteturaCadCourse: Course = {
  id: 'arquitetura-desenho-tecnico-modelagem-3d',
  title: 'Arquitetura e Modelagem 3D',
  category: 'arquitetura-cad',
  language: 'EN',
  imageUrl: ASSETS.covers.arquiteturaCad,
  heroImageUrl: ASSETS.covers.arquiteturaCad,
  altText: 'Capa do curso Arquitetura e Modelagem 3D',
  duration: '7h 40m',
  rating: 4.9,
  totalReviews: 124,
  description:
    'Este curso reúne aulas em inglês dedicadas ao desenho arquitetônico e à modelagem tridimensional. O percurso apresenta fundamentos de Revit, SketchUp e Blender para apoiar a criação de plantas técnicas, estruturas e ambientes completos.',
  resources: [],
  modules: [
    {
      id: 'arq-mod-1',
      title: 'Módulo 1: Projeto Arquitetônico, BIM e Modelagem Volumétrica',
      coverVariant: 'royal-gold',
      lessons: [
        {
          id: 'arq-1',
          title: '1.1 Autodesk Revit Full Course for Beginners (Architecture & BIM)',
          duration: '2h 45m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('MbJRyFumnOU'),
          channelName: 'Revit Core Training',
          description:
            'A aula percorre a lógica BIM da criação de níveis e eixos à documentação de plantas e cortes. Assim, o estudante compreende o padrão técnico adotado em projetos arquitetônicos.',
          completed: false,
        },
        {
          id: 'arq-2',
          title: '1.2 Getting Started with SketchUp Pro — Complete Starter Guide',
          duration: '42 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('HO3Ol-0_oRU'),
          channelName: 'The SketchUp Essentials',
          description:
            'O guia apresenta a navegação, os eixos de referência e a modelagem de superfícies no SketchUp Pro. Esse conjunto permite elaborar estudos volumétricos com clareza e rapidez.',
          completed: false,
        },
        {
          id: 'arq-3',
          title: '1.3 SketchUp Tutorial for Beginners — Workspace & Essential Tools',
          duration: '12 min',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('FHKdgzwO-sh'),
          channelName: 'The Skills Factory',
          description:
            'O tutorial resume as ferramentas de desenho, edição e aplicação de materiais no espaço de trabalho. Com isso, o iniciante ganha autonomia imediata para operar o programa.',
          completed: false,
        },
      ],
    },
    {
      id: 'arq-mod-2',
      title: 'Módulo 2: Modelagem 3D Avançada e Representação Técnica',
      coverVariant: 'charcoal-gold',
      lessons: [
        {
          id: 'arq-4',
          title: '2.1 Foundations of 3D Modeling & Navigation (Blender Guru)',
          duration: '2h 15m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('B0J27sf9N1Y'),
          channelName: 'Blender Guru',
          description:
            'A aula explica os princípios de malha, iluminação e renderização no Blender. Esse repertório dá base segura para a visualização tridimensional de formas e cenários.',
          completed: false,
        },
        {
          id: 'arq-5',
          title: '2.2 Architectural Drawing & Technical CAD Workflow',
          duration: '1h 46m',
          language: 'EN',
          videoUrl: toYouTubeEmbedUrl('3ZtdpYTDVmU'),
          channelName: 'CAD & Architecture Studio',
          description:
            'O vídeo revisa critérios de prancha técnica, hierarquia de linhas e leitura de escalas. O método alinha precisão gráfica à clareza construtiva do desenho.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
