import React from 'react';
import { BrandEmblem } from './BrandEmblem';

interface PageLoaderProps {
  label?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  label = 'Carregando...',
}) => {
  return (
    <div className="min-h-screen ds-canvas text-[#f4f4f1] flex flex-col items-center justify-center gap-4 px-6">
      <BrandEmblem className="h-14 w-14" />
      <p className="text-sm text-[#c8cdd6] tracking-wide">{label}</p>
    </div>
  );
};
