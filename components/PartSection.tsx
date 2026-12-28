'use client';

import type { AnimationEvent, CSSProperties } from 'react';
import {
  fillTemplate,
  partCount,
  progressStore,
  useProgress,
  type Progress,
} from '@/lib/progress';
import { coursePartId, type PartCourseSummary } from '@/lib/courses';
import type { CourseItem, Labels, Part, Topic } from '@/lib/schema';
import { ConnectorsContext, useConnectors } from '@/lib/useConnectors';
import { useRevealOnce } from '@/lib/useRevealOnce';
import { PartNode } from './PartNode';
import { ProjectBlock } from './ProjectBlock';
import { TopicCard, type TopicPanel } from './TopicCard';
import styles from './PartSection.module.css';

type Props = {
  part: Part;
  labels: Labels;
  /** Tópico aberto nesta parte: sua curva ganha a cor da parte. */
  openTopicId?: string;
  onToggleTopic?: (topicId: string) => void;
  /** Painel que mostra o tópico; sem ele, os cartões só expandem. */
  panel?: TopicPanel;
  /** Cursos desta parte; sem eles, o nó não mostra o link. */
  courses?: PartCourseSummary;
  /** id do tópico → cursos de "Onde estudar". */
  studyByTopic?: Record<string, CourseItem[]>;
};

type TopicRef = ReturnType<typeof useConnectors>['topicRef'];

/** Posição na entrada escalonada: nó = 0, tópicos 1…n, projeto = n + 1. */
function stagger(i: number): CSSProperties {
  return { '--i': i } as CSSProperties;
}

function TopicColumn({
  topics,
  side,
  part,
  labels,
  openTopicId,
  onToggleTopic,
  panel,
  studyByTopic,
  topicRef,
  progress,
}: Omit<Props, 'part'> & {
  topics: Topic[];
  side: Topic['side'];
  part: Part;
  topicRef: TopicRef;
  progress: Progress;
}) {
  return (
    <ul
      className={styles.column}
      data-side={side}
      style={{ '--guide': `var(--${part.tone}-100)` } as CSSProperties}
    >
      {topics.map((topic) => (
        <li
          key={topic.id}
          className={`${styles.item} ${styles.reveal}`}
          style={stagger(part.topics.indexOf(topic) + 1)}
        >
          <TopicCard
            topic={topic}
            tone={part.tone}
            open={topic.id === openTopicId}
            onToggle={() => onToggleTopic?.(topic.id)}
            labels={labels}
            study={studyByTopic?.[topic.id]}
            done={progress.topics[topic.id] === true}
            onDoneChange={(done) => progressStore.setTopic(topic.id, done)}
            doneLabel={fillTemplate(labels.progresso.marcarFeito, {
              titulo: topic.title,
            })}
            dimmed={
              progress.filter !== 'todos' && progress.filter !== topic.level
            }
            panel={panel}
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
  panel,
  courses,
  studyByTopic,
}: Props) {
  const { paths, containerRef, nodeRef, projectRef, topicRef, animateFor } =
    useConnectors<HTMLElement, HTMLButtonElement, HTMLDivElement>();
  const { ref: revealRef, revealed } = useRevealOnce<HTMLElement>();
  const { progress, ready } = useProgress();
  const columnProps = {
    part,
    labels,
    openTopicId,
    onToggleTopic,
    panel,
    studyByTopic,
    topicRef,
    progress,
  };

  const sectionRef = (element: HTMLElement | null) => {
    containerRef.current = element;
    revealRef.current = element;
  };

  // As curvas são medidas com getBoundingClientRect, que inclui o transform
  // da entrada: ao fim de cada animação, mede de novo na posição final.
  const onAnimationEnd = (event: AnimationEvent) => {
    if (event.animationName === 'rise-in') animateFor(0);
  };

  return (
    <ConnectorsContext value={animateFor}>
      <section
        ref={sectionRef}
        className={styles.section}
        aria-labelledby={`no-parte-${part.number}`}
        data-revealed={revealed || undefined}
        onAnimationEnd={onAnimationEnd}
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
          <div className={`${styles.node} ${styles.reveal}`} style={stagger(0)}>
            <PartNode
              ref={nodeRef}
              // "no-": o id "parte-NN" é das seções de /alura, e o Next mantém
              // a rota anterior no DOM (escondida) ao navegar entre abas.
              id={`no-parte-${part.number}`}
              number={part.number}
              label={part.label}
              title={part.title}
              tone={part.tone}
              summary={part.summary}
              count={partCount(part, progress)}
              ready={ready}
              completeLabel={labels.partes[part.label].concluida}
              courses={
                courses
                  ? {
                      summary: fillTemplate(
                        courses.courses === 1
                          ? labels.cursos.resumoUm
                          : labels.cursos.resumo,
                        {
                          cursos: courses.courses,
                          carga: fillTemplate(labels.carga, {
                            horas: courses.hours,
                          }),
                        },
                      ),
                      href: `/alura#${coursePartId(part.number)}`,
                      linkLabel: labels.cursos.ver,
                      linkDetail: fillTemplate(labels.partes[part.label].de, {
                        parte: part.number,
                      }),
                    }
                  : undefined
              }
            />
          </div>
          <TopicColumn
            {...columnProps}
            topics={part.topics.filter((topic) => topic.side === 'right')}
            side="right"
          />
        </div>
        <div
          className={`${styles.project} ${styles.reveal}`}
          style={stagger(part.topics.length + 1)}
        >
          <ProjectBlock
            ref={projectRef}
            project={part.project}
            labels={labels}
            done={progress.projects[part.number] === true}
            onDoneChange={(done) => progressStore.setProject(part.number, done)}
            doneLabel={fillTemplate(labels.progresso.marcarFeito, {
              titulo: part.project.title,
            })}
          />
        </div>
      </section>
    </ConnectorsContext>
  );
}
