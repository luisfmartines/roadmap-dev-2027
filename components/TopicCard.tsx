import type { LevelLabels, Topic } from '@/lib/schema';
import styles from './TopicCard.module.css';

type Props = Pick<Topic, 'title' | 'level'> & { levelLabels: LevelLabels };

export function TopicCard({ title, level, levelLabels }: Props) {
  const { sigla, ariaLabel } = levelLabels[level];

  return (
    <article className={styles.card}>
      <header className={styles.header}>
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
