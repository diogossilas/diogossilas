import type { Course } from '../../types';
import { ASSETS } from '../../config';
import { toYouTubeEmbedUrl } from './helpers';

export const arquiteturaCadCourse: Course = {
  id: 'arquitetura-desenho-tecnico-modelagem-3d',
  title: 'Arquitetura, Desenho Técnico e Modelagem 3D',
  category: 'arquitetura-cad',
  language: 'EN',
  imageUrl: ASSETS.covers.arquiteturaCad,
  heroImageUrl: ASSETS.covers.arquiteturaCad,
  altText: 'Capa do curso Arquitetura, Desenho Técnico e Modelagem 3D',
  duration: '7h 40m',
  rating: 4.9,
  totalReviews: 124,
  description:
    'Nascido da convergência entre engenharia aeroespacial e projeto espacial, este novo curso apresenta os principais softwares de desenho arquitetônico e modelagem tridimensional em língua inglesa. Desse modo, o estudante domina fundamentos essenciais de Revit (BIM), SketchUp e Blender para conceber estruturas, plantas técnicas e ambientes complexos.',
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
            'A aula percorre a lógica BIM desde a criação de níveis e eixos até a documentação de plantas e cortes. Por conseguinte, consolida-se o padrão técnico exigido em escritórios de arquitetura.',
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
            'Examinam-se navegação, eixos de referência e modelagem de superfícies no SketchUp Pro. Assim, torna-se ágil a criação de estudos volumétricos claros.',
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
            'De maneira objetiva, resumem-se as ferramentas de desenho, edição e aplicação de materiais. Logo, o iniciante adquire autonomia imediata no programa.',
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
            'A clássica aula inaugural apresenta os princípios de malha, iluminação e renderização no Blender. Desse modo, o estudante constrói repertório sólido para visualização tridimensional.',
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
            'Por fim, revisam-se boas práticas de prancha técnica, hierarquia de linhas e leitura de escalas. Assim, integram-se precisão gráfica e clareza construtiva.',
          completed: false,
        },
      ],
    },
  ],
  reviews: [],
  comments: [],
};
