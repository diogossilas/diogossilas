import { useState, useEffect, useMemo } from 'react';
import type { Course, CourseSectionConfig } from '../types';
import { INITIAL_COURSES, COURSE_SECTIONS } from '../data';
import { APP_CONFIG } from '../config';
import { filterCoursesByCategory } from '../utils';

export interface GroupedCourseSection {
  section: CourseSectionConfig;
  courses: Course[];
}

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem(APP_CONFIG.storageKey);
    if (saved) {
      try {
        return JSON.parse(saved) as Course[];
      } catch {
        return INITIAL_COURSES;
      }
    }
    return INITIAL_COURSES;
  });

  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(
    undefined
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(courses));
  }, [courses]);

  const updateCourse = (updatedCourse: Course) => {
    setCourses((prev) =>
      prev.map((course) => (course.id === updatedCourse.id ? updatedCourse : course))
    );
  };

  // Mantém a página inicial intacta com todos os cursos em suas respectivas seções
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
