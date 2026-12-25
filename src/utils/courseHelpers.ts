import type { Course, CourseCategory, FlattenedLesson, RatingItem } from '../types';

export type SearchResultType = 'lesson' | 'module' | 'course';

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  courseId: string;
  lessonId?: string;
  title: string;
  location: string;
  meta: string;
}

const CATEGORY_LABELS: Record<CourseCategory, string> = {
  empreendedorismo: 'Empreendedorismo, Marketing e Gestão',
  obsidian: 'Obsidian & Terminal com IA',
  aeroespacial: 'Engenharia Aeroespacial e Propulsão',
  'relacoes-internacionais': 'Relações Internacionais e Ciência Política',
  'audiovisual-ia': 'Audiovisual, Voz e Música com IA',
  'inteligencia-artificial': 'Inteligência Artificial e Agentes',
  astropolitica: 'Astropolítica e Futurismo Espacial',
  'arquitetura-cad': 'Arquitetura, Desenho Técnico e Modelagem 3D',
  'tickle-your-brain': 'Tickle Your Brain',
};

export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function flattenCourseLessons(course: Course): FlattenedLesson[] {
  const result: FlattenedLesson[] = [];
  course.modules.forEach((mod) => {
    mod.lessons.forEach((lesson) => {
      result.push({ lesson, moduleId: mod.id, moduleTitle: mod.title });
    });
  });
  return result;
}

export function calculateProgress(lessons: FlattenedLesson[]): {
  completedCount: number;
  totalCount: number;
  percent: number;
} {
  const totalCount = lessons.length;
  const completedCount = lessons.filter((item) => item.lesson.completed).length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return { completedCount, totalCount, percent };
}

export function calculateAverageRating(reviews: RatingItem[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
  return Number((sum / reviews.length).toFixed(1));
}

export function filterCoursesByQuery(courses: Course[], query: string): Course[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return courses;
  return courses.filter((course) => {
    if (normalizeSearchText(course.title).includes(normalized)) return true;
    if (normalizeSearchText(course.description).includes(normalized)) return true;
    if (
      course.resources.some(
        (res) =>
          normalizeSearchText(res.title).includes(normalized) ||
          normalizeSearchText(res.source).includes(normalized)
      )
    ) {
      return true;
    }
    return course.modules.some(
      (mod) =>
        normalizeSearchText(mod.title).includes(normalized) ||
        mod.lessons.some(
          (lesson) =>
            normalizeSearchText(lesson.title).includes(normalized) ||
            normalizeSearchText(lesson.channelName || '').includes(normalized)
        )
    );
  });
}

export function filterCoursesByCategory(
  courses: Course[],
  category: CourseCategory
): Course[] {
  return courses.filter((course) => course.category === category);
}

export function searchPlatformContent(
  courses: Course[],
  query: string
): SearchResultItem[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const matchesAllTokens = (haystack: string) => {
    const clean = normalizeSearchText(haystack);
    return tokens.every((token) => clean.includes(token));
  };

  const lessons: SearchResultItem[] = [];
  const modules: SearchResultItem[] = [];
  const courseMatches: SearchResultItem[] = [];

  courses.forEach((course) => {
    const categoryLabel = CATEGORY_LABELS[course.category];

    if (
      matchesAllTokens(`${course.title} ${course.description} ${categoryLabel}`)
    ) {
      const totalLessons = course.modules.reduce(
        (sum, m) => sum + m.lessons.length,
        0
      );
      courseMatches.push({
        id: `course-${course.id}`,
        type: 'course',
        courseId: course.id,
        lessonId: course.modules[0]?.lessons[0]?.id,
        title: course.title,
        location: categoryLabel,
        meta: `${totalLessons} ${totalLessons === 1 ? 'aula' : 'aulas'} · ${course.duration}`,
      });
    }

    course.modules.forEach((mod) => {
      if (matchesAllTokens(`${mod.title} ${course.title}`)) {
        modules.push({
          id: `module-${course.id}-${mod.id}`,
          type: 'module',
          courseId: course.id,
          lessonId: mod.lessons[0]?.id,
          title: mod.title,
          location: course.title,
          meta: `${mod.lessons.length} ${mod.lessons.length === 1 ? 'aula' : 'aulas'}`,
        });
      }

      mod.lessons.forEach((lesson) => {
        if (
          matchesAllTokens(
            `${lesson.title} ${lesson.channelName || ''} ${mod.title}`
          )
        ) {
          lessons.push({
            id: `lesson-${course.id}-${lesson.id}`,
            type: 'lesson',
            courseId: course.id,
            lessonId: lesson.id,
            title: lesson.title,
            location: `${course.title} · ${mod.title}`,
            meta: lesson.duration,
          });
        }
      });
    });
  });

  return [...lessons, ...modules, ...courseMatches];
}
