'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { progressStore } from '@/lib/progress';
import type { ProgressLabels } from '@/lib/schema';
import styles from './ResetProgress.module.css';

type Props = { labels: ProgressLabels['zerar'] };

const TOAST_MS = 3000;
const CONFIRM = 'confirmar';

/**
 * Botão discreto do rodapé. Abre um <dialog> modal nativo (Esc fecha, o foco
 * fica preso nele e volta ao botão ao fechar); ao confirmar, zera o progresso
 * e mostra um aviso por 3 segundos.
 */
export function ResetProgress({ labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const textId = useId();
  // Cada aviso ganha um número novo: remonta e a animação de entrada repete.
  const [toast, setToast] = useState(0);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(0), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  function open() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.returnValue = '';
    dialog.showModal();
  }

  function onClose() {
    if (dialogRef.current?.returnValue !== CONFIRM) return;
    progressStore.reset();
    setToast((n) => n + 1);
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="dialog"
        onClick={open}
      >
        {labels.botao}
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        aria-describedby={textId}
        onClose={onClose}
      >
        <form method="dialog" className={styles.form}>
          <h2 id={titleId} className={styles.title}>
            {labels.titulo}
          </h2>
          <p id={textId} className={styles.text}>
            {labels.texto}
          </p>
          <div className={styles.actions}>
            {/* Foco inicial no caminho seguro. */}
            <button
              type="submit"
              value="cancelar"
              className={styles.secondary}
              autoFocus
            >
              {labels.cancelar}
            </button>
            <button type="submit" value={CONFIRM} className={styles.danger}>
              {labels.confirmar}
            </button>
          </div>
        </form>
      </dialog>
      {/* A região viva existe desde o início: só assim o aviso é lido. */}
      <div role="status" className={styles.toastRegion}>
        {toast ? (
          <p key={toast} className={styles.toast}>
            {labels.aviso}
          </p>
        ) : null}
      </div>
    </>
  );
}
