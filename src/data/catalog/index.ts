import type { Course } from '../../types';
import { empreendedorismoCourse } from './empreendedorismo';
import { obsidianCourse } from './obsidian';
import { aeroespacialCourse } from './aeroespacial';
import { relacoesInternacionaisCourse } from './relacoesInternacionais';
import { audiovisualIaCourse } from './audiovisualIa';
import { inteligenciaArtificialCourse } from './inteligenciaArtificial';
import { astropoliticaCourse } from './astropolitica';
import { arquiteturaCadCourse } from './arquiteturaCad';
import { tickleYourBrainCourse } from './tickleYourBrain';

export { COURSE_SECTIONS } from './sections';
export { HERO_SLIDES } from './heroSlides';
export { toYouTubeEmbedUrl } from './helpers';

export const CATALOG_COURSES: Course[] = [
  empreendedorismoCourse,
  obsidianCourse,
  aeroespacialCourse,
  relacoesInternacionaisCourse,
  audiovisualIaCourse,
  inteligenciaArtificialCourse,
  astropoliticaCourse,
  arquiteturaCadCourse,
  tickleYourBrainCourse,
];
