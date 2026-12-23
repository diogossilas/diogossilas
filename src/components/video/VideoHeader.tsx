import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import type { Lesson } from '../../types';
import { UI_LABELS } from '../../config';

interface VideoHeaderProps {
  courseTitle: string;
  lesson?: Lesson;
  onToggleComplete: (lessonId: string) => void;
}

export const VideoHeader: React.FC<VideoHeaderProps> = ({
  courseTitle,
  lesson,
  onToggleComplete,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#d4af37]">
          {courseTitle}
        </h1>
        {lesson && (
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-white font-medium">{lesson.title}</span>
            {lesson.channelName && (
              <>
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="text-white/80">Canal {lesson.channelName}</span>
              </>
            )}
          </div>
        )}
      </div>

      {lesson && (
        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-2 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            lesson.completed
              ? 'bg-[#8c1632] text-white border-[#8c1632] hover:bg-[#a31d3d]'
              : 'bg-black text-white border-white/25 hover:border-[#d4af37]'
          }`}
        >
          {lesson.completed ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>{UI_LABELS.video.completedLesson}</span>
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-white" />
              <span>{UI_LABELS.video.completeLesson}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};
