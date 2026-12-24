import React from 'react';
import { UI_LABELS } from '../../config';

interface ProgressBarProps {
  completedCount: number;
  totalCount: number;
  percent: number;
  isExpanded: boolean;
  onToggleExpandAll: () => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  completedCount,
  totalCount,
  percent,
  isExpanded,
  onToggleExpandAll,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#f4f4f1] tabular-nums">
          {UI_LABELS.video.progressTitle} {completedCount}/{totalCount} ({percent}%)
        </span>
        <button
          type="button"
          onClick={onToggleExpandAll}
          className="text-xs text-[#dfba46] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          {isExpanded
            ? UI_LABELS.video.collapseModule
            : UI_LABELS.video.expandModule}
        </button>
      </div>
      <div className="h-2 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden border border-[#333846]">
        <div
          className="h-full bg-[#c9a227] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
