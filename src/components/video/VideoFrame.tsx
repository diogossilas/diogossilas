import React from 'react';
import type { Lesson } from '../../types';

interface VideoFrameProps {
  lesson?: Lesson;
}

export const VideoFrame: React.FC<VideoFrameProps> = ({ lesson }) => {
  return (
    <div className="aspect-video w-full rounded-[3px] overflow-hidden bg-[#050507] border border-[#333846]">
      {lesson ? (
        <iframe
          src={lesson.videoUrl}
          title={lesson.title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : null}
    </div>
  );
};
