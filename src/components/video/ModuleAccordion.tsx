import React, { type MouseEvent } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import type { Module } from '../../types';
import { UI_LABELS } from '../../config';

interface ModuleAccordionProps {
  module: Module;
  isOpen: boolean;
  onToggleOpen: () => void;
  currentLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string, e: MouseEvent) => void;
  onToggleModuleComplete: (moduleId: string, e: MouseEvent) => void;
}

export const ModuleAccordion: React.FC<ModuleAccordionProps> = ({
  module,
  isOpen,
  onToggleOpen,
  currentLessonId,
  onSelectLesson,
  onToggleComplete,
  onToggleModuleComplete,
}) => {
  const completedCount = module.lessons.filter((l) => l.completed).length;
  const totalCount = module.lessons.length;
  const isModuleDone = totalCount > 0 && completedCount === totalCount;
  const hasLessons = totalCount > 0;
  const showTimeline = isOpen && hasLessons;
  const firstLessonCompleted = Boolean(module.lessons[0]?.completed);

  return (
    <div
      className={`border rounded-[3px] bg-[#14161c] p-4 ${
        module.isBonus ? 'border-[#c9a227]/60' : 'border-[#333846]'
      }`}
    >
      <div className="flex items-stretch justify-between gap-2">
        <div className="flex items-stretch gap-3 min-w-0 flex-1">
          <div className="w-6 shrink-0 flex flex-col items-center">
            <button
              type="button"
              onClick={(e) => onToggleModuleComplete(module.id, e)}
              aria-label={
                isModuleDone ? 'Desmarcar módulo' : 'Concluir módulo inteiro'
              }
              className={`relative z-10 w-6 h-6 rounded-[2px] border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                isModuleDone
                  ? 'border-[#c9a227] bg-[#c9a227] text-[#0a0a0c]'
                  : 'border-[#c9a227] bg-[#14161c] hover:bg-[#252933]'
              }`}
            >
              {isModuleDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </button>

            {showTimeline && (
              <span
                aria-hidden="true"
                className={`w-[2px] flex-1 min-h-3 transition-colors ${
                  isModuleDone || firstLessonCompleted
                    ? 'bg-[#c9a227]'
                    : 'bg-[#333846]'
                }`}
              />
            )}
          </div>

          <button
            type="button"
            onClick={onToggleOpen}
            className={`min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a227] rounded-[3px] ${
              showTimeline ? 'pb-3' : ''
            }`}
          >
            <h3 className="text-[13px] font-semibold text-[#f4f4f1] leading-snug">
              {module.title}
            </h3>
            <p className="text-xs text-[#98a1b2] tabular-nums mt-0.5">
              {completedCount}/{totalCount} {totalCount === 1 ? 'aula' : 'aulas'}
              {module.isBonus ? ' · Bônus' : ''}
            </p>
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleOpen}
          aria-label={
            isOpen
              ? UI_LABELS.video.collapseModule
              : UI_LABELS.video.expandModule
          }
          className="self-start p-1 rounded-[3px] text-[#98a1b2] hover:text-white hover:bg-[#252933] transition-colors shrink-0 cursor-pointer"
        >
          {isOpen ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
      </div>

      {showTimeline && (
        <div>
          {module.lessons.map((lesson, idx) => {
            const isCurrent = lesson.id === currentLessonId;
            const isFirst = idx === 0;
            const isLast = idx === module.lessons.length - 1;
            const prevCompleted = isFirst
              ? isModuleDone || lesson.completed
              : Boolean(module.lessons[idx - 1]?.completed);
            const nextCompleted = isLast
              ? false
              : Boolean(module.lessons[idx + 1]?.completed);

            return (
              <div key={lesson.id} className="flex items-stretch gap-3 group">
                <div className="relative w-6 shrink-0 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-1/2 left-1/2 -translate-x-1/2 w-[2px] ${
                      prevCompleted && lesson.completed
                        ? 'bg-[#c9a227]'
                        : 'bg-[#333846]'
                    }`}
                  />
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 bottom-0 left-1/2 -translate-x-1/2 w-[2px] ${
                        lesson.completed && nextCompleted
                          ? 'bg-[#c9a227]'
                          : 'bg-[#333846]'
                      }`}
                    />
                  )}

                  <button
                    type="button"
                    onClick={(e) => onToggleComplete(lesson.id, e)}
                    aria-label={
                      lesson.completed ? 'Desmarcar aula' : 'Concluir aula'
                    }
                    className="relative z-10 w-6 h-6 flex items-center justify-center cursor-pointer rounded-[2px]"
                  >
                    {lesson.completed && isCurrent ? (
                      <span className="w-4 h-4 rounded-[2px] bg-[#c9a227] text-[#0a0a0c] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    ) : lesson.completed ? (
                      <span className="w-4 h-4 rounded-[2px] bg-[#14161c] flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-[#c9a227] stroke-[3]" />
                      </span>
                    ) : isCurrent ? (
                      <span className="w-3.5 h-3.5 rounded-[2px] bg-[#14161c] border-2 border-[#c9a227] flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-[2px] bg-[#c9a227]" />
                      </span>
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-[2px] bg-[#14161c] border border-[#6d7688] group-hover:border-white" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className="flex-1 min-w-0 py-2 text-left cursor-pointer rounded-[3px]"
                >
                  <span
                    className={`block text-[13px] leading-snug transition-colors ${
                      isCurrent
                        ? 'text-[#dfba46] font-semibold'
                        : lesson.completed
                          ? 'text-[#f4f4f1] group-hover:text-white'
                          : 'text-[#c8cdd6] group-hover:text-white'
                    }`}
                  >
                    {lesson.title}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
