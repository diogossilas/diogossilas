import React, { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import type { Course } from '../../types';
import { calculateProgress, flattenCourseLessons } from '../../utils';
import { AmanoVectorCover, getAmanoVectorVariant } from './AmanoVectorCover';

interface CourseCardProps {
  course: Course;
  isHighlighted?: boolean;
  onSelectCourse: (course: Course) => void;
  className?: string;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isHighlighted = false,
  onSelectCourse,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const vectorVariant = getAmanoVectorVariant(course.id);

  const { totalCount, completedCount, percent } = useMemo(() => {
    const flattened = flattenCourseLessons(course);
    return calculateProgress(flattened);
  }, [course]);

  const formattedRating = course.rating.toFixed(1).replace('.', ',');

  return (
    <button
      id={`course-card-${course.id}`}
      type="button"
      onClick={() => onSelectCourse(course)}
      className={`group flex flex-col w-full min-w-0 h-full text-left rounded-[3px] overflow-hidden bg-[#1b1e25] border transition-colors duration-200 cursor-pointer scroll-mt-28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] ${
        isHighlighted
          ? 'border-[#c9a227] ring-2 ring-[#c9a227]/60'
          : 'border-[#333846] hover:border-[#c9a227]'
      } ${className}`}
    >
      {/* Capa estritamente na proporção vertical 3:4 */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#0a0a0c] shrink-0">
        {vectorVariant ? (
          <AmanoVectorCover
            variant={vectorVariant}
            className="group-hover:scale-105 transition-transform duration-300"
          />
        ) : !hasError ? (
          <img
            src={course.imageUrl}
            alt={course.altText}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 bg-[#14161c]">
            <span className="font-display text-sm font-bold text-[#c9a227] text-center">
              {course.title}
            </span>
          </div>
        )}
      </div>

      {/* Área de informações essenciais: título, nota, aulas e horas com minutos */}
      <div className="flex-1 flex flex-col justify-between gap-2.5 p-3.5 sm:p-4 bg-[#1b1e25]">
        <h3 className="font-display text-[#f4f4f1] group-hover:text-[#dfba46] font-bold text-sm sm:text-[15px] leading-snug line-clamp-2 transition-colors">
          {course.title}
        </h3>

        <div className="space-y-2 mt-auto">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#c8cdd6] tabular-nums">
            <span className="inline-flex items-center gap-1 font-semibold text-[#dfba46]">
              <Star
                className="w-3.5 h-3.5 fill-[#c9a227] text-[#c9a227] shrink-0"
                aria-hidden="true"
              />
              <span>{formattedRating}</span>
            </span>
            <span aria-hidden="true" className="text-[#6d7688]">
              ·
            </span>
            <span>
              {totalCount} {totalCount === 1 ? 'aula' : 'aulas'}
            </span>
            <span aria-hidden="true" className="text-[#6d7688]">
              ·
            </span>
            <span>{course.duration}</span>
          </div>

          {completedCount > 0 && (
            <div className="space-y-1">
              <div className="h-1 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden">
                <div
                  className="h-full bg-[#c9a227] transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="block text-[11px] text-[#dfba46] tabular-nums">
                {percent}% concluído
              </span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
};
