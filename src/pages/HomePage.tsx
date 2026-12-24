import React from 'react';
import type { Course, NotificationItem, ThemePreferences, UserProfile } from '../types';
import { HERO_SLIDES } from '../data';
import { Navbar, LogoBanner, AboutSection, Footer } from '../components/layout';
import { CourseCarousel } from '../components/course';

interface HomePageProps {
  allCourses: Course[];
  profile: UserProfile;
  themePrefs: ThemePreferences;
  notifications: NotificationItem[];
  unreadCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  highlightedCourseId?: string | null;
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onHomeClick: () => void;
  onAboutClick: () => void;
  onCoursesClick: () => void;
  onRankingClick: () => void;
  onProfileClick: () => void;
  onSelectCourse: (courseId: string, lessonId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  allCourses,
  profile,
  themePrefs,
  notifications,
  unreadCount,
  searchQuery,
  setSearchQuery,
  highlightedCourseId,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onSelectSearchResult,
  onHomeClick,
  onAboutClick,
  onCoursesClick,
  onRankingClick,
  onProfileClick,
  onSelectCourse,
}) => {
  const [activeSection, setActiveSection] = React.useState<'inicio' | 'sobre' | 'cursos'>(
    'inicio'
  );

  React.useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('sobre');
      const coursesEl = document.getElementById('cursos');
      const scrollY = window.scrollY + 180;

      if (aboutEl && scrollY >= aboutEl.offsetTop) {
        setActiveSection('sobre');
      } else if (coursesEl && scrollY >= coursesEl.offsetTop) {
        setActiveSection('cursos');
      } else {
        setActiveSection('inicio');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen ds-canvas text-[#f4f4f1] flex flex-col">
      <Navbar
        activeView="home"
        activeSection={activeSection}
        profile={profile}
        allCourses={allCourses}
        notifications={notifications}
        unreadCount={unreadCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMarkNotificationRead={onMarkNotificationRead}
        onMarkAllNotificationsRead={onMarkAllNotificationsRead}
        onSelectSearchResult={onSelectSearchResult}
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onCoursesClick={onCoursesClick}
        onRankingClick={onRankingClick}
        onProfileClick={onProfileClick}
      />

      <main className="flex-1">
        {/* Carrossel principal: primeiro slide com cópia da visão geral de Meu Perfil */}
        <LogoBanner
          slides={HERO_SLIDES}
          profile={profile}
          allCourses={allCourses}
          onSelectCourse={(courseId) => onSelectCourse(courseId)}
          onProfileClick={onProfileClick}
        />

        {/* Carrossel contínuo das capas 3:4 dos 7 cursos */}
        <CourseCarousel
          id="cursos"
          courses={allCourses}
          highlightedCourseId={highlightedCourseId}
          onSelectCourse={(course) => onSelectCourse(course.id)}
        />

        <AboutSection themePrefs={themePrefs} />
      </main>

      <Footer
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onCoursesClick={onCoursesClick}
        onRankingClick={onRankingClick}
        onProfileClick={onProfileClick}
      />
    </div>
  );
};
