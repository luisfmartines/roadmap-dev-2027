'use client';

import {
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { EXPAND_SETTLE_MS } from '@/lib/motion';
import { ConnectorsContext } from '@/lib/useConnectors';
import styles from './Collapse.module.css';

type Props = {
  open: boolean;
  /** id do conteúdo, para o aria-controls do botão que o abre. */
  id?: string;
  /** Distância do conteúdo para o que vem antes, só quando aberto (px). */
  gap?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Acordeão: grid-template-rows 0fr → 1fr, sem medir altura em JS. Fechado, o
 * conteúdo fica `inert` (fora do foco e da árvore de acessibilidade).
 */
export function Collapse({ open, id, gap = 0, className, children }: Props) {
  const animateFor = useContext(ConnectorsContext);
  const previous = useRef(open);

  useEffect(() => {
    if (previous.current === open) return;
    previous.current = open;
    animateFor?.(EXPAND_SETTLE_MS);
  }, [open, animateFor]);

  return (
    <div
      className={
        className ? `${styles.collapse} ${className}` : styles.collapse
      }
      style={{ '--collapse-gap': `${gap}px` } as CSSProperties}
      data-open={open || undefined}
      inert={!open}
    >
      <div className={styles.inner} id={id}>
        {children}
      </div>
    </div>
  );
}
