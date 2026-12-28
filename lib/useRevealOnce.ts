'use client';

import { useEffect, useRef, useState } from 'react';

/** Fração do elemento que precisa estar visível para ele entrar. */
export const REVEAL_THRESHOLD = 0.15;

/**
 * Marca o elemento como revelado na primeira vez que ele entra na tela e
 * então para de observar. Sem IntersectionObserver, revela no quadro seguinte à montagem.
 * Elemento mais alto que a tela deve usar um `threshold` menor: 15% dele pode
 * não caber na janela.
 */
export function useRevealOnce<T extends Element>(threshold = REVEAL_THRESHOLD) {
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
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [revealed, threshold]);

  return { ref, revealed };
}
