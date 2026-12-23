import React from 'react';
import type { Course, UserProfile } from '../types';
import { Navbar, Footer } from '../components/layout';
import { VideoPlayerView } from '../components/video';

interface CoursePageProps {
  course: Course;
  initialLessonId?: string;
  allCourses: Course[];
  nextCourse?: Course | null;
  profile: UserProfile;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onHomeClick: () => void;
  onCoursesClick: () => void;
  onAboutClick: () => void;
  onProfileClick: () => void;
  onUpdateCourse: (updatedCourse: Course) => void;
  onAdvanceToNextCourse: () => void;
}

export const CoursePage: React.FC<CoursePageProps> = ({
  course,
  initialLessonId,
  allCourses,
  nextCourse,
  profile,
  searchQuery,
  setSearchQuery,
  onSelectSearchResult,
  onHomeClick,
  onCoursesClick,
  onAboutClick,
  onProfileClick,
  onUpdateCourse,
  onAdvanceToNextCourse,
}) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar
        activeView="course"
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

      <VideoPlayerView
        key={`${course.id}-${initialLessonId || 'first'}`}
        course={course}
        initialLessonId={initialLessonId}
        nextCourse={nextCourse}
        authorName={profile.name}
        onUpdateCourse={onUpdateCourse}
        onAdvanceToNextCourse={onAdvanceToNextCourse}
      />

      <Footer
        onHomeClick={onHomeClick}
        onCoursesClick={onCoursesClick}
        onAboutClick={onAboutClick}
        onProfileClick={onProfileClick}
      />
    </div>
  );
};
