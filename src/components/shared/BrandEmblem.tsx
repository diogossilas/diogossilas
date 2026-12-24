import React from 'react';
import { ASSETS, UI_LABELS } from '../../config';

interface BrandEmblemProps {
  className?: string;
}

export const BrandEmblem: React.FC<BrandEmblemProps> = ({ className = 'h-9 w-9' }) => {
  return (
    <img
      src={ASSETS.logoIcon}
      alt={UI_LABELS.nav.logoAlt}
      referrerPolicy="no-referrer"
      className={`${className} object-contain shrink-0`}
    />
  );
};
