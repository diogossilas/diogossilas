import React, { useEffect, useRef } from 'react';
import type { Lesson } from '../../types';
import { useVideoPlayer } from '../../context';

interface VideoFrameProps {
  lesson?: Lesson;
}

export const VideoFrame: React.FC<VideoFrameProps> = ({ lesson }) => {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const { registerDockSlot } = useVideoPlayer();

  useEffect(() => {
    registerDockSlot(slotRef.current);
    return () => {
      registerDockSlot(null);
    };
  }, [registerDockSlot, lesson?.id]);

  return (
    <div
      ref={slotRef}
      className="aspect-video w-full rounded-[3px] overflow-hidden bg-[#050507] border border-[#333846]"
      aria-label={lesson?.title || 'Área do vídeo'}
    />
  );
};
