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
    const saved = readStorage<Course[]>(APP_CONFIG.storageKey, INITIAL_COURSES);
    const catalogMap = new Map(INITIAL_COURSES.map((c) => [c.id, c]));
    return saved.map((course) => {
      const fresh = catalogMap.get(course.id);
      if (!fresh) return course;
      return {
        ...course,
        imageUrl: fresh.imageUrl,
        heroImageUrl: fresh.heroImageUrl,
        altText: fresh.altText,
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
