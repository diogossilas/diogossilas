import React from 'react';
import type { ThemePreferences } from '../../types';
import { COLOR_PALETTE_OPTIONS, UI_LABELS } from '../../config';

interface AboutSectionProps {
  themePrefs: ThemePreferences;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ themePrefs }) => {
  const titlePalette = COLOR_PALETTE_OPTIONS[themePrefs.titleColor];

  return (
    <section
      id="sobre"
      className="w-full border-t border-white/10 bg-[#050507] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-4">
          <h2
            className={`font-display text-2xl sm:text-3xl font-bold tracking-wide text-balance ${titlePalette.titleTextClass}`}
          >
            {UI_LABELS.about.sectionTitle}
          </h2>
          <p className="text-[15px] sm:text-base text-zinc-300 leading-relaxed">
            {UI_LABELS.about.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-white/10">
          {UI_LABELS.about.items.map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="text-xs font-medium tracking-widest text-zinc-500 tabular-nums">
                {item.index}
              </span>
              <h3 className="font-display text-lg font-bold text-[#f5f4f0]">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
