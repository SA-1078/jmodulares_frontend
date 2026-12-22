import { useEffect, useState, type RefObject } from 'react';

/** true mientras el elemento no se ve en pantalla. */
export function useIsOffscreen(ref: RefObject<HTMLElement>): boolean {
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOffscreen(!entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return offscreen;
}
