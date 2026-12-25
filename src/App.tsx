import React, { Suspense, useState, useMemo, useRef, useEffect } from 'react';
import { useCourses, useProfile, useNotifications } from './hooks';
import { VideoPlayerProvider, useVideoPlayer } from './context';
import { HomePage } from './pages/HomePage';
import { PageLoader } from './components/shared';
import { PersistentVideoHost } from './components/video';

const CoursePage = React.lazy(() => import('./pages/CoursePage'));
const RankingPage = React.lazy(() => import('./pages/RankingPage'));
const ProfilePage = React.lazy(() => import('./pages/ProfilePage'));

function AppContent() {
  const {
    courses,
    selectedCourse,
    selectedLessonId,
    searchQuery,
    setSearchQuery,
    selectCourse,
    clearSelectedCourse,
    updateCourse,
  } = useCourses();

  const { profile, updateProfile, themePrefs } = useProfile();
  const {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const {
    handleLeaveCoursePage,
    prepareForCourseNavigation,
    prepareForRedock,
  } = useVideoPlayer();

  const [activeOverlayPage, setActiveOverlayPage] = useState<
    'none' | 'ranking' | 'profile'
  >('none');
  const [highlightedCourseId, setHighlightedCourseId] = useState<string | null>(
    null
  );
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
    const idx = courses.findIndex((c) => c.id === selectedCourse.id);
    if (idx >= 0 && idx + 1 < courses.length) {
      return courses[idx + 1];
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

    if (wasInCourse) {
      handleLeaveCoursePage();
    }

    setActiveOverlayPage('none');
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
    navigateHomeAndScroll(undefined, false);
  };

  const handleAboutClick = () => {
    navigateHomeAndScroll('sobre', false);
  };

  const handleCoursesClick = () => {
    navigateHomeAndScroll('cursos', true);
  };

  const handleRankingClick = () => {
    if (selectedCourse) {
      handleLeaveCoursePage();
    }
    clearSelectedCourse();
    setActiveOverlayPage('ranking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileClick = () => {
    if (selectedCourse) {
      handleLeaveCoursePage();
    }
    clearSelectedCourse();
    setActiveOverlayPage('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCourse = (courseId: string, lessonId?: string) => {
    prepareForCourseNavigation();
    lastCourseIdRef.current = courseId;
    setActiveOverlayPage('none');
    selectCourse(courseId, lessonId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToFloatingLesson = (courseId: string, lessonId: string) => {
    prepareForRedock();
    lastCourseIdRef.current = courseId;
    setActiveOverlayPage('none');
    selectCourse(courseId, lessonId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdvanceToNextCourse = () => {
    prepareForCourseNavigation();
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

  const handleMilestoneReached = (event: {
    type: 'lesson' | 'module' | 'course';
    label: string;
    courseId: string;
    lessonId?: string;
  }) => {
    if (event.type === 'course') {
      addNotification({
        title: `Curso concluído: +500 XP`,
        description: `Você finalizou todas as aulas de "${event.label}".`,
        kind: 'achievement',
        courseId: event.courseId,
        lessonId: event.lessonId,
      });
    } else if (event.type === 'module') {
      addNotification({
        title: `Módulo finalizado: +150 XP`,
        description: `Conquista desbloqueada ao concluir "${event.label}".`,
        kind: 'achievement',
        courseId: event.courseId,
        lessonId: event.lessonId,
      });
    }
  };

  let activeView: React.ReactNode;

  if (activeOverlayPage === 'ranking') {
    activeView = (
      <Suspense fallback={<PageLoader label="Carregando página" />}>
        <RankingPage
          profile={profile}
          allCourses={courses}
          notifications={notifications}
          unreadCount={unreadCount}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMarkNotificationRead={markAsRead}
          onMarkAllNotificationsRead={markAllAsRead}
          onSelectSearchResult={handleSelectCourse}
          onHomeClick={handleHomeClick}
          onAboutClick={handleAboutClick}
          onCoursesClick={handleCoursesClick}
          onProfileClick={handleProfileClick}
        />
      </Suspense>
    );
  } else if (activeOverlayPage === 'profile') {
    activeView = (
      <Suspense fallback={<PageLoader label="Carregando página" />}>
        <ProfilePage
          profile={profile}
          allCourses={courses}
          notifications={notifications}
          unreadCount={unreadCount}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMarkNotificationRead={markAsRead}
          onMarkAllNotificationsRead={markAllAsRead}
          onSelectSearchResult={handleSelectCourse}
          onSelectCourse={handleSelectCourse}
          onSaveProfile={updateProfile}
          onHomeClick={handleHomeClick}
          onAboutClick={handleAboutClick}
          onCoursesClick={handleCoursesClick}
          onRankingClick={handleRankingClick}
        />
      </Suspense>
    );
  } else if (selectedCourse) {
    activeView = (
      <Suspense fallback={<PageLoader label="Carregando página" />}>
        <CoursePage
          course={selectedCourse}
          initialLessonId={selectedLessonId}
          allCourses={courses}
          nextCourse={nextCourseInGroup}
          profile={profile}
          notifications={notifications}
          unreadCount={unreadCount}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMarkNotificationRead={markAsRead}
          onMarkAllNotificationsRead={markAllAsRead}
          onSelectSearchResult={handleSelectCourse}
          onHomeClick={handleHomeClick}
          onAboutClick={handleAboutClick}
          onCoursesClick={handleCoursesClick}
          onRankingClick={handleRankingClick}
          onProfileClick={handleProfileClick}
          onUpdateCourse={updateCourse}
          onAdvanceToNextCourse={handleAdvanceToNextCourse}
          onMilestoneReached={handleMilestoneReached}
        />
      </Suspense>
    );
  } else {
    activeView = (
      <HomePage
        allCourses={courses}
        profile={profile}
        themePrefs={themePrefs}
        notifications={notifications}
        unreadCount={unreadCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        highlightedCourseId={highlightedCourseId}
        onMarkNotificationRead={markAsRead}
        onMarkAllNotificationsRead={markAllAsRead}
        onSelectSearchResult={handleSelectCourse}
        onHomeClick={handleHomeClick}
        onAboutClick={handleAboutClick}
        onCoursesClick={handleCoursesClick}
        onRankingClick={handleRankingClick}
        onProfileClick={handleProfileClick}
        onSelectCourse={handleSelectCourse}
      />
    );
  }

  return (
    <>
      {activeView}
      <PersistentVideoHost onReturnToLesson={handleReturnToFloatingLesson} />
    </>
  );
}

export default function App() {
  return (
    <VideoPlayerProvider>
      <AppContent />
    </VideoPlayerProvider>
  );
}
