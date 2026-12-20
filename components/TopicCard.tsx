'use client';

import type { CSSProperties, Ref } from 'react';
import type { LevelLabels, Part, Topic } from '@/lib/schema';
import { topicDomId } from '@/lib/useUrlTopic';
import { Collapse } from './Collapse';
import { DoneCheckbox } from './DoneCheckbox';
import { ResourceCard } from './ResourceCard';
import styles from './TopicCard.module.css';

type Props = {
  topic: Topic;
  tone: Part['tone'];
  open: boolean;
  onToggle: () => void;
  levelLabels: LevelLabels;
  newTabLabel: string;
  done: boolean;
  onDoneChange: (done: boolean) => void;
  /** aria-label do checkbox, já com o título. */
  doneLabel: string;
  /** Fora do nível filtrado: esmaecido, mas no mesmo lugar e clicável. */
  dimmed?: boolean;
  ref?: Ref<HTMLElement>;
  /** O conector mira o centro do cabeçalho, que não muda ao expandir. */
  headerRef?: Ref<HTMLElement>;
};

export function TopicCard({
  topic,
  tone,
  open,
  onToggle,
  levelLabels,
  newTabLabel,
  done,
  onDoneChange,
  doneLabel,
  dimmed = false,
  ref,
  headerRef,
}: Props) {
  const { sigla, ariaLabel } = levelLabels[topic.level];
  const domId = topicDomId(topic.id);
  const contentId = `${domId}-conteudo`;

  return (
    <article
      id={domId}
      className={styles.card}
      ref={ref}
      data-open={open || undefined}
      data-done={done || undefined}
      data-dimmed={dimmed || undefined}
      style={{ '--tone-soft': `var(--${tone}-100)` } as CSSProperties}
    >
      <header className={styles.header} ref={headerRef}>
        <DoneCheckbox
          checked={done}
          onChange={onDoneChange}
          label={doneLabel}
        />
        <h3 className={styles.title}>
          {/* O ::after do botão cobre o cabeçalho inteiro: o clique em
              qualquer ponto dele (inclusive no selo) abre o tópico. */}
          <button
            type="button"
            className={styles.trigger}
            aria-expanded={open}
            aria-controls={contentId}
            onClick={onToggle}
          >
            {topic.title}
          </button>
        </h3>
        <span
          className={styles.level}
          data-level={topic.level}
          role="img"
          aria-label={ariaLabel}
        >
          {sigla}
        </span>
      </header>
      <Collapse open={open} id={contentId}>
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
        </div>
      </Collapse>
    </article>
  );
}
