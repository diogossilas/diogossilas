import React from 'react';
import type { Course, NotificationItem, UserProfile } from '../types';
import { calculateUserXpSummary } from '../utils';
import { Navbar, Footer } from '../components/layout';
import { VideoPlayerView } from '../components/video';

interface CoursePageProps {
  course: Course;
  initialLessonId?: string;
  allCourses: Course[];
  nextCourse?: Course | null;
  profile: UserProfile;
  notifications: NotificationItem[];
  unreadCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onHomeClick: () => void;
  onAboutClick: () => void;
  onCoursesClick: () => void;
  onRankingClick: () => void;
  onProfileClick: () => void;
  onUpdateCourse: (updatedCourse: Course) => void;
  onAdvanceToNextCourse: () => void;
  onMilestoneReached?: (event: {
    type: 'lesson' | 'module' | 'course';
    label: string;
    courseId: string;
    lessonId?: string;
  }) => void;
}

export const CoursePage: React.FC<CoursePageProps> = ({
  course,
  initialLessonId,
  allCourses,
  nextCourse,
  profile,
  notifications,
  unreadCount,
  searchQuery,
  setSearchQuery,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onSelectSearchResult,
  onHomeClick,
  onAboutClick,
  onCoursesClick,
  onRankingClick,
  onProfileClick,
  onUpdateCourse,
  onAdvanceToNextCourse,
  onMilestoneReached,
}) => {
  const xpSummary = calculateUserXpSummary(allCourses);

  return (
    <div className="min-h-screen ds-canvas text-[#f4f4f1] flex flex-col">
      <Navbar
        activeView="course"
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

      <VideoPlayerView
        key={`${course.id}-${initialLessonId || 'first'}`}
        course={course}
        initialLessonId={initialLessonId}
        nextCourse={nextCourse}
        authorName={profile.name}
        authorAvatarUrl={profile.avatarUrl}
        authorRank={xpSummary.currentRank.title}
        onUpdateCourse={onUpdateCourse}
        onAdvanceToNextCourse={onAdvanceToNextCourse}
        onMilestoneReached={onMilestoneReached}
      />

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

export default CoursePage;
