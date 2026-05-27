import { useEffect, useState } from 'react';

/** Tracks vertical scroll for "back to top" visibility */
export function useScrollPast(threshold = 320) {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const onScroll = () => setPassed(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return passed;
}
