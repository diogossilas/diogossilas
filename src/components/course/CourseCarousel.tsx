import React from 'react';
import type { Course } from '../../types';
import { UI_LABELS } from '../../config';
import { CourseCard } from './CourseCard';

interface CourseCarouselProps {
  id?: string;
  courses: Course[];
  highlightedCourseId?: string | null;
  onSelectCourse: (course: Course) => void;
}

export const CourseCarousel: React.FC<CourseCarouselProps> = ({
  id = 'cursos',
  courses,
  highlightedCourseId,
  onSelectCourse,
}) => {
  if (courses.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className="w-full py-12 sm:py-16 bg-[#0a0a0c] scroll-mt-[76px]"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="flex items-baseline justify-start gap-4 border-b border-[#333846] pb-4 text-left">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#f4f4f1]">
            {UI_LABELS.home.coursesSectionTitle}
          </h2>
          <span className="text-xs font-medium text-[#c9a227] tabular-nums">
            {courses.length} cursos
          </span>
        </div>

        {/* Grade responsiva centralizada dentro do bloco com margens laterais simétricas */}
        <div className="py-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isHighlighted={highlightedCourseId === course.id}
              onSelectCourse={onSelectCourse}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
