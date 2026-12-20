'use client';

import { useEffect, useRef, useState } from 'react';

/** Fração do elemento que precisa estar visível para ele entrar. */
export const REVEAL_THRESHOLD = 0.15;

/**
 * Marca o elemento como revelado na primeira vez que ele entra na tela e
 * então para de observar. Sem IntersectionObserver, revela no quadro seguinte à montagem.
 */
export function useRevealOnce<T extends Element>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || revealed) return;

    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setRevealed(true);
        }
      },
      { threshold: REVEAL_THRESHOLD },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [revealed]);

  return { ref, revealed };
}
