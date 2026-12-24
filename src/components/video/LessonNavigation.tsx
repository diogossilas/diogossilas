import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Lesson } from '../../types';
import { UI_LABELS } from '../../config';

interface LessonNavigationProps {
  prevLesson?: Lesson;
  nextLesson?: Lesson;
  hasPrevLesson: boolean;
  hasNextLesson: boolean;
  onPrevLesson: () => void;
  onNextLesson: () => void;
}

export const LessonNavigation: React.FC<LessonNavigationProps> = ({
  prevLesson,
  nextLesson,
  hasPrevLesson,
  hasNextLesson,
  onPrevLesson,
  onNextLesson,
}) => {
  return (
    <nav
      aria-label="Navegação entre aulas"
      className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#333846]"
    >
      <button
        type="button"
        onClick={onPrevLesson}
        disabled={!hasPrevLesson}
        title={prevLesson ? prevLesson.title : undefined}
        className="px-4 py-2.5 rounded-[3px] border border-[#333846] bg-[#1b1e25] hover:border-[#c9a227] text-[#f4f4f1] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#333846]"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span>{UI_LABELS.video.prevLesson}</span>
      </button>

      <button
        type="button"
        onClick={onNextLesson}
        disabled={!hasNextLesson}
        title={nextLesson ? nextLesson.title : undefined}
        className="px-4 py-2.5 rounded-[3px] bg-[#7f142b] hover:bg-[#991b36] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#7f142b]"
      >
        <span>{UI_LABELS.video.nextLesson}</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </button>
    </nav>
  );
};
