'use client';

import { useId, useState, type Ref } from 'react';
import type { Part } from '@/lib/schema';
import { closeOnEscape } from '@/lib/closeOnEscape';
import { Collapse } from './Collapse';
import { ChevronIcon } from './icons';
import styles from './PartNode.module.css';

type Props = Pick<Part, 'number' | 'title' | 'tone' | 'summary'> & {
  /** id do botão: a seção usa como rótulo (aria-labelledby). */
  id?: string;
  ref?: Ref<HTMLButtonElement>;
};

export function PartNode({ number, title, tone, summary, id, ref }: Props) {
  const [open, setOpen] = useState(false);
  const summaryId = useId();

  return (
    <div
      className={styles.wrap}
      data-tone={tone}
      onKeyDown={closeOnEscape(open, () => setOpen(false))}
    >
      <button
        ref={ref}
        id={id}
        type="button"
        className={styles.node}
        data-testid="part-node"
        aria-expanded={open}
        aria-controls={summaryId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.chip}>{number}</span>
        <span className={styles.title}>{title}</span>
        <ChevronIcon className={styles.chevron} size={14} />
      </button>
      <Collapse open={open} id={summaryId} gap={8} className={styles.collapse}>
        <p className={styles.summary}>{summary}</p>
      </Collapse>
    </div>
  );
}
