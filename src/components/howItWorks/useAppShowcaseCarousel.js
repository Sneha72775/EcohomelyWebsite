import { useEffect, useRef, useState } from 'react';

/** Carousel state and scroll synchronization for the 5-phone app showcase. */
export function useAppShowcaseCarousel(items) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [atScrollEnd, setAtScrollEnd] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const syncViewport = () => {
      setIsDesktop(query.matches);
      setActiveSlide(0);
      setAtScrollEnd(false);
      if (!query.matches && trackRef.current) {
        trackRef.current.scrollLeft = 0;
      }
    };

    syncViewport();
    query.addEventListener?.('change', syncViewport);
    return () => query.removeEventListener?.('change', syncViewport);
  }, []);

  const visibleItems = isDesktop
    ? items.map((_, index) => items[(index + activeSlide) % items.length])
    : items;

  const goToSlide = (direction) => {
    const next = Math.min(items.length - 1, Math.max(0, activeSlide + direction));
    if (next === activeSlide) return;
    setActiveSlide(next);

    if (!isDesktop && trackRef.current) {
      const track = trackRef.current;
      const nextCard = track.children[next];
      if (nextCard) {
        track.scrollTo({
          left: Math.min(
            nextCard.offsetLeft,
            track.scrollWidth - track.clientWidth
          ),
          behavior: 'smooth',
        });
      }
    }
  };

  const syncScroll = () => {
    if (isDesktop || !trackRef.current) return;

    const track = trackRef.current;
    const trackLeft = track.getBoundingClientRect().left;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });

    setActiveSlide(closest);
    setAtScrollEnd(
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
    );
  };

  return {
    activeSlide,
    isDesktop,
    atScrollEnd,
    trackRef,
    visibleItems,
    goToSlide,
    syncScroll,
  };
}
