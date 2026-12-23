import React from 'react';
import { UI_LABELS } from '../../config';

interface ProgressBarProps {
  completedCount: number;
  totalCount: number;
  percent: number;
  isExpanded?: boolean;
  onToggleExpandAll?: () => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  completedCount,
  totalCount,
  percent,
  isExpanded = true,
  onToggleExpandAll,
}) => {
  return (
    <div className="space-y-2.5 pb-4 border-b border-white/10">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-sm tabular-nums">
          <span className="text-white">{UI_LABELS.video.progressTitle}</span>
          <span className="text-[#d4af37]">{percent}%</span>
        </div>

        {onToggleExpandAll && (
          <button
            type="button"
            onClick={onToggleExpandAll}
            className="px-2.5 py-1 rounded-md bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
          >
            {isExpanded ? 'Recolher tudo' : 'Abrir tudo'}
          </button>
        )}
      </div>

      <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#d4af37] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex items-center justify-end text-xs text-white/80 tabular-nums pt-0.5">
        <span>
          {completedCount}/{totalCount} aulas
        </span>
      </div>
    </div>
  );
};
