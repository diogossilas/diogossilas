import React, { useState, useEffect } from 'react';
import type { Course, ThemePreferences, UserProfile } from '../types';
import type { GroupedCourseSection } from '../hooks/useCourses';
import {
  Navbar,
  Footer,
  LogoBanner,
  AboutSection,
} from '../components/layout';
import { CourseCarousel } from '../components/course';

interface HomePageProps {
  allCourses: Course[];
  groupedSections: GroupedCourseSection[];
  profile: UserProfile;
  themePrefs: ThemePreferences;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  highlightedCourseId?: string | null;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onHomeClick: () => void;
  onCoursesClick: () => void;
  onAboutClick: () => void;
  onProfileClick: () => void;
  onSelectCourse: (courseId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  allCourses,
  groupedSections,
  profile,
  themePrefs,
  searchQuery,
  setSearchQuery,
  highlightedCourseId,
  onSelectSearchResult,
  onHomeClick,
  onCoursesClick,
  onAboutClick,
  onProfileClick,
  onSelectCourse,
}) => {
  const [activeSection, setActiveSection] = useState<'inicio' | 'cursos' | 'sobre'>(
    'inicio'
  );

  useEffect(() => {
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
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar
        activeView="home"
        activeSection={activeSection}
        profile={profile}
        allCourses={allCourses}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectSearchResult={onSelectSearchResult}
        onHomeClick={onHomeClick}
        onCoursesClick={onCoursesClick}
        onAboutClick={onAboutClick}
        onProfileClick={onProfileClick}
      />

      <main className="flex-1">
        <LogoBanner courseColor="black" />

        <div id="cursos" className="scroll-mt-16">
          {groupedSections.map((group) => (
            <CourseCarousel
              key={group.section.id}
              id={group.section.id}
              title={group.section.title}
              subtitle={group.section.subtitle}
              courses={group.courses}
              highlightedCourseId={highlightedCourseId}
              onSelectCourse={(course) => onSelectCourse(course.id)}
            />
          ))}
        </div>

        <AboutSection themePrefs={themePrefs} />
      </main>

      <Footer
        onHomeClick={onHomeClick}
        onCoursesClick={onCoursesClick}
        onAboutClick={onAboutClick}
        onProfileClick={onProfileClick}
      />
    </div>
  );
};
