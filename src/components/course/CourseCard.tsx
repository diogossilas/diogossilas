import React from 'react';
import { Star } from 'lucide-react';
import type { Course } from '../../types';

interface CourseCardProps {
  course: Course;
  isHighlighted?: boolean;
  onSelectCourse: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isHighlighted = false,
  onSelectCourse,
}) => {
  const lessonCount = course.modules.reduce(
    (sum, mod) => sum + mod.lessons.length,
    0
  );

  return (
    <button
      id={`course-card-${course.id}`}
      type="button"
      onClick={() => onSelectCourse(course)}
      className={`group relative w-full aspect-[3/4] text-left flex flex-col justify-between rounded-xl overflow-hidden bg-black border transition-all duration-300 cursor-pointer hover:-translate-y-0.5 scroll-mt-28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
        isHighlighted
          ? 'border-[#d4af37] ring-2 ring-[#d4af37]/50'
          : 'border-white/25 hover:border-white/65'
      }`}
    >
      {/* Imagem da capa ocupando todo o cartão 3:4 */}
      <img
        src={course.imageUrl}
        alt={course.altText}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />

      {/* Sobreposição transparente suave para leitura limpa dos textos em primeiro plano */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/40 to-black/25"
      />

      {/* Parte superior: nome do canal + avaliação em dourado */}
      <div className="relative z-10 p-4 flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-white/85 truncate">
          Canal Diogo Silas
        </span>
        <span className="inline-flex items-center gap-1 text-[#d4af37] font-semibold tabular-nums shrink-0">
          <Star className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
          {course.rating.toFixed(1)}
        </span>
      </div>

      {/* Parte inferior: título em branco e informações compactas */}
      <div className="relative z-10 p-4 space-y-2">
        <h3 className="font-display text-white font-bold text-base sm:text-[17px] leading-snug line-clamp-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {course.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-white/75 tabular-nums">
          <span>
            {lessonCount} {lessonCount === 1 ? 'vídeo' : 'vídeos'}
          </span>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <span>{course.duration}</span>
        </div>
      </div>
    </button>
  );
};
