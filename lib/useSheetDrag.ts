'use client';

import { useRef, type PointerEvent, type RefObject } from 'react';
import { dragOffset, shouldDismiss } from './sheetDrag';

/** Parado por mais que isto antes de soltar, o gesto não conta como rápido. */
const FLICK_WINDOW_MS = 100;

type Drag = { startY: number; y: number; time: number; velocity: number };

/**
 * Arrastar para baixo para fechar. Devolve os handlers da alça do painel; ele
 * segue o dedo por transform inline (sem render por movimento) e, ao soltar, a
 * transição do CSS parte de onde ele estiver.
 */
export function useSheetDrag(
  panelRef: RefObject<HTMLElement | null>,
  { enabled, onDismiss }: { enabled: boolean; onDismiss: () => void },
) {
  const dragRef = useRef<Drag | null>(null);

  function release() {
    dragRef.current = null;
    const panel = panelRef.current;
    if (!panel) return;
    delete panel.dataset.dragging;
    panel.style.transform = '';
  }

  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!enabled || !event.isPrimary || event.button !== 0) return;
      // Os botões do cabeçalho continuam clicáveis.
      if ((event.target as Element).closest('button, a')) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      dragRef.current = {
        startY: event.clientY,
        y: event.clientY,
        time: event.timeStamp,
        velocity: 0,
      };
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      const drag = dragRef.current;
      const panel = panelRef.current;
      if (!drag || !panel || !event.isPrimary) return;
      const elapsed = event.timeStamp - drag.time;
      if (elapsed > 0) drag.velocity = (event.clientY - drag.y) / elapsed;
      drag.y = event.clientY;
      drag.time = event.timeStamp;
      panel.dataset.dragging = '';
      panel.style.transform = `translateY(${dragOffset(drag.startY, drag.y)}px)`;
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      const drag = dragRef.current;
      if (!drag || !event.isPrimary) return;
      const dismiss = shouldDismiss({
        offset: dragOffset(drag.startY, event.clientY),
        height: panelRef.current?.offsetHeight ?? 0,
        velocity:
          event.timeStamp - drag.time > FLICK_WINDOW_MS ? 0 : drag.velocity,
      });
      release();
      if (dismiss) onDismiss();
    },
    onPointerCancel: release,
  };
}
