import React from 'react';
import { BookOpen, Star } from 'lucide-react';
import type { Course } from '../../types';
import {
  calculateProgress,
  flattenCourseLessons,
  type UserXpSummary,
} from '../../utils';
import { AmanoVectorCover, getAmanoVectorVariant } from '../course';
import { RankProgressPanel } from '../ranking';

interface ProfileOverviewTabProps {
  allCourses: Course[];
  userSummary: UserXpSummary;
  onSelectCourse?: (courseId: string) => void;
}

export const ProfileOverviewTab: React.FC<ProfileOverviewTabProps> = ({
  allCourses,
  userSummary,
  onSelectCourse,
}) => {
  const courseProgress = allCourses.map((course) => {
    const progress = calculateProgress(flattenCourseLessons(course));
    return { course, ...progress };
  });

  const sortedCourses = [...courseProgress].sort(
    (a, b) => b.percent - a.percent || b.completedCount - a.completedCount
  );

  return (
    <div className="space-y-8">
      <RankProgressPanel summary={userSummary} />

      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-[#333846] pb-3">
          <h2 className="font-display text-xl font-bold text-[#f4f4f1]">
            Meus Cursos
          </h2>
          <span className="text-xs text-[#98a1b2] tabular-nums">
            {allCourses.length} cursos disponíveis
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedCourses.map(({ course, completedCount, totalCount, percent }) => {
            const vectorVariant = getAmanoVectorVariant(course.id);
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse?.(course.id)}
                className="group flex items-center gap-4 p-3 rounded-[3px] bg-[#1b1e25] border border-[#333846] hover:border-[#c9a227] transition-colors text-left cursor-pointer"
              >
                <div className="w-16 aspect-[3/4] rounded-[3px] overflow-hidden bg-[#0a0a0c] shrink-0">
                  {vectorVariant ? (
                    <AmanoVectorCover
                      variant={vectorVariant}
                      className="group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <img
                      src={course.imageUrl}
                      alt={course.altText}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <h3 className="font-display text-sm font-bold text-[#f4f4f1] group-hover:text-[#dfba46] leading-snug line-clamp-2 transition-colors">
                    {course.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#98a1b2] tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#dfba46]">
                      <Star
                        className="w-3 h-3 fill-[#c9a227] text-[#c9a227] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{course.rating.toFixed(1).replace('.', ',')}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {completedCount}/{totalCount} aulas
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{course.duration}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="h-1.5 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden">
                      <div
                        className="h-full bg-[#c9a227] transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="block text-[11px] text-[#dfba46] tabular-nums">
                      {percent}% concluído
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
