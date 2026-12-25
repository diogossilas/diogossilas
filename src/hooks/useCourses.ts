import { useState, useEffect, useMemo } from 'react';
import type { Course, CourseSectionConfig } from '../types';
import { INITIAL_COURSES, COURSE_SECTIONS } from '../data';
import { APP_CONFIG } from '../config';
import { readStorage, writeStorage } from '../services';
import { filterCoursesByCategory } from '../utils';

export interface GroupedCourseSection {
  section: CourseSectionConfig;
  courses: Course[];
}

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = readStorage<Course[] | null>(APP_CONFIG.storageKey, null);
    if (!saved || !Array.isArray(saved)) return INITIAL_COURSES;

    const savedMap = new Map(saved.map((c) => [c.id, c]));
    return INITIAL_COURSES.map((fresh) => {
      const stored = savedMap.get(fresh.id);
      if (!stored) return fresh;

      const completedByLessonId = new Map<string, boolean>();
      stored.modules.forEach((mod) => {
        mod.lessons.forEach((lesson) => {
          if (lesson.completed) {
            completedByLessonId.set(lesson.id, true);
          }
        });
      });

      const mergedModules = fresh.modules.map((mod) => ({
        ...mod,
        lessons: mod.lessons.map((lesson) => ({
          ...lesson,
          completed: completedByLessonId.get(lesson.id) ?? Boolean(lesson.completed),
        })),
      }));

      const hasStoredReviews =
        Array.isArray(stored.reviews) && stored.reviews.length > 0;

      return {
        ...fresh,
        modules: mergedModules,
        reviews: hasStoredReviews ? stored.reviews : fresh.reviews,
        comments: Array.isArray(stored.comments) ? stored.comments : fresh.comments,
        rating: hasStoredReviews ? stored.rating : fresh.rating,
        totalReviews: hasStoredReviews ? stored.totalReviews : fresh.totalReviews,
      };
    });
  });

  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(
    undefined
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    writeStorage(APP_CONFIG.storageKey, courses);
  }, [courses]);

  const updateCourse = (updatedCourse: Course) => {
    setCourses((prev) =>
      prev.map((course) => (course.id === updatedCourse.id ? updatedCourse : course))
    );
  };

  const groupedSections: GroupedCourseSection[] = useMemo(
    () =>
      COURSE_SECTIONS.map((section) => ({
        section,
        courses: filterCoursesByCategory(courses, section.category),
      })),
    [courses]
  );

  const selectedCourse = useMemo(
    () => (selectedCourseId ? courses.find((c) => c.id === selectedCourseId) || null : null),
    [courses, selectedCourseId]
  );

  const selectCourse = (id: string, lessonId?: string) => {
    setSelectedCourseId(id);
    setSelectedLessonId(lessonId);
  };

  const clearSelectedCourse = () => {
    setSelectedCourseId(null);
    setSelectedLessonId(undefined);
  };

  return {
    courses,
    groupedSections,
    selectedCourse,
    selectedLessonId,
    searchQuery,
    setSearchQuery,
    selectCourse,
    clearSelectedCourse,
    updateCourse,
  };
}
