'use client';

import type { CSSProperties } from 'react';
import type { LevelLabels, Part, Topic } from '@/lib/schema';
import { useConnectors } from '@/lib/useConnectors';
import { PartNode } from './PartNode';
import { ProjectBlock } from './ProjectBlock';
import { TopicCard } from './TopicCard';
import styles from './PartSection.module.css';

type Props = {
  part: Part;
  projectLabel: string;
  levelLabels: LevelLabels;
  /** Tópico em destaque: sua curva ganha a cor da parte. */
  activeTopicId?: string;
};

type TopicRef = ReturnType<typeof useConnectors>['topicRef'];

function TopicColumn({
  topics,
  side,
  levelLabels,
  topicRef,
}: {
  topics: Topic[];
  side: Topic['side'];
  levelLabels: LevelLabels;
  topicRef: TopicRef;
}) {
  return (
    <ul className={styles.column} data-side={side}>
      {topics.map((topic) => (
        <li key={topic.id} className={styles.item}>
          <TopicCard
            title={topic.title}
            level={topic.level}
            levelLabels={levelLabels}
            ref={topicRef(topic.id, side, 'card')}
            headerRef={topicRef(topic.id, side, 'header')}
          />
        </li>
      ))}
    </ul>
  );
}

export function PartSection({
  part,
  projectLabel,
  levelLabels,
  activeTopicId,
}: Props) {
  const left = part.topics.filter((topic) => topic.side === 'left');
  const right = part.topics.filter((topic) => topic.side === 'right');
  const { paths, containerRef, nodeRef, projectRef, topicRef } = useConnectors<
    HTMLElement,
    HTMLButtonElement,
    HTMLButtonElement
  >();

  return (
    <section
      ref={containerRef}
      className={styles.section}
      aria-labelledby={`parte-${part.number}`}
    >
      <svg
        className={styles.connectors}
        style={{ '--tone': `var(--${part.tone}-600)` } as CSSProperties}
        data-testid="connectors"
        aria-hidden="true"
        focusable="false"
      >
        {paths.map(({ key, d }) => (
          <path
            key={key}
            d={d}
            className={styles.path}
            data-active={key === activeTopicId || undefined}
          />
        ))}
      </svg>
      <div className={styles.grid}>
        <TopicColumn
          topics={left}
          side="left"
          levelLabels={levelLabels}
          topicRef={topicRef}
        />
        <div className={styles.node} id={`parte-${part.number}`}>
          <PartNode
            ref={nodeRef}
            number={part.number}
            title={part.title}
            tone={part.tone}
          />
        </div>
        <TopicColumn
          topics={right}
          side="right"
          levelLabels={levelLabels}
          topicRef={topicRef}
        />
      </div>
      <div className={styles.project}>
        <ProjectBlock
          ref={projectRef}
          title={part.project.title}
          label={projectLabel}
        />
      </div>
    </section>
  );
}
