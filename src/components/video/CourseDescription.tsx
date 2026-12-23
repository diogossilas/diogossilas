import React from 'react';
import { UI_LABELS } from '../../config';

interface CourseDescriptionProps {
  description: string;
}

export const CourseDescription: React.FC<CourseDescriptionProps> = ({
  description,
}) => {
  return (
    <section className="space-y-2 pb-6 border-b border-white/10">
      <h2 className="font-display text-lg font-bold text-[#d4af37]">
        {UI_LABELS.video.descriptionTitle}
      </h2>
      <p className="text-sm text-white leading-relaxed max-w-2xl">
        {description}
      </p>
    </section>
  );
};
