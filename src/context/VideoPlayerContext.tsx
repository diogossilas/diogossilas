import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import type { Lesson } from '../types';

export interface ActiveVideoSession {
  courseId: string;
  courseTitle: string;
  lesson: Lesson;
}

interface VideoPlayerContextValue {
  activeSession: ActiveVideoSession | null;
  isFloating: boolean;
  isPlaying: boolean;
  dockSlotEl: HTMLDivElement | null;
  registerDockSlot: (el: HTMLDivElement | null) => void;
  setActiveLesson: (courseId: string, courseTitle: string, lesson: Lesson) => void;
  reportPlayerState: (playerState: number) => void;
  handleLeaveCoursePage: () => void;
  closeFloating: () => void;
  prepareForCourseNavigation: () => void;
  prepareForRedock: () => void;
}

const VideoPlayerContext = createContext<VideoPlayerContextValue | null>(null);

export const VideoPlayerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeSession, setActiveSession] = useState<ActiveVideoSession | null>(
    null
  );
  const [isFloating, setIsFloating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [dockSlotEl, setDockSlotEl] = useState<HTMLDivElement | null>(null);

  const activeSessionRef = useRef<ActiveVideoSession | null>(null);
  const isPlayingRef = useRef(false);
  const hasStartedRef = useRef(false);
  const isFloatingRef = useRef(false);

  activeSessionRef.current = activeSession;
  isPlayingRef.current = isPlaying;
  isFloatingRef.current = isFloating;

  const registerDockSlot = useCallback((el: HTMLDivElement | null) => {
    setDockSlotEl(el);
  }, []);

  const setActiveLesson = useCallback(
    (courseId: string, courseTitle: string, lesson: Lesson) => {
      const current = activeSessionRef.current;
      const isSameVideo =
        current &&
        current.courseId === courseId &&
        current.lesson.id === lesson.id;

      if (isSameVideo) {
        setIsFloating(false);
        setActiveSession({ courseId, courseTitle, lesson });
        return;
      }

      hasStartedRef.current = false;
      setIsPlaying(false);
      isPlayingRef.current = false;
      setIsFloating(false);
      isFloatingRef.current = false;
      setActiveSession({ courseId, courseTitle, lesson });
    },
    []
  );

  const reportPlayerState = useCallback((playerState: number) => {
    // YouTube IFrame API player states:
    // -1 = unstarted, 0 = ended, 1 = playing, 2 = paused, 3 = buffering, 5 = video cued
    if (playerState === 1) {
      hasStartedRef.current = true;
      setIsPlaying(true);
      isPlayingRef.current = true;
    } else if (playerState === 3) {
      if (hasStartedRef.current) {
        setIsPlaying(true);
        isPlayingRef.current = true;
      }
    } else if (playerState === 0 || playerState === 2 || playerState === -1) {
      setIsPlaying(false);
      isPlayingRef.current = false;
    }
  }, []);

  const handleLeaveCoursePage = useCallback(() => {
    if (activeSessionRef.current && isPlayingRef.current) {
      setIsFloating(true);
      isFloatingRef.current = true;
    } else {
      hasStartedRef.current = false;
      setIsFloating(false);
      isFloatingRef.current = false;
      setIsPlaying(false);
      isPlayingRef.current = false;
      setActiveSession(null);
      activeSessionRef.current = null;
    }
  }, []);

  const closeFloating = useCallback(() => {
    hasStartedRef.current = false;
    setIsFloating(false);
    isFloatingRef.current = false;
    setIsPlaying(false);
    isPlayingRef.current = false;
    setActiveSession(null);
    activeSessionRef.current = null;
  }, []);

  const prepareForCourseNavigation = useCallback(() => {
    if (isFloatingRef.current) {
      hasStartedRef.current = false;
      setIsFloating(false);
      isFloatingRef.current = false;
      setIsPlaying(false);
      isPlayingRef.current = false;
      setActiveSession(null);
      activeSessionRef.current = null;
    }
  }, []);

  const prepareForRedock = useCallback(() => {
    setIsFloating(false);
    isFloatingRef.current = false;
  }, []);

  return (
    <VideoPlayerContext.Provider
      value={{
        activeSession,
        isFloating,
        isPlaying,
        dockSlotEl,
        registerDockSlot,
        setActiveLesson,
        reportPlayerState,
        handleLeaveCoursePage,
        closeFloating,
        prepareForCourseNavigation,
        prepareForRedock,
      }}
    >
      {children}
    </VideoPlayerContext.Provider>
  );
};

export function useVideoPlayer() {
  const ctx = useContext(VideoPlayerContext);
  if (!ctx) {
    throw new Error('useVideoPlayer must be used inside VideoPlayerProvider');
  }
  return ctx;
}
