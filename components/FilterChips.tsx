'use client';

import { useSlidingPill } from '@/lib/useSlidingPill';
import styles from './FilterChips.module.css';

type Props<T extends string> = {
  value: T;
  /** Chips mostrados, em ordem. */
  options: readonly T[];
  /** Texto de cada chip. */
  labels: Record<T, string>;
  /** aria-label do grupo. */
  label: string;
  onChange: (value: T) => void;
};

/**
 * Chips de filtro no estilo das abas: botões com aria-pressed e a mesma
 * pílula deslizante.
 */
export function FilterChips<T extends string>({
  value,
  options,
  labels,
  label,
  onChange,
}: Props<T>) {
  const { listRef, style, ready } = useSlidingPill<HTMLDivElement>(
    'button[aria-pressed="true"]',
    value,
  );

  return (
    <div
      ref={listRef}
      role="group"
      aria-label={label}
      className={styles.chips}
      data-measured={style ? '' : undefined}
      data-ready={ready ? '' : undefined}
    >
      {style ? (
        <span className={styles.pill} aria-hidden="true" style={style} />
      ) : null}
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={styles.chip}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {labels[option]}
        </button>
      ))}
    </div>
  );
}
