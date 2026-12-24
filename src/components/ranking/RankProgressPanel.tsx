import React from 'react';
import { Shield } from 'lucide-react';
import type { UserXpSummary } from '../../utils';
import { XP_RULES } from '../../config';

interface RankProgressPanelProps {
  summary: UserXpSummary;
}

export const RankProgressPanel: React.FC<RankProgressPanelProps> = ({
  summary,
}) => {
  const {
    xp,
    maxBaseXp,
    currentRank,
    nextRank,
    maxRank,
    progressToNextPercent,
    progressToMaxPercent,
    completedLessons,
    totalLessons,
    completedCourses,
    totalCourses,
    commentsCount,
  } = summary;

  return (
    <section className="rounded-[3px] bg-[#1b1e25] border border-[#333846] p-6 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#333846]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[3px] bg-[#0a0a0c] border border-[#c9a227] flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6 text-[#c9a227]" />
          </div>
          <div>
            <div className="text-xs text-[#98a1b2] tabular-nums">
              Patente {currentRank.level} de 17
            </div>
            <h2 className="font-display text-2xl font-bold text-[#f4f4f1]">
              {currentRank.title}
            </h2>
          </div>
        </div>

        <div className="flex items-baseline gap-6 sm:text-right">
          <div>
            <div className="text-xs text-[#98a1b2]">XP Total</div>
            <div className="font-display text-2xl font-bold text-[#dfba46] tabular-nums">
              {xp.toLocaleString('pt-BR')} XP
            </div>
            <div className="text-[11px] text-[#98a1b2] tabular-nums">
              Base máxima: {maxBaseXp.toLocaleString('pt-BR')} XP
            </div>
          </div>
          <div className="text-xs text-[#c8cdd6] space-y-0.5 tabular-nums hidden md:block">
            <div>+{XP_RULES.lessonCompleted} por aula ({completedLessons}/{totalLessons})</div>
            <div>+{XP_RULES.courseCompleted} por curso ({completedCourses}/{totalCourses})</div>
            <div>+{XP_RULES.commentPosted} por comentário ({commentsCount})</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#f4f4f1]">
              {nextRank ? `Próximo nível: ${nextRank.title}` : 'Patente máxima alcançada'}
            </span>
            <span className="text-[#dfba46] font-semibold tabular-nums">
              {progressToNextPercent}%
            </span>
          </div>
          <div className="h-2.5 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden border border-[#333846]">
            <div
              className="h-full bg-[#1d4ed8] transition-all duration-300"
              style={{ width: `${progressToNextPercent}%` }}
            />
          </div>
          <div className="text-[11px] text-[#98a1b2] tabular-nums">
            {nextRank
              ? `${Math.max(0, nextRank.minXp - xp).toLocaleString('pt-BR')} XP para subir para ${nextRank.title}`
              : 'Novos cursos e comentários continuam somando XP'}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#f4f4f1]">
              XP máximo base até {maxRank.title}
            </span>
            <span className="text-[#dfba46] font-semibold tabular-nums">
              {progressToMaxPercent}%
            </span>
          </div>
          <div className="h-2.5 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden border border-[#333846]">
            <div
              className="h-full bg-[#c9a227] transition-all duration-300"
              style={{ width: `${progressToMaxPercent}%` }}
            />
          </div>
          <div className="text-[11px] text-[#98a1b2] tabular-nums">
            {xp.toLocaleString('pt-BR')} / {maxBaseXp.toLocaleString('pt-BR')} XP
          </div>
        </div>
      </div>
    </section>
  );
};
