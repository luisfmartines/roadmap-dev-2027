'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

type Pill = { x: number; width: number };

/**
 * Pílula que fica atrás do item ativo de uma lista e desliza até o novo
 * (translateX + width medidos), sem animar layout.
 *
 * `selector` acha o item ativo dentro do container; `activeKey` muda quando
 * ele muda. Devolve o ref do container (position: relative), o estilo da
 * pílula (null antes de medir) e `ready`, que liga a transição só depois da
 * primeira posição.
 *
 * Com `enabled` false (item fora de vista, ex.: acordeão fechado) nada é
 * medido: ler o layout de dezenas de listas escondidas trava a hidratação.
 */
export function useSlidingPill<T extends HTMLElement>(
  selector: string,
  activeKey: unknown,
  enabled = true,
) {
  const listRef = useRef<T>(null);
  const [pill, setPill] = useState<Pill | null>(null);
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const item = listRef.current?.querySelector<HTMLElement>(selector);
    if (!item) {
      setPill(null);
      return;
    }
    const next = { x: item.offsetLeft, width: item.offsetWidth };
    setPill((current) =>
      current && current.x === next.x && current.width === next.width
        ? current
        : next,
    );
  }, [selector]);

  // Antes da pintura, para a pílula não aparecer no item antigo.
  useLayoutEffect(() => {
    if (enabled) measure();
  }, [measure, activeKey, enabled]);

  useEffect(() => {
    if (!enabled) return;
    let mounted = true;
    const frame = requestAnimationFrame(() => setReady(true));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(() => {
      if (mounted) measure();
    });
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
    };
  }, [measure, enabled]);

  const style = pill
    ? ({
        '--pill-x': `${pill.x}px`,
        '--pill-width': `${pill.width}px`,
      } as CSSProperties)
    : null;

  return { listRef, style, ready: ready && pill !== null };
}
