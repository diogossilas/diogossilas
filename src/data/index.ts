import type { Course } from '../types';
import { LOCAL_COURSES, COURSE_SECTIONS } from './localCourses';
import { YOUTUBE_COURSES } from './youtubeCourses';

export { LOCAL_COURSES, COURSE_SECTIONS } from './localCourses';
export { YOUTUBE_COURSES } from './youtubeCourses';

export const INITIAL_COURSES: Course[] = [
  ...LOCAL_COURSES,
  ...YOUTUBE_COURSES,
];
