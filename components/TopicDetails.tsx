import type { ReactNode } from 'react';
import type { Topic } from '@/lib/schema';
import { ResourceCard } from './ResourceCard';
import styles from './TopicDetails.module.css';

type Props = {
  topic: Topic;
  newTabLabel: string;
  /** Depois dos recursos. */
  children?: ReactNode;
};

/** Conteúdo de um tópico: no cartão expandido e no painel. */
export function TopicDetails({ topic, newTabLabel, children }: Props) {
  return (
    <div className={styles.body}>
      <p className={styles.summary}>{topic.summary}</p>
      <p className={styles.tags}>{topic.tags.join(' · ')}</p>
      {topic.resources.length > 0 ? (
        <ul className={styles.resources}>
          {topic.resources.map((resource) => (
            <li key={resource.url}>
              <ResourceCard {...resource} newTabLabel={newTabLabel} />
            </li>
          ))}
        </ul>
      ) : null}
      {children}
    </div>
  );
}
