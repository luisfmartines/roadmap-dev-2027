import type { Part, Topic } from '@/lib/schema';
import { PartNode } from './PartNode';
import { ProjectBlock } from './ProjectBlock';
import { TopicCard } from './TopicCard';
import styles from './PartSection.module.css';

type Props = { part: Part; projectLabel: string };

function TopicColumn({
  topics,
  side,
}: {
  topics: Topic[];
  side: Topic['side'];
}) {
  return (
    <ul className={styles.column} data-side={side}>
      {topics.map((topic) => (
        <li key={topic.id}>
          <TopicCard title={topic.title} />
        </li>
      ))}
    </ul>
  );
}

export function PartSection({ part, projectLabel }: Props) {
  const left = part.topics.filter((topic) => topic.side === 'left');
  const right = part.topics.filter((topic) => topic.side === 'right');

  return (
    <section
      className={styles.section}
      aria-labelledby={`parte-${part.number}`}
    >
      <div className={styles.grid}>
        <TopicColumn topics={left} side="left" />
        <div className={styles.node} id={`parte-${part.number}`}>
          <PartNode number={part.number} title={part.title} tone={part.tone} />
        </div>
        <TopicColumn topics={right} side="right" />
      </div>
      <div className={styles.project}>
        <ProjectBlock title={part.project.title} label={projectLabel} />
      </div>
    </section>
  );
}
