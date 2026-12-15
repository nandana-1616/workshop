import { useEffect, useState } from 'react';

export function useScrollPosition(threshold = 24) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    scrollY,
    isScrolled: scrollY > threshold,
  };
}

