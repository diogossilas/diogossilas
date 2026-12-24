import React from 'react';
import { UI_LABELS } from '../../config';

interface CourseDescriptionProps {
  courseTitle: string;
  description: string;
}

export const CourseDescription: React.FC<CourseDescriptionProps> = ({
  courseTitle,
  description,
}) => {
  return (
    <section className="space-y-2.5 pb-6 border-b border-[#333846]">
      <h2 className="font-display text-lg font-bold text-[#dfba46]">
        {UI_LABELS.video.descriptionTitle}
      </h2>
      <p className="text-sm font-medium text-[#f4f4f1] leading-relaxed">
        Curso: {courseTitle}
      </p>
      <p className="text-sm text-[#c8cdd6] leading-relaxed">{description}</p>
    </section>
  );
};
