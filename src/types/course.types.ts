export type CourseCategory =
  | 'empreendedorismo'
  | 'obsidian'
  | 'aeroespacial'
  | 'relacoes-internacionais'
  | 'audiovisual-ia'
  | 'inteligencia-artificial'
  | 'astropolitica'
  | 'arquitetura-cad'
  | 'tickle-your-brain';

export interface CourseSectionConfig {
  id: string;
  category: CourseCategory;
  title: string;
  subtitle: string;
}

export interface HeroSlide {
  id: string;
  courseId: string;
  kind?: 'profile-overview' | 'course';
  title: string;
  imageUrl: string;
  altText: string;
}

export type AppView = 'home' | 'course' | 'ranking' | 'profile';

export type PaletteColorKey = 'white' | 'black' | 'charcoal' | 'bordeaux' | 'royal' | 'gold';

export interface ThemePreferences {
  titleColor: PaletteColorKey;
  courseColor: PaletteColorKey;
}

export interface UserProfile {
  name: string;
  email: string;
  address: string;
  bio: string;
  avatarUrl: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeLabel: string;
  kind?: 'module' | 'achievement' | 'ranking' | 'system';
  courseId?: string;
  lessonId?: string;
  read: boolean;
}

export interface MilitaryRank {
  level: number;
  title: string;
  army: string;
  navy: string;
  airForce: string;
  minXp: number;
  accentHex: string;
}

export interface RankingMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  focusTrack: string;
  completedLessons: number;
  completedModules: number;
  completedCourses: number;
  studyHours: number;
  streakDays: number;
  xp: number;
  isCurrentUser?: boolean;
}

export interface ResourceMaterial {
  id: string;
  title: string;
  type: 'PDF' | 'Artigo' | 'Documentação';
  source: string;
  url: string;
  description: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  language?: 'PT-BR' | 'EN' | 'PT-BR / EN';
  description?: string;
  channelName?: string;
  materials?: ResourceMaterial[];
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  coverVariant?: string;
  isBonus?: boolean;
  lessons: Lesson[];
}

export interface CommentItem {
  id: string;
  userName: string;
  avatarUrl?: string;
  rankLabel?: string;
  date: string;
  content: string;
  likes: number;
  replies?: CommentItem[];
}

export interface RatingItem {
  id: string;
  userName: string;
  avatarUrl?: string;
  rankLabel?: string;
  title?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FlattenedLesson {
  lesson: Lesson;
  moduleId: string;
  moduleTitle: string;
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  language: 'PT-BR' | 'EN' | 'PT-BR / EN';
  imageUrl: string;
  heroImageUrl?: string;
  altText: string;
  duration: string;
  rating: number;
  totalReviews: number;
  description: string;
  resources: ResourceMaterial[];
  modules: Module[];
  reviews: RatingItem[];
  comments: CommentItem[];
}
