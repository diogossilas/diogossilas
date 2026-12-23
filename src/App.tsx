import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useCourses, useProfile } from './hooks';
import { HomePage, CoursePage, ProfilePage } from './pages';

export default function App() {
  const {
    courses,
    groupedSections,
    selectedCourse,
    selectedLessonId,
    searchQuery,
    setSearchQuery,
    selectCourse,
    clearSelectedCourse,
    updateCourse,
  } = useCourses();

  const { profile, updateProfile, themePrefs } = useProfile();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [highlightedCourseId, setHighlightedCourseId] = useState<string | null>(null);
  const lastCourseIdRef = useRef<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const nextCourseInGroup = useMemo(() => {
    if (!selectedCourse) return null;
    const groupCourses = courses.filter(
      (c) => c.category === selectedCourse.category
    );
    const idx = groupCourses.findIndex((c) => c.id === selectedCourse.id);
    if (idx >= 0 && idx + 1 < groupCourses.length) {
      return groupCourses[idx + 1];
    }
    return null;
  }, [courses, selectedCourse]);

  const scrollToCourseCard = (courseId: string) => {
    setHighlightedCourseId(courseId);
    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedCourseId(null);
    }, 2200);

    setTimeout(() => {
      const cardEl = document.getElementById(`course-card-${courseId}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      } else {
        document.getElementById('cursos')?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  const navigateHomeAndScroll = (sectionId?: string, returnToCourseCard = false) => {
    const courseToReturn = selectedCourse?.id || lastCourseIdRef.current;
    const wasInCourse = Boolean(selectedCourse);

    setIsProfileOpen(false);
    clearSelectedCourse();

    if (returnToCourseCard && wasInCourse && courseToReturn) {
      scrollToCourseCard(courseToReturn);
      return;
    }

    setTimeout(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleHomeClick = () => {
    navigateHomeAndScroll(undefined, true);
  };

  const handleCoursesClick = () => {
    navigateHomeAndScroll('cursos', true);
  };

  const handleAboutClick = () => {
    navigateHomeAndScroll('sobre', false);
  };

  const handleProfileClick = () => {
    clearSelectedCourse();
    setIsProfileOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCourse = (courseId: string, lessonId?: string) => {
    lastCourseIdRef.current = courseId;
    setIsProfileOpen(false);
    selectCourse(courseId, lessonId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdvanceToNextCourse = () => {
    if (nextCourseInGroup) {
      lastCourseIdRef.current = nextCourseInGroup.id;
      selectCourse(nextCourseInGroup.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (selectedCourse) {
      const courseId = selectedCourse.id;
      clearSelectedCourse();
      scrollToCourseCard(courseId);
    }
  };

  if (isProfileOpen) {
    return (
      <ProfilePage
        profile={profile}
        allCourses={courses}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectSearchResult={handleSelectCourse}
        onSaveProfile={updateProfile}
        onHomeClick={handleHomeClick}
        onCoursesClick={handleCoursesClick}
        onAboutClick={handleAboutClick}
      />
    );
  }

  if (selectedCourse) {
    return (
      <CoursePage
        course={selectedCourse}
        initialLessonId={selectedLessonId}
        allCourses={courses}
        nextCourse={nextCourseInGroup}
        profile={profile}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectSearchResult={handleSelectCourse}
        onHomeClick={handleHomeClick}
        onCoursesClick={handleCoursesClick}
        onAboutClick={handleAboutClick}
        onProfileClick={handleProfileClick}
        onUpdateCourse={updateCourse}
        onAdvanceToNextCourse={handleAdvanceToNextCourse}
      />
    );
  }

  return (
    <HomePage
      allCourses={courses}
      groupedSections={groupedSections}
      profile={profile}
      themePrefs={themePrefs}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      highlightedCourseId={highlightedCourseId}
      onSelectSearchResult={handleSelectCourse}
      onHomeClick={handleHomeClick}
      onCoursesClick={handleCoursesClick}
      onAboutClick={handleAboutClick}
      onProfileClick={handleProfileClick}
      onSelectCourse={handleSelectCourse}
    />
  );
}
