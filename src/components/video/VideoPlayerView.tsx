import React, { useEffect } from 'react';
import type { Course } from '../../types';
import { useVideoProgress } from '../../hooks';
import { useVideoPlayer } from '../../context';
import { VideoFrame } from './VideoFrame';
import { VideoHeader } from './VideoHeader';
import { CourseDescription } from './CourseDescription';
import { LessonNavigation } from './LessonNavigation';
import { RatingSection } from './RatingSection';
import { CommentSection } from './CommentSection';
import { LessonSidebar } from './LessonSidebar';

interface VideoPlayerViewProps {
  course: Course;
  initialLessonId?: string;
  nextCourse?: Course | null;
  authorName?: string;
  authorAvatarUrl?: string;
  authorRank?: string;
  onUpdateCourse: (updatedCourse: Course) => void;
  onAdvanceToNextCourse: () => void;
  onMilestoneReached?: (event: {
    type: 'lesson' | 'module' | 'course';
    label: string;
    courseId: string;
    lessonId?: string;
  }) => void;
}

export const VideoPlayerView: React.FC<VideoPlayerViewProps> = ({
  course,
  initialLessonId,
  nextCourse,
  authorName,
  authorAvatarUrl,
  authorRank,
  onUpdateCourse,
  onAdvanceToNextCourse,
  onMilestoneReached,
}) => {
  const {
    currentLessonId,
    setCurrentLessonId,
    currentLesson,
    prevLesson,
    nextLesson,
    hasPrevLesson,
    hasNextLesson,
    progress,
    toggleLessonComplete,
    toggleModuleComplete,
    completeAndAdvance,
    goToPrevLesson,
    goToNextLesson,
    addComment,
    addReply,
    addReview,
  } = useVideoProgress(course, onUpdateCourse, {
    authorName,
    authorAvatarUrl,
    authorRank,
    initialLessonId,
    onMilestoneReached,
  });

  const { setActiveLesson } = useVideoPlayer();

  useEffect(() => {
    if (currentLesson) {
      setActiveLesson(course.id, course.title, currentLesson);
    }
  }, [course.id, course.title, currentLesson, setActiveLesson]);

  const handleCompleteCourseAndNext = () => {
    completeAndAdvance();
    onAdvanceToNextCourse();
  };

  const activeDescription =
    currentLesson?.description || course.description;

  return (
    <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <VideoFrame lesson={currentLesson} />

        <VideoHeader
          courseTitle={course.title}
          courseLanguage={course.language}
          lesson={currentLesson}
          onToggleComplete={(id) => toggleLessonComplete(id)}
        />

        <CourseDescription
          courseTitle={course.title}
          description={activeDescription}
        />

        <LessonNavigation
          prevLesson={prevLesson}
          nextLesson={nextLesson}
          hasPrevLesson={hasPrevLesson}
          hasNextLesson={hasNextLesson}
          onPrevLesson={goToPrevLesson}
          onNextLesson={goToNextLesson}
        />

        {!hasNextLesson && (
          <RatingSection
            rating={course.rating}
            reviews={course.reviews || []}
            currentUserName={authorName}
            currentUserAvatarUrl={authorAvatarUrl}
            onAddReview={addReview}
          />
        )}

        <CommentSection
          comments={course.comments || []}
          currentUserName={authorName}
          currentUserAvatarUrl={authorAvatarUrl}
          onAddComment={addComment}
          onAddReply={addReply}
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
