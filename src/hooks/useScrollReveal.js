import { useEffect, useRef } from 'react';

const useScrollReveal = (active = true) => {
  const observer = useRef(null);

  useEffect(() => {
    if (!active) return;

    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    // Fallback for browsers without IntersectionObserver or reduced motion
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('revealed'));
      return;
    }

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('revealed');
      } else {
        observer.current.observe(el);
      }
    });

    return () => {
      observer.current?.disconnect();
    };
  }, [active]);
};

export default useScrollReveal;
