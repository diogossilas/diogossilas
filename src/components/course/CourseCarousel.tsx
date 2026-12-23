import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Course } from '../../types';
import { UI_LABELS } from '../../config';
import { useCarousel } from '../../hooks';
import { CourseCard } from './CourseCard';

interface CourseCarouselProps {
  id?: string;
  title: string;
  subtitle?: string;
  courses: Course[];
  highlightedCourseId?: string | null;
  onSelectCourse: (course: Course) => void;
}

export const CourseCarousel: React.FC<CourseCarouselProps> = ({
  id,
  title,
  subtitle,
  courses,
  highlightedCourseId,
  onSelectCourse,
}) => {
  const { scrollRef, scrollLeft, scrollRight } = useCarousel();

  if (courses.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className="relative w-full py-10 sm:py-12 scroll-mt-16 overflow-hidden border-b border-white/[0.06]"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-white text-balance">
                {title}
              </h2>
              <span className="text-xs text-zinc-500 tabular-nums pt-1">
                {courses.length}
              </span>
            </div>
            {subtitle && (
              <p className="text-sm text-zinc-400 max-w-2xl">{subtitle}</p>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label={UI_LABELS.home.carouselPrev}
              className="w-8 h-8 rounded-md flex items-center justify-center bg-white/[0.05] border border-white/15 hover:border-white/50 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label={UI_LABELS.home.carouselNext}
              className="w-8 h-8 rounded-md flex items-center justify-center bg-white/[0.05] border border-white/15 hover:border-white/50 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="w-full flex items-stretch gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pt-1 pb-2"
        >
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex-shrink-0 w-[220px] sm:w-[245px] lg:w-[265px] snap-start"
            >
              <CourseCard
                course={course}
                isHighlighted={highlightedCourseId === course.id}
                onSelectCourse={onSelectCourse}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
