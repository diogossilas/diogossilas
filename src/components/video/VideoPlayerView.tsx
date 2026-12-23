import React from 'react';
import type { Course } from '../../types';
import { useVideoProgress } from '../../hooks';
import { VideoFrame } from './VideoFrame';
import { VideoHeader } from './VideoHeader';
import { CourseDescription } from './CourseDescription';
import { RatingSection } from './RatingSection';
import { CommentSection } from './CommentSection';
import { LessonSidebar } from './LessonSidebar';

interface VideoPlayerViewProps {
  course: Course;
  initialLessonId?: string;
  nextCourse?: Course | null;
  authorName?: string;
  onUpdateCourse: (updatedCourse: Course) => void;
  onAdvanceToNextCourse: () => void;
}

export const VideoPlayerView: React.FC<VideoPlayerViewProps> = ({
  course,
  initialLessonId,
  nextCourse,
  authorName,
  onUpdateCourse,
  onAdvanceToNextCourse,
}) => {
  const {
    currentLessonId,
    setCurrentLessonId,
    currentLesson,
    hasNextLesson,
    progress,
    toggleLessonComplete,
    toggleModuleComplete,
    completeAndAdvance,
    addComment,
    addReview,
  } = useVideoProgress(course, onUpdateCourse, authorName, initialLessonId);

  const handleCompleteCourseAndNext = () => {
    completeAndAdvance();
    onAdvanceToNextCourse();
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <VideoFrame lesson={currentLesson} />

        <VideoHeader
          courseTitle={course.title}
          lesson={currentLesson}
          onToggleComplete={(id) => toggleLessonComplete(id)}
        />

        <CourseDescription description={course.description} />

        <RatingSection
          rating={course.rating}
          reviews={course.reviews || []}
          onAddReview={addReview}
        />

        <CommentSection
          comments={course.comments || []}
          onAddComment={addComment}
        />
      </div>

      <LessonSidebar
        modules={course.modules}
        currentLessonId={currentLessonId}
        completedCount={progress.completedCount}
        totalCount={progress.totalCount}
        progressPercent={progress.percent}
        hasNextLesson={hasNextLesson}
        nextCourseTitle={nextCourse?.title}
        onSelectLesson={setCurrentLessonId}
        onToggleComplete={toggleLessonComplete}
        onToggleModuleComplete={toggleModuleComplete}
        onCompleteAndAdvance={completeAndAdvance}
        onCompleteCourseAndNext={handleCompleteCourseAndNext}
      />
    </main>
  );
};
