import { useState, useMemo, type MouseEvent } from 'react';
import type { Course, CommentItem, RatingItem } from '../types';
import { UI_LABELS } from '../config';
import {
  flattenCourseLessons,
  calculateProgress,
  calculateAverageRating,
} from '../utils';

interface UseVideoProgressOptions {
  authorName?: string;
  authorAvatarUrl?: string;
  authorRank?: string;
  initialLessonId?: string;
  onMilestoneReached?: (event: {
    type: 'lesson' | 'module' | 'course';
    label: string;
    courseId: string;
    lessonId?: string;
  }) => void;
}

export function useVideoProgress(
  course: Course,
  onUpdateCourse: (updatedCourse: Course) => void,
  options: UseVideoProgressOptions = {}
) {
  const { authorName, authorAvatarUrl, authorRank, initialLessonId, onMilestoneReached } =
    options;
  const allLessons = useMemo(() => flattenCourseLessons(course), [course]);

  const resolvedInitialId = useMemo(() => {
    if (
      initialLessonId &&
      allLessons.some((item) => item.lesson.id === initialLessonId)
    ) {
      return initialLessonId;
    }
    return allLessons[0]?.lesson.id || '';
  }, [allLessons, initialLessonId]);

  const [currentLessonId, setCurrentLessonId] = useState<string>(resolvedInitialId);

  const currentIndex = allLessons.findIndex(
    (item) => item.lesson.id === currentLessonId
  );
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const currentItem = allLessons[safeIndex];
  const currentLesson = currentItem?.lesson;
  const currentModuleTitle = currentItem?.moduleTitle || '';
  const prevItem = safeIndex > 0 ? allLessons[safeIndex - 1] : undefined;
  const nextItem =
    safeIndex + 1 < allLessons.length ? allLessons[safeIndex + 1] : undefined;

  const progress = useMemo(() => calculateProgress(allLessons), [allLessons]);

  const checkMilestones = (updatedCourse: Course, lessonId: string) => {
    if (!onMilestoneReached) return;
    const mod = updatedCourse.modules.find((m) =>
      m.lessons.some((l) => l.id === lessonId)
    );
    if (mod && mod.lessons.length > 0 && mod.lessons.every((l) => l.completed)) {
      const courseDone = updatedCourse.modules.every((m) =>
        m.lessons.every((l) => l.completed)
      );
      if (courseDone) {
        onMilestoneReached({
          type: 'course',
          label: updatedCourse.title,
          courseId: updatedCourse.id,
          lessonId,
        });
      } else {
        onMilestoneReached({
          type: 'module',
          label: mod.title,
          courseId: updatedCourse.id,
          lessonId,
        });
      }
    }
  };

  const toggleLessonComplete = (lessonId: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();

    let becameCompleted = false;
    const updatedModules = course.modules.map((mod) => ({
      ...mod,
      lessons: mod.lessons.map((lesson) => {
        if (lesson.id !== lessonId) return lesson;
        becameCompleted = !lesson.completed;
        return { ...lesson, completed: !lesson.completed };
      }),
    }));

    const updatedCourse = { ...course, modules: updatedModules };
    onUpdateCourse(updatedCourse);

    if (becameCompleted) {
      checkMilestones(updatedCourse, lessonId);
    }
  };

  const toggleModuleComplete = (moduleId: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();

    const targetModule = course.modules.find((m) => m.id === moduleId);
    if (!targetModule) return;

    const allDone = targetModule.lessons.every((l) => l.completed);
    const updatedModules = course.modules.map((mod) =>
      mod.id === moduleId
        ? {
            ...mod,
            lessons: mod.lessons.map((lesson) => ({
              ...lesson,
              completed: !allDone,
            })),
          }
        : mod
    );

    const updatedCourse = { ...course, modules: updatedModules };
    onUpdateCourse(updatedCourse);

    if (!allDone && targetModule.lessons[0]) {
      checkMilestones(updatedCourse, targetModule.lessons[0].id);
    }
  };

  const completeAndAdvance = () => {
    if (!currentLesson) return;

    const wasAlreadyDone = Boolean(currentLesson.completed);
    const updatedModules = course.modules.map((mod) => ({
      ...mod,
      lessons: mod.lessons.map((lesson) =>
        lesson.id === currentLesson.id ? { ...lesson, completed: true } : lesson
      ),
    }));

    const updatedCourse = { ...course, modules: updatedModules };
    onUpdateCourse(updatedCourse);

    if (!wasAlreadyDone) {
      checkMilestones(updatedCourse, currentLesson.id);
    }

    if (nextItem) {
      setCurrentLessonId(nextItem.lesson.id);
    }
  };

  const goToPrevLesson = () => {
    if (prevItem) {
      setCurrentLessonId(prevItem.lesson.id);
    }
  };

  const goToNextLesson = () => {
    if (nextItem) {
      setCurrentLessonId(nextItem.lesson.id);
    }
  };

  const addComment = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    const newComment: CommentItem = {
      id: `com-${Date.now()}`,
      userName: authorName?.trim() || UI_LABELS.video.defaultAuthor,
      avatarUrl: authorAvatarUrl,
      rankLabel: authorRank,
      date: UI_LABELS.video.defaultDate,
      content: trimmed,
      likes: 0,
      replies: [],
    };

    onUpdateCourse({
      ...course,
      comments: [newComment, ...(course.comments || [])],
    });
  };

  const addReply = (parentCommentId: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    const reply: CommentItem = {
      id: `rep-${Date.now()}`,
      userName: authorName?.trim() || UI_LABELS.video.defaultAuthor,
      avatarUrl: authorAvatarUrl,
      rankLabel: authorRank,
      date: UI_LABELS.video.defaultDate,
      content: trimmed,
      likes: 0,
    };

    onUpdateCourse({
      ...course,
      comments: (course.comments || []).map((comment) =>
        comment.id === parentCommentId
          ? { ...comment, replies: [...(comment.replies || []), reply] }
          : comment
      ),
    });
  };

  const addReview = (rating: number, comment: string, title?: string) => {
    const trimmed = comment.trim();
    if (!trimmed) return;

    const newReview: RatingItem = {
      id: `rev-${Date.now()}`,
      userName: authorName?.trim() || UI_LABELS.video.defaultAuthor,
      avatarUrl: authorAvatarUrl,
      rankLabel: authorRank,
      title: title?.trim() || undefined,
      rating,
      comment: trimmed,
      date: UI_LABELS.video.defaultDate,
    };

    const updatedReviews = [newReview, ...(course.reviews || [])];
    onUpdateCourse({
      ...course,
      reviews: updatedReviews,
      rating: calculateAverageRating(updatedReviews),
      totalReviews: updatedReviews.length,
    });
  };

  return {
    allLessons,
    currentLessonId,
    setCurrentLessonId,
    currentLesson,
    currentModuleTitle,
    prevLesson: prevItem?.lesson,
    nextLesson: nextItem?.lesson,
    hasPrevLesson: Boolean(prevItem),
    hasNextLesson: Boolean(nextItem),
    progress,
    toggleLessonComplete,
    toggleModuleComplete,
    completeAndAdvance,
    goToPrevLesson,
    goToNextLesson,
    addComment,
    addReply,
    addReview,
  };
}
