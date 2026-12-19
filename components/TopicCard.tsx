import type { Ref } from 'react';
import type { LevelLabels, Topic } from '@/lib/schema';
import styles from './TopicCard.module.css';

type Props = Pick<Topic, 'title' | 'level'> & {
  levelLabels: LevelLabels;
  ref?: Ref<HTMLElement>;
  /** O conector mira o centro do cabeçalho, que não muda ao expandir. */
  headerRef?: Ref<HTMLElement>;
};

export function TopicCard({
  title,
  level,
  levelLabels,
  ref,
  headerRef,
}: Props) {
  const { sigla, ariaLabel } = levelLabels[level];

  return (
    <article className={styles.card} ref={ref}>
      <header className={styles.header} ref={headerRef}>
        <h3 className={styles.title}>{title}</h3>
        <span
          className={styles.level}
          data-level={level}
          role="img"
          aria-label={ariaLabel}
        >
          {sigla}
        </span>
      </header>
    </article>
  );
}
