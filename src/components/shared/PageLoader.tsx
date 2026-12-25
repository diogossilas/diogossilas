import React from 'react';
import { BrandEmblem } from './BrandEmblem';

interface PageLoaderProps {
  label?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  label = 'Carregando página',
}) => {
  const cleanLabel = label.replace(/\.+$/, '');

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[120] min-h-screen ds-canvas text-[#f4f4f1] flex flex-col items-center justify-center gap-7 px-6"
    >
      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full border-2 border-[#c9a227]/35 border-t-[#c9a227] animate-spin"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <BrandEmblem className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 drop-shadow-[0_0_24px_rgba(201,162,39,0.28)]" />
        </div>
      </div>

      <p className="font-display text-2xl sm:text-3xl md:text-4xl font-normal tracking-wide text-[#f4f4f1] flex items-end gap-1.5 text-center">
        <span>{cleanLabel}</span>
        <span className="inline-flex items-center gap-1 pb-1" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#f4f4f1] animate-bounce [animation-delay:-0.3s]" />
          <span className="w-2 h-2 rounded-full bg-[#f4f4f1] animate-bounce [animation-delay:-0.15s]" />
          <span className="w-2 h-2 rounded-full bg-[#f4f4f1] animate-bounce" />
        </span>
      </p>
    </div>
  );
};
