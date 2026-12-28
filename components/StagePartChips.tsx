import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { StagePart } from '@/lib/stages';
import styles from './StagePartChips.module.css';

/** Chips das partes, cada um com link para o ponto certo do roadmap. */
export function StagePartChips({ parts }: { parts: StagePart[] }) {
  return (
    <ul className={styles.parts}>
      {parts.map((part) => (
        <li key={part.number}>
          <Link
            href={part.href}
            className={styles.part}
            style={
              {
                '--part-tone': `var(--${part.tone}-600)`,
                '--part-tone-soft': `var(--${part.tone}-100)`,
              } as CSSProperties
            }
          >
            <span className={styles.partNumber}>{part.number}</span>{' '}
            <span className={styles.partTitle}>{part.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
