'use client';

import { CheckIcon } from './icons';
import styles from './DoneCheckbox.module.css';

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  className?: string;
};

/**
 * Checkbox circular de "feito". É um <button role="checkbox">: Enter e Espaço
 * alternam (nativo do botão) e o nome acessível vem de `label`.
 */
export function DoneCheckbox({ checked, onChange, label, className }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      className={className ? `${styles.box} ${className}` : styles.box}
      onClick={() => onChange(!checked)}
    >
      {checked ? <CheckIcon className={styles.check} size={12} /> : null}
    </button>
  );
}
