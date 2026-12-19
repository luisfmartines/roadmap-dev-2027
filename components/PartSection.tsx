'use client';

import type { CSSProperties } from 'react';
import type { Labels, Part, Topic } from '@/lib/schema';
import { ConnectorsContext, useConnectors } from '@/lib/useConnectors';
import { PartNode } from './PartNode';
import { ProjectBlock } from './ProjectBlock';
import { TopicCard } from './TopicCard';
import styles from './PartSection.module.css';

type Props = {
  part: Part;
  labels: Labels;
  /** Tópico aberto nesta parte: sua curva ganha a cor da parte. */
  openTopicId?: string;
  onToggleTopic?: (topicId: string) => void;
};

type TopicRef = ReturnType<typeof useConnectors>['topicRef'];

function TopicColumn({
  topics,
  side,
  part,
  labels,
  openTopicId,
  onToggleTopic,
  topicRef,
}: Omit<Props, 'part'> & {
  topics: Topic[];
  side: Topic['side'];
  part: Part;
  topicRef: TopicRef;
}) {
  return (
    <ul className={styles.column} data-side={side}>
      {topics.map((topic) => (
        <li key={topic.id} className={styles.item}>
          <TopicCard
            topic={topic}
            tone={part.tone}
            open={topic.id === openTopicId}
            onToggle={() => onToggleTopic?.(topic.id)}
            levelLabels={labels.niveis}
            newTabLabel={labels.novaAba}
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
  labels,
  openTopicId,
  onToggleTopic,
}: Props) {
  const { paths, containerRef, nodeRef, projectRef, topicRef, animateFor } =
    useConnectors<HTMLElement, HTMLButtonElement, HTMLDivElement>();
  const columnProps = { part, labels, openTopicId, onToggleTopic, topicRef };

  return (
    <ConnectorsContext value={animateFor}>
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
              data-active={key === openTopicId || undefined}
            />
          ))}
        </svg>
        <div className={styles.grid}>
          <TopicColumn
            {...columnProps}
            topics={part.topics.filter((topic) => topic.side === 'left')}
            side="left"
          />
          <div className={styles.node}>
            <PartNode
              ref={nodeRef}
              id={`parte-${part.number}`}
              number={part.number}
              title={part.title}
              tone={part.tone}
              summary={part.summary}
            />
          </div>
          <TopicColumn
            {...columnProps}
            topics={part.topics.filter((topic) => topic.side === 'right')}
            side="right"
          />
        </div>
        <div className={styles.project}>
          <ProjectBlock
            ref={projectRef}
            project={part.project}
            labels={labels}
          />
        </div>
      </section>
    </ConnectorsContext>
  );
}
