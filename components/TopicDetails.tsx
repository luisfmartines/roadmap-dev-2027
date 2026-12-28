import type { ReactNode } from 'react';
import type { CourseItem, Labels, Topic } from '@/lib/schema';
import { ResourceCard } from './ResourceCard';
import { StudyList } from './StudyList';
import styles from './TopicDetails.module.css';

type Props = {
  topic: Topic;
  /** Cursos de "Onde estudar". */
  study?: CourseItem[];
  labels: Labels;
  /** Depois de tudo. */
  children?: ReactNode;
};

/** Conteúdo de um tópico: no cartão expandido e no painel. */
export function TopicDetails({ topic, study = [], labels, children }: Props) {
  return (
    <div className={styles.body}>
      <p className={styles.summary}>{topic.summary}</p>
      <p className={styles.tags}>{topic.tags.join(' · ')}</p>
      {topic.resources.length > 0 ? (
        <ul className={styles.resources}>
          {topic.resources.map((resource) => (
            <li key={resource.url}>
              <ResourceCard {...resource} newTabLabel={labels.novaAba} />
            </li>
          ))}
        </ul>
      ) : null}
      {study.length > 0 ? <StudyList items={study} labels={labels} /> : null}
      {children}
    </div>
  );
}
