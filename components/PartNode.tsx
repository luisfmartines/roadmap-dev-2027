import type { Ref } from 'react';
import type { Part } from '@/lib/schema';
import { ChevronIcon } from './icons';
import styles from './PartNode.module.css';

type Props = Pick<Part, 'number' | 'title' | 'tone'> & {
  ref?: Ref<HTMLButtonElement>;
};

export function PartNode({ number, title, tone, ref }: Props) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.node}
      data-tone={tone}
      data-testid="part-node"
      aria-expanded={false}
    >
      <span className={styles.chip}>{number}</span>
      <span className={styles.title}>{title}</span>
      <ChevronIcon className={styles.chevron} size={14} />
    </button>
  );
}
