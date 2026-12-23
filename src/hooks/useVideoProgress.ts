import { useState, useMemo, type MouseEvent } from 'react';
import type { Course, CommentItem, RatingItem } from '../types';
import { UI_LABELS } from '../config';
import {
  flattenCourseLessons,
  calculateProgress,
  calculateAverageRating,
} from '../utils';

export function useVideoProgress(
  course: Course,
  onUpdateCourse: (updatedCourse: Course) => void,
  authorName?: string,
  initialLessonId?: string
) {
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
  const nextItem = safeIndex + 1 < allLessons.length ? allLessons[safeIndex + 1] : undefined;

  const progress = useMemo(() => calculateProgress(allLessons), [allLessons]);

  const toggleLessonComplete = (lessonId: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();

    const updatedModules = course.modules.map((mod) => ({
      ...mod,
      lessons: mod.lessons.map((lesson) =>
        lesson.id === lessonId
          ? { ...lesson, completed: !lesson.completed }
          : lesson
      ),
    }));

    onUpdateCourse({ ...course, modules: updatedModules });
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

    onUpdateCourse({ ...course, modules: updatedModules });
  };

  const completeAndAdvance = () => {
    if (!currentLesson) return;

    const updatedModules = course.modules.map((mod) => ({
      ...mod,
      lessons: mod.lessons.map((lesson) =>
        lesson.id === currentLesson.id ? { ...lesson, completed: true } : lesson
      ),
    }));

    onUpdateCourse({ ...course, modules: updatedModules });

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
      date: UI_LABELS.video.defaultDate,
      content: trimmed,
      likes: 0,
    };

    onUpdateCourse({
      ...course,
      comments: [newComment, ...(course.comments || [])],
    });
  };

  const addReview = (rating: number, comment: string) => {
    const trimmed = comment.trim();
    if (!trimmed) return;

    const newReview: RatingItem = {
      id: `rev-${Date.now()}`,
      userName: authorName?.trim() || UI_LABELS.video.defaultAuthor,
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
    nextLesson: nextItem?.lesson,
    hasNextLesson: Boolean(nextItem),
    progress,
    toggleLessonComplete,
    toggleModuleComplete,
    completeAndAdvance,
    addComment,
    addReview,
  };
}
