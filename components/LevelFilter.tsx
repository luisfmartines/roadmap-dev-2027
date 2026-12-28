'use client';

import { progressStore, type LevelFilter as Filter } from '@/lib/progress';
import type { ProgressLabels } from '@/lib/schema';
import { FilterChips } from './FilterChips';

type Props = {
  value: Filter;
  /** Chips mostrados, em ordem. */
  filters: Filter[];
  labels: ProgressLabels['filtro'];
};

/** Chips de nível. A escolha vai para o progresso salvo. */
export function LevelFilter({ value, filters, labels }: Props) {
  return (
    <FilterChips
      value={value}
      options={filters}
      labels={labels}
      label={labels.rotulo}
      onChange={progressStore.setFilter}
    />
  );
}
