import { useRef } from 'react';
import { APP_CONFIG } from '../config';

export function useCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = clientWidth * APP_CONFIG.carouselScrollFactor;
    scrollRef.current.scrollTo({
      left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
      behavior: 'smooth',
    });
  };

  return {
    scrollRef,
    scrollLeft: () => scroll('left'),
    scrollRight: () => scroll('right'),
  };
}
