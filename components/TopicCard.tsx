'use client';

import type { CSSProperties, Ref } from 'react';
import type { StudyItem } from '@/lib/alura';
import type { Labels, Part, Topic } from '@/lib/schema';
import { topicDomId } from '@/lib/useUrlTopic';
import { Collapse } from './Collapse';
import { DoneCheckbox } from './DoneCheckbox';
import { TopicDetails } from './TopicDetails';
import styles from './TopicCard.module.css';

/** Como os cartões se ligam ao SidePanel do roadmap. */
export type TopicPanel = {
  id: string;
  /** Abaixo de 768px o cartão não expande: abre o painel. */
  sheet: boolean;
  /** O drawer está aberto (para o "Ver detalhes" do tópico aberto). */
  detailsOpen: boolean;
  detailsText: string;
  detailsLabel: (title: string) => string;
  onShowDetails: (topicId: string) => void;
};

type Props = {
  topic: Topic;
  tone: Part['tone'];
  open: boolean;
  onToggle: () => void;
  labels: Labels;
  /** Cursos e materiais de "Onde estudar". */
  study?: StudyItem[];
  done: boolean;
  onDoneChange: (done: boolean) => void;
  /** aria-label do checkbox, já com o título. */
  doneLabel: string;
  /** Fora do nível filtrado: esmaecido, mas no mesmo lugar e clicável. */
  dimmed?: boolean;
  panel?: TopicPanel;
  ref?: Ref<HTMLElement>;
  /** O conector mira o centro do cabeçalho, que não muda ao expandir. */
  headerRef?: Ref<HTMLElement>;
};

export function TopicCard({
  topic,
  tone,
  open,
  onToggle,
  labels,
  study,
  done,
  onDoneChange,
  doneLabel,
  dimmed = false,
  panel,
  ref,
  headerRef,
}: Props) {
  const { sigla, ariaLabel } = labels.niveis[topic.level];
  const domId = topicDomId(topic.id);
  const contentId = `${domId}-conteudo`;
  const asSheet = panel?.sheet ?? false;

  return (
    <article
      id={domId}
      className={styles.card}
      ref={ref}
      data-open={(open && !asSheet) || undefined}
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
            aria-controls={asSheet ? panel?.id : contentId}
            aria-haspopup={asSheet ? 'dialog' : undefined}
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
      {asSheet ? null : (
        <Collapse open={open} id={contentId}>
          <TopicDetails topic={topic} study={study} labels={labels}>
            {panel ? (
              <button
                type="button"
                className={styles.details}
                aria-label={panel.detailsLabel(topic.title)}
                aria-haspopup="dialog"
                aria-expanded={panel.detailsOpen}
                aria-controls={panel.id}
                data-details=""
                onClick={() => panel.onShowDetails(topic.id)}
              >
                {panel.detailsText}
              </button>
            ) : null}
          </TopicDetails>
        </Collapse>
      )}
    </article>
  );
}
