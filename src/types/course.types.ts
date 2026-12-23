export type CourseCategory =
  | 'tecnologia'
  | 'desenvolvimento'
  | 'filosofia'
  | 'cultura';

export interface CourseSectionConfig {
  id: string;
  category: CourseCategory;
  title: string;
  subtitle: string;
}

export type AppView = 'home' | 'course' | 'profile';

export type PaletteColorKey = 'white' | 'black' | 'bordeaux' | 'royal' | 'gold';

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

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  channelName?: string;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface CommentItem {
  id: string;
  userName: string;
  date: string;
  content: string;
  likes: number;
}

export interface RatingItem {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FlattenedLesson {
  lesson: Lesson;
  moduleTitle: string;
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  imageUrl: string;
  altText: string;
  duration: string;
  rating: number;
  totalReviews: number;
  description: string;
  modules: Module[];
  reviews: RatingItem[];
  comments: CommentItem[];
}
