'use client';

import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  type ReactNode,
} from 'react';
import { useSheetDrag } from '@/lib/useSheetDrag';
import { XIcon } from './icons';
import styles from './SidePanel.module.css';

type Props = {
  /** Para o aria-controls de quem abre o painel. */
  id: string;
  open: boolean;
  onClose: () => void;
  /** Bottom sheet (arrastável) em vez de drawer. O visual vem do @media. */
  sheet: boolean;
  title: string;
  closeLabel: string;
  /** Quem recebe o foco quando o painel fecha. */
  returnFocus: () => HTMLElement | null | undefined;
  children: ReactNode;
};

const FOCUSABLE = 'button:not(:disabled), a[href]';

/**
 * Painel modal: bottom sheet abaixo de 1024px, drawer à direita a partir daí.
 *
 * É um <dialog> aberto com showModal(): a página atrás fica inerte. A entrada
 * e a saída são só CSS (@starting-style e transition-behavior), e quem o abre
 * mantém o conteúdo durante a saída.
 */
export function SidePanel({
  id,
  open,
  onClose,
  sheet,
  title,
  closeLabel,
  returnFocus,
  children,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const drag = useSheetDrag(dialogRef, { enabled: sheet, onDismiss: onClose });

  // No document e na captura: um clique em texto deixa o foco no <body>, e o
  // Esc precisa ser marcado como tratado antes de chegar ao do roadmap.
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'Tab') {
      // O modal nativo deixaria o Tab sair para a barra do navegador.
      const stops = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const active = document.activeElement;
      const edge = event.shiftKey ? stops[0] : stops.at(-1);
      if (active === edge || !dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? stops.at(-1) : stops[0])?.focus();
      }
    }
  });
  const restoreFocus = useEffectEvent(() => returnFocus()?.focus());

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    dialog.showModal();
    document.addEventListener('keydown', listener, true);
    return () => {
      document.removeEventListener('keydown', listener, true);
      dialog.close();
      restoreFocus();
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className={styles.panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-side-panel=""
      // Botão Voltar do Android e afins.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // O navegador pode fechar mesmo com o cancel impedido.
      onClose={() => {
        if (open && !dialogRef.current?.open) onClose();
      }}
      // O .inner cobre o painel todo: clique no próprio <dialog> é no overlay.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.inner}>
        <header className={styles.header} {...drag}>
          <span className={styles.grip} aria-hidden="true" />
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.close}
            aria-label={closeLabel}
            onClick={onClose}
          >
            <XIcon size={18} />
          </button>
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </dialog>
  );
}
