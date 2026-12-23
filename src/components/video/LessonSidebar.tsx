import React, { useState, type MouseEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Module } from '../../types';
import { ProgressBar } from './ProgressBar';
import { ModuleAccordion } from './ModuleAccordion';

interface LessonSidebarProps {
  modules: Module[];
  currentLessonId: string;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  hasNextLesson: boolean;
  nextCourseTitle?: string;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string, e: MouseEvent) => void;
  onToggleModuleComplete: (moduleId: string, e: MouseEvent) => void;
  onCompleteAndAdvance: () => void;
  onCompleteCourseAndNext: () => void;
}

export const LessonSidebar: React.FC<LessonSidebarProps> = ({
  modules,
  currentLessonId,
  completedCount,
  totalCount,
  progressPercent,
  hasNextLesson,
  nextCourseTitle,
  onSelectLesson,
  onToggleComplete,
  onToggleModuleComplete,
  onCompleteAndAdvance,
  onCompleteCourseAndNext,
}) => {
  // Todos os módulos iniciam sempre abertos por padrão
  const [openModuleIds, setOpenModuleIds] = useState<Record<string, boolean>>(() =>
    modules.reduce<Record<string, boolean>>((acc, mod) => {
      acc[mod.id] = true;
      return acc;
    }, {})
  );

  const isAnyOpen = modules.some((mod) => openModuleIds[mod.id] !== false);

  const handleToggleModule = (moduleId: string) => {
    setOpenModuleIds((prev) => ({
      ...prev,
      [moduleId]: prev[moduleId] === false ? true : false,
    }));
  };

  const handleToggleExpandAll = () => {
    const nextState = !isAnyOpen;
    setOpenModuleIds(
      modules.reduce<Record<string, boolean>>((acc, mod) => {
        acc[mod.id] = nextState;
        return acc;
      }, {})
    );
  };

  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 border border-white/15 rounded-xl bg-[#0c0c10] p-5 space-y-5">
        <ProgressBar
          completedCount={completedCount}
          totalCount={totalCount}
          percent={progressPercent}
          isExpanded={isAnyOpen}
          onToggleExpandAll={handleToggleExpandAll}
        />

        <div className="space-y-3 max-h-[calc(100vh-340px)] overflow-y-auto ds-scrollbar pr-2">
          {modules.map((mod, idx) => {
            const prevMod = idx > 0 ? modules[idx - 1] : null;
            const nextMod = idx < modules.length - 1 ? modules[idx + 1] : null;
            const prevModuleLastCompleted = Boolean(
              prevMod?.lessons[prevMod.lessons.length - 1]?.completed
            );
            const nextModuleFirstCompleted = Boolean(
              nextMod?.lessons[0]?.completed
            );

            return (
              <ModuleAccordion
                key={mod.id}
                module={mod}
                isOpen={openModuleIds[mod.id] !== false}
                onToggleOpen={() => handleToggleModule(mod.id)}
                currentLessonId={currentLessonId}
                isFirstModule={idx === 0}
                isLastModule={idx === modules.length - 1}
                prevModuleLastCompleted={prevModuleLastCompleted}
                nextModuleFirstCompleted={nextModuleFirstCompleted}
                onSelectLesson={onSelectLesson}
                onToggleComplete={onToggleComplete}
                onToggleModuleComplete={onToggleModuleComplete}
              />
            );
          })}
        </div>

        {/* Único botão direto abaixo da lista para confirmar e avançar */}
        <div className="pt-3 border-t border-white/10">
          {hasNextLesson ? (
            <button
              type="button"
              onClick={onCompleteAndAdvance}
              className="w-full py-2.5 px-4 rounded-md bg-[#8c1632] hover:bg-[#a31d3d] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Concluir e próximo conteúdo</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : nextCourseTitle ? (
            <button
              type="button"
              onClick={onCompleteCourseAndNext}
              title={`Próximo curso: ${nextCourseTitle}`}
              className="w-full py-2.5 px-4 rounded-md bg-[#8c1632] hover:bg-[#a31d3d] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span className="truncate">Concluir curso e próximo</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onCompleteCourseAndNext}
              className="w-full py-2.5 px-4 rounded-md bg-[#8c1632] hover:bg-[#a31d3d] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Concluir curso e voltar</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
