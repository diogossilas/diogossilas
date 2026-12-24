import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import type { Lesson } from '../../types';
import { UI_LABELS } from '../../config';

interface VideoHeaderProps {
  courseTitle: string;
  lesson?: Lesson;
  courseLanguage: string;
  onToggleComplete: (lessonId: string) => void;
}

export const VideoHeader: React.FC<VideoHeaderProps> = ({
  courseTitle,
  lesson,
  courseLanguage,
  onToggleComplete,
}) => {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#333846]">
      <div className="min-w-0 flex-1 space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f1] text-balance">
          {lesson?.title || courseTitle}
        </h1>
        {lesson && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#c8cdd6]">
            {lesson.channelName && (
              <>
                <span className="text-[#dfba46] font-medium">
                  {lesson.channelName}
                </span>
                <span aria-hidden="true" className="text-[#6d7688]">
                  ·
                </span>
              </>
            )}
            <span className="tabular-nums">{lesson.duration}</span>
            <span aria-hidden="true" className="text-[#6d7688]">
              ·
            </span>
            <span>{lesson.language || courseLanguage}</span>
          </div>
        )}
      </div>

      {lesson && (
        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`px-4 py-2 rounded-[3px] text-xs font-semibold flex items-center gap-2 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            lesson.completed
              ? 'bg-[#7f142b] text-white border-[#c9a227] hover:bg-[#991b36]'
              : 'bg-[#1b1e25] text-[#f4f4f1] border-[#333846] hover:border-[#c9a227]'
          }`}
        >
          {lesson.completed ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#dfba46]" />
              <span>{UI_LABELS.video.completedLesson}</span>
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-[#f4f4f1]" />
              <span>{UI_LABELS.video.completeLesson}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};
