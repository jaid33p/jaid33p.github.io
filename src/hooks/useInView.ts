import { useEffect, useRef, useState } from 'react';

/**
 * Returns a ref to attach to a DOM element, and `inView` which becomes true
 * once the element crosses rootMargin into the viewport.
 * rootMargin="-80px" means the element must be 80px inside the viewport
 * before triggering — so cards that start on-screen don't pre-fire.
 */
export function useInView(rootMargin = '-80px') {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
