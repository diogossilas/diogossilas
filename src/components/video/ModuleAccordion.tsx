import React, { type MouseEvent } from 'react';
import { Check, CheckCircle2, Circle, ChevronDown, ChevronUp, Play, Clock } from 'lucide-react';
import type { Module } from '../../types';

interface ModuleAccordionProps {
  module: Module;
  isOpen: boolean;
  onToggleOpen: () => void;
  currentLessonId: string;
  isFirstModule: boolean;
  isLastModule: boolean;
  prevModuleLastCompleted: boolean;
  nextModuleFirstCompleted: boolean;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string, e: MouseEvent) => void;
  onToggleModuleComplete: (moduleId: string, e: MouseEvent) => void;
}

export const ModuleAccordion: React.FC<ModuleAccordionProps> = ({
  module,
  isOpen,
  onToggleOpen,
  currentLessonId,
  isFirstModule,
  isLastModule,
  prevModuleLastCompleted,
  nextModuleFirstCompleted,
  onSelectLesson,
  onToggleComplete,
  onToggleModuleComplete,
}) => {
  const completedCount = module.lessons.filter((l) => l.completed).length;
  const totalCount = module.lessons.length;
  const isModuleDone = totalCount > 0 && completedCount === totalCount;

  return (
    <div className="border border-white/12 rounded-md overflow-hidden bg-black/50">
      <div
        role="button"
        tabIndex={0}
        onClick={onToggleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleOpen();
          }
        }}
        className="w-full px-3.5 py-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-2 cursor-pointer select-none"
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={(e) => onToggleModuleComplete(module.id, e)}
            aria-label={
              isModuleDone ? 'Desmarcar módulo' : 'Concluir módulo inteiro'
            }
            title={isModuleDone ? 'Módulo concluído' : 'Marcar módulo como concluído'}
            className="shrink-0 cursor-pointer"
          >
            {isModuleDone ? (
              <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
            ) : (
              <Circle className="w-4 h-4 text-white/50 hover:text-white" />
            )}
          </button>
          <span className="text-xs font-semibold text-white truncate">
            {module.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11px] text-white/70 tabular-nums">
            {completedCount}/{totalCount}
          </span>
          {isOpen ? (
            <ChevronUp className="w-3.5 h-3.5 text-white/60" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-white/60" />
          )}
        </div>
      </div>

      {isOpen && (
        <div className="py-1">
          {module.lessons.map((lesson, idx) => {
            const isCurrent = lesson.id === currentLessonId;
            const isFirst = idx === 0;
            const isLast = idx === module.lessons.length - 1;

            const showTopLine = !(isFirstModule && isFirst);
            const showBottomLine = !(isLastModule && isLast);

            const prevCompleted = isFirst
              ? prevModuleLastCompleted
              : Boolean(module.lessons[idx - 1]?.completed);
            const nextCompleted = isLast
              ? nextModuleFirstCompleted
              : Boolean(module.lessons[idx + 1]?.completed);

            return (
              <div
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={`relative px-3.5 py-2.5 flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                  isCurrent ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden min-w-0">
                  {/* Nó circular conectado continuamente como uma corrente */}
                  <div className="relative self-stretch w-5 flex items-center justify-center shrink-0">
                    {showTopLine && (
                      <span
                        aria-hidden="true"
                        className={`absolute -top-2.5 bottom-1/2 left-1/2 -translate-x-1/2 w-[1.5px] transition-colors ${
                          prevCompleted && lesson.completed
                            ? 'bg-[#d4af37]'
                            : 'bg-white/25'
                        }`}
                      />
                    )}
                    {showBottomLine && (
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 -bottom-2.5 left-1/2 -translate-x-1/2 w-[1.5px] transition-colors ${
                          lesson.completed && nextCompleted
                            ? 'bg-[#d4af37]'
                            : 'bg-white/25'
                        }`}
                      />
                    )}
                    <button
                      type="button"
                      onClick={(e) => onToggleComplete(lesson.id, e)}
                      aria-label={lesson.completed ? 'Desmarcar aula' : 'Concluir aula'}
                      className={`relative z-10 w-4 h-4 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        lesson.completed
                          ? 'bg-[#d4af37] text-black border border-[#d4af37]'
                          : isCurrent
                            ? 'bg-[#0c0c10] border-2 border-[#d4af37]'
                            : 'bg-[#0c0c10] border-[1.5px] border-white/50 hover:border-white'
                      }`}
                    >
                      {lesson.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </button>
                  </div>

                  <div className="overflow-hidden min-w-0 py-0.5">
                    <span
                      className={`text-xs block truncate ${
                        isCurrent ? 'text-white font-semibold' : 'text-white/90'
                      }`}
                    >
                      {lesson.title}
                    </span>
                    <span className="text-[11px] text-white/65 flex items-center gap-1 tabular-nums mt-0.5">
                      <Clock className="w-3 h-3 text-white/50" /> {lesson.duration}
                    </span>
                  </div>
                </div>

                <Play
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isCurrent ? 'text-[#d4af37] fill-[#d4af37]' : 'text-white/30'
                  }`}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
