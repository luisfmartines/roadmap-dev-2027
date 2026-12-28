'use client';

import { progressStore, type LevelFilter as Filter } from '@/lib/progress';
import type { ProgressLabels } from '@/lib/schema';
import { useSlidingPill } from '@/lib/useSlidingPill';
import styles from './LevelFilter.module.css';

type Props = {
  value: Filter;
  /** Chips mostrados, em ordem. */
  filters: Filter[];
  labels: ProgressLabels['filtro'];
};

/**
 * Chips de nível no estilo das abas: botões com aria-pressed e a mesma
 * pílula deslizante. A escolha vai para o progresso salvo.
 */
export function LevelFilter({ value, filters, labels }: Props) {
  const { listRef, style, ready } = useSlidingPill<HTMLDivElement>(
    'button[aria-pressed="true"]',
    value,
  );

  return (
    <div
      ref={listRef}
      role="group"
      aria-label={labels.rotulo}
      className={styles.chips}
      data-measured={style ? '' : undefined}
      data-ready={ready ? '' : undefined}
    >
      {style ? (
        <span className={styles.pill} aria-hidden="true" style={style} />
      ) : null}
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className={styles.chip}
          aria-pressed={filter === value}
          onClick={() => progressStore.setFilter(filter)}
        >
          {labels[filter]}
        </button>
      ))}
    </div>
  );
}
