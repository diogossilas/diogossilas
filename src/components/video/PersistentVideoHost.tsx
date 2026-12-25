import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { GripHorizontal, Maximize2, X } from 'lucide-react';
import { useVideoPlayer } from '../../context';
import { toYouTubeEmbedUrl } from '../../data/catalog/helpers';

interface DockRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface FloatingPos {
  x: number;
  y: number;
}

interface PersistentVideoHostProps {
  onReturnToLesson: (courseId: string, lessonId: string) => void;
}

const DRAG_BAR_HEIGHT = 36;
const VIEWPORT_MARGIN = 10;
const TOP_SAFE_OFFSET = 84;

function getFloatingWidth(viewportWidth: number): number {
  if (viewportWidth < 480) return Math.max(240, viewportWidth - 24);
  if (viewportWidth < 768) return 310;
  if (viewportWidth < 1200) return 352;
  return 384;
}

function clampFloatingPosition(
  pos: FloatingPos,
  width: number,
  totalHeight: number
): FloatingPos {
  const maxX = Math.max(VIEWPORT_MARGIN, window.innerWidth - width - VIEWPORT_MARGIN);
  const maxY = Math.max(
    TOP_SAFE_OFFSET,
    window.innerHeight - totalHeight - VIEWPORT_MARGIN
  );
  return {
    x: Math.min(Math.max(pos.x, VIEWPORT_MARGIN), maxX),
    y: Math.min(Math.max(pos.y, TOP_SAFE_OFFSET), maxY),
  };
}

export const PersistentVideoHost: React.FC<PersistentVideoHostProps> = ({
  onReturnToLesson,
}) => {
  const {
    activeSession,
    isFloating,
    dockSlotEl,
    reportPlayerState,
    closeFloating,
  } = useVideoPlayer();

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const handshakeTimerRef = useRef<number | null>(null);
  const receivedMessageRef = useRef(false);

  const [dockRect, setDockRect] = useState<DockRect | null>(null);
  const [floatingWidth, setFloatingWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? getFloatingWidth(window.innerWidth) : 360
  );
  const [floatingPos, setFloatingPos] = useState<FloatingPos | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const floatingHeight = Math.round((floatingWidth * 9) / 16);
  const totalFloatingHeight = floatingHeight + DRAG_BAR_HEIGHT;

  const embedUrl = useMemo(() => {
    if (!activeSession) return '';
    const base = toYouTubeEmbedUrl(activeSession.lesson.videoUrl);
    if (typeof window !== 'undefined' && window.location?.origin) {
      return `${base}&origin=${encodeURIComponent(window.location.origin)}`;
    }
    return base;
  }, [activeSession?.lesson.videoUrl]);

  // Reset drag position when leaving floating mode
  useEffect(() => {
    if (!isFloating) {
      setFloatingPos(null);
      setIsDragging(false);
    }
  }, [isFloating]);

  // Track responsive floating width and clamp position on viewport resize
  useEffect(() => {
    const handleResize = () => {
      const nextWidth = getFloatingWidth(window.innerWidth);
      const nextTotalH = Math.round((nextWidth * 9) / 16) + DRAG_BAR_HEIGHT;
      setFloatingWidth(nextWidth);
      setFloatingPos((prev) =>
        prev ? clampFloatingPosition(prev, nextWidth, nextTotalH) : null
      );
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Measure the inline VideoFrame placeholder rect when docked
  useLayoutEffect(() => {
    if (isFloating || !dockSlotEl || !activeSession) {
      setDockRect(null);
      return;
    }

    let rafId = 0;
    const updateRect = () => {
      const rect = dockSlotEl.getBoundingClientRect();
      setDockRect({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateRect);
    };

    updateRect();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(dockSlotEl);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isFloating, dockSlotEl, activeSession]);

  // Listen to YouTube IFrame postMessage API for play/pause/ended state
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        !event.origin.includes('youtube.com') &&
        !event.origin.includes('youtube-nocookie.com')
      ) {
        return;
      }

      let payload: unknown = event.data;
      if (typeof payload === 'string') {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }

      if (!payload || typeof payload !== 'object') return;
      const data = payload as {
        event?: string;
        info?: unknown;
      };

      receivedMessageRef.current = true;
      if (handshakeTimerRef.current) {
        window.clearInterval(handshakeTimerRef.current);
        handshakeTimerRef.current = null;
      }

      if (data.event === 'onStateChange' && typeof data.info === 'number') {
        reportPlayerState(data.info);
      } else if (
        data.event === 'infoDelivery' &&
        data.info &&
        typeof data.info === 'object' &&
        'playerState' in data.info
      ) {
        const stateVal = (data.info as { playerState?: unknown }).playerState;
        if (typeof stateVal === 'number') {
          reportPlayerState(stateVal);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [reportPlayerState]);

  // Clear handshake retry on unmount
  useEffect(() => {
    return () => {
      if (handshakeTimerRef.current) {
        window.clearInterval(handshakeTimerRef.current);
        handshakeTimerRef.current = null;
      }
    };
  }, []);

  const sendYouTubeListeningHandshake = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'listening',
          id: 'ds-yt-player',
          channel: 'widget',
        }),
        '*'
      );
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: 'addEventListener',
          args: ['onStateChange'],
        }),
        '*'
      );
    } catch {
      // Cross-origin frame may not be ready yet; retry handles it safely
    }
  };

  const handleIframeLoad = () => {
    receivedMessageRef.current = false;
    sendYouTubeListeningHandshake();

    if (handshakeTimerRef.current) {
      window.clearInterval(handshakeTimerRef.current);
    }
    let attempts = 0;
    handshakeTimerRef.current = window.setInterval(() => {
      attempts += 1;
      if (receivedMessageRef.current || attempts >= 8) {
        if (handshakeTimerRef.current) {
          window.clearInterval(handshakeTimerRef.current);
          handshakeTimerRef.current = null;
        }
        return;
      }
      sendYouTubeListeningHandshake();
    }, 450);
  };

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFloating) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    const currentPos = floatingPos ?? {
      x: window.innerWidth - floatingWidth - 18,
      y: window.innerHeight - totalFloatingHeight - 18,
    };

    dragStateRef.current = {
      pointerId: e.pointerId,
      offsetX: e.clientX - currentPos.x,
      offsetY: e.clientY - currentPos.y,
    };
    setFloatingPos(currentPos);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const nextPos = clampFloatingPosition(
      {
        x: e.clientX - drag.offsetX,
        y: e.clientY - drag.offsetY,
      },
      floatingWidth,
      totalFloatingHeight
    );
    setFloatingPos(nextPos);
  };

  const handleDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragStateRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (!activeSession) return null;

  // When docked without a measured slot yet, keep invisible off-flow without unmounting
  const isDockedVisible = !isFloating && dockRect !== null && dockRect.width > 0;

  const containerStyle: React.CSSProperties = isFloating
    ? floatingPos
      ? {
          position: 'fixed',
          left: floatingPos.x,
          top: floatingPos.y,
          width: floatingWidth,
          height: totalFloatingHeight,
          zIndex: 45,
        }
      : {
          position: 'fixed',
          right: 18,
          bottom: 18,
          width: floatingWidth,
          height: totalFloatingHeight,
          zIndex: 45,
        }
    : isDockedVisible && dockRect
      ? {
          position: 'fixed',
          top: dockRect.top,
          left: dockRect.left,
          width: dockRect.width,
          height: dockRect.height,
          zIndex: 10,
        }
      : {
          position: 'fixed',
          top: -9999,
          left: -9999,
          width: 320,
          height: 180,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: -1,
        };

  return (
    <div
      style={containerStyle}
      className={
        isFloating
          ? 'rounded-[3px] overflow-hidden bg-[#050507] border border-[#c9a227] shadow-[0_18px_48px_rgba(0,0,0,0.72)] flex flex-col select-none'
          : 'rounded-[3px] overflow-hidden bg-[#050507] border border-[#333846] flex flex-col'
      }
      aria-label={isFloating ? 'Reprodutor flutuante' : undefined}
    >
      {isFloating && (
        <div
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          className={`h-9 shrink-0 px-2.5 bg-[#050507] border-b border-[#333846] flex items-center justify-between gap-2 touch-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <GripHorizontal
              className="w-4 h-4 text-[#c9a227] shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold text-[#f4f4f1] truncate">
              {activeSession.lesson.title}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() =>
                onReturnToLesson(activeSession.courseId, activeSession.lesson.id)
              }
              aria-label="Voltar à aula"
              title="Voltar à aula"
              className="w-6 h-6 rounded-[3px] flex items-center justify-center text-[#c8cdd6] hover:text-[#dfba46] hover:bg-[#1b1e25] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={closeFloating}
              aria-label="Fechar reprodutor flutuante"
              title="Fechar vídeo"
              className="w-6 h-6 rounded-[3px] flex items-center justify-center text-[#c8cdd6] hover:text-white hover:bg-[#7f142b] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="relative flex-1 min-h-0 w-full h-full bg-[#050507]">
        <iframe
          ref={iframeRef}
          key={`${activeSession.courseId}-${activeSession.lesson.id}`}
          src={embedUrl}
          title={activeSession.lesson.title}
          onLoad={handleIframeLoad}
          className={`absolute inset-0 w-full h-full border-0 block ${
            isDragging ? 'pointer-events-none' : ''
          }`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        {isDragging && (
          <div className="absolute inset-0 bg-transparent cursor-grabbing" />
        )}
      </div>
    </div>
  );
};
