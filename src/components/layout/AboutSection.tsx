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
      className="w-full border-t border-[#333846] bg-[#14161c] py-16 sm:py-20 scroll-mt-[76px]"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Introdução clara e direta à plataforma */}
        <div className="space-y-5 text-left">
          <h2
            className={`font-display text-2xl sm:text-3xl font-bold tracking-wide text-left text-balance ${titlePalette.titleTextClass}`}
          >
            {UI_LABELS.about.sectionTitle}
          </h2>

          <div className="space-y-4 text-[15px] sm:text-base text-[#c8cdd6] leading-relaxed">
            {UI_LABELS.about.introParagraphs.map((paragraph, idx) => (
              <p key={idx} className="indent-6 sm:indent-8">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Instruções simples de navegação (sem cartões numerados) */}
        <div className="pt-8 border-t border-[#333846] space-y-5 text-left">
          <div className="space-y-2">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f4f4f1] text-left">
              {UI_LABELS.about.guideTitle}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#c8cdd6] leading-relaxed indent-6 sm:indent-8">
              {UI_LABELS.about.guideIntro}
            </p>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-[15px] text-[#d6dbe4] leading-relaxed list-disc pl-9 sm:pl-12 marker:text-[#c9a227]">
            {UI_LABELS.about.guideSteps.map((step, idx) => (
              <li key={idx} className="pl-1">
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
