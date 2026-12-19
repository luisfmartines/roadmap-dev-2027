import type { Topic } from '@/lib/schema';
import styles from './TopicCard.module.css';

type Props = Pick<Topic, 'title'>;

export function TopicCard({ title }: Props) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
      </header>
    </article>
  );
}
