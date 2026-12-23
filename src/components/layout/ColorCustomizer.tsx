import React from 'react';
import type { PaletteColorKey } from '../../types';
import { COLOR_PALETTE_OPTIONS, PALETTE_ORDER, UI_LABELS } from '../../config';

interface ColorCustomizerProps {
  titleColor: PaletteColorKey;
  courseColor: PaletteColorKey;
  onChangeTitleColor: (color: PaletteColorKey) => void;
  onChangeCourseColor: (color: PaletteColorKey) => void;
  compact?: boolean;
}

interface PaletteRowProps {
  label: string;
  selected: PaletteColorKey;
  onSelect: (color: PaletteColorKey) => void;
}

const PaletteRow: React.FC<PaletteRowProps> = ({ label, selected, onSelect }) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-zinc-300">{label}</span>
        <span className="text-xs text-zinc-500">
          {COLOR_PALETTE_OPTIONS[selected].label}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {PALETTE_ORDER.map((colorKey) => {
          const option = COLOR_PALETTE_OPTIONS[colorKey];
          const isSelected = selected === colorKey;
          return (
            <button
              key={colorKey}
              type="button"
              onClick={() => onSelect(colorKey)}
              aria-pressed={isSelected}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                isSelected
                  ? 'border-[#d4af37] bg-white/10 text-[#f5f4f0]'
                  : 'border-white/12 bg-black/40 text-zinc-400 hover:border-white/30 hover:text-zinc-200'
              }`}
            >
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full border border-white/25 shrink-0"
                style={{ backgroundColor: option.swatchHex }}
              />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ColorCustomizer: React.FC<ColorCustomizerProps> = ({
  titleColor,
  courseColor,
  onChangeTitleColor,
  onChangeCourseColor,
  compact = false,
}) => {
  return (
    <div
      className={
        compact
          ? 'p-4 rounded-lg bg-[#0d0d11] border border-white/12 grid grid-cols-1 md:grid-cols-2 gap-5'
          : 'space-y-5'
      }
    >
      <PaletteRow
        label={UI_LABELS.home.titleColorLabel}
        selected={titleColor}
        onSelect={onChangeTitleColor}
      />
      <PaletteRow
        label={UI_LABELS.home.courseColorLabel}
        selected={courseColor}
        onSelect={onChangeCourseColor}
      />
    </div>
  );
};
