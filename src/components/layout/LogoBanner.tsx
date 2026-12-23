import React from 'react';
import type { PaletteColorKey } from '../../types';
import { ASSETS, UI_LABELS } from '../../config';

interface LogoBannerProps {
  courseColor: PaletteColorKey;
}

const AMBIENT_GLOW_MAP: Record<PaletteColorKey, string> = {
  gold: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(212, 175, 55, 0.11) 0%, rgba(0, 0, 0, 0) 72%)',
  bordeaux:
    'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(140, 22, 50, 0.22) 0%, rgba(0, 0, 0, 0) 72%)',
  royal:
    'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(37, 99, 235, 0.20) 0%, rgba(0, 0, 0, 0) 72%)',
  white:
    'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(245, 244, 240, 0.08) 0%, rgba(0, 0, 0, 0) 72%)',
  black: 'none',
};

export const LogoBanner: React.FC<LogoBannerProps> = ({ courseColor }) => {
  return (
    <section
      id="inicio"
      className="relative w-full bg-black border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: AMBIENT_GLOW_MAP[courseColor] }}
      />

      <div className="relative max-w-5xl mx-auto px-6 py-8 sm:py-10 md:py-12 flex items-center justify-center">
        <img
          src={ASSETS.logoIcon}
          alt={UI_LABELS.nav.logoAlt}
          className="w-full max-w-[460px] sm:max-w-[540px] md:max-w-[620px] h-auto max-h-[340px] object-contain mx-auto block select-none"
        />
      </div>
    </section>
  );
};
