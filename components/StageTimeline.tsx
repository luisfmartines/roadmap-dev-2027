'use client';

import {
  useEffect,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type Ref,
} from 'react';
import { PROJECT_KEY } from '@/lib/connectors';
import {
  firstPendingStage,
  partsCount,
  useProgress,
  type Count,
} from '@/lib/progress';
import type { Stage, StageLabels } from '@/lib/schema';
import type { StagePart } from '@/lib/stages';
import { ConnectorsContext, useConnectors } from '@/lib/useConnectors';
import { useRevealOnce } from '@/lib/useRevealOnce';
import { FlagIcon } from './icons';
import { StageCard } from './StageCard';
import styles from './StageTimeline.module.css';

export type TimelineStage = { stage: Stage; parts: StagePart[] };

type Props = { items: TimelineStage[]; labels: StageLabels };

function nodeDomId(number: Stage['number']): string {
  return `etapa-no-${number}`;
}

/** Nó da etapa no desenho do PartNode: número, título e a barra. */
function StageNode({
  stage,
  count,
  current,
  ref,
}: {
  stage: Stage;
  count: Count;
  current: boolean;
  ref: Ref<HTMLDivElement>;
}) {
  // Decorativo: o cartão ao lado repete o texto e é quem abre e fecha.
  return (
    <div
      ref={ref}
      id={nodeDomId(stage.number)}
      className={styles.node}
      data-testid="stage-node"
      data-current={current || undefined}
      aria-hidden="true"
      style={{ '--progress': count.done / count.total } as CSSProperties}
    >
      <span className={styles.chip}>{stage.number}</span>
      <span className={styles.title}>{stage.title}</span>
      <span className={styles.bar} />
    </div>
  );
}

function StageRow({
  item,
  index,
  next,
  labels,
  current,
  open,
  onToggle,
}: {
  item: TimelineStage;
  index: number;
  /** Próxima etapa: a curva desce do nó desta até o nó dela. */
  next: Stage['number'] | null;
  labels: StageLabels;
  current: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const { stage, parts } = item;
  const { progress } = useProgress();
  const count = partsCount(parts, progress);
  const { paths, containerRef, nodeRef, projectRef, topicRef, animateFor } =
    useConnectors<HTMLLIElement, HTMLDivElement, HTMLElement>();

  // O "projeto" do hook é o nó da etapa seguinte, que está em outra
  // linha: pega o elemento depois que todas as linhas estão no DOM.
  useEffect(() => {
    projectRef.current = next ? document.getElementById(nodeDomId(next)) : null;
    animateFor(0);
  }, [next, projectRef, animateFor]);

  // getBoundingClientRect inclui o transform da entrada do cartão: ao fim
  // dela, mede de novo na posição final.
  const onAnimationEnd = (event: AnimationEvent) => {
    if (event.animationName === 'rise-in') animateFor(0);
  };

  return (
    <ConnectorsContext value={animateFor}>
      <li
        ref={containerRef}
        className={styles.row}
        data-current={current || undefined}
        onAnimationEnd={onAnimationEnd}
        style={
          {
            '--i': index,
            '--tone': `var(--${stage.tone}-600)`,
            '--tone-soft': `var(--${stage.tone}-100)`,
          } as CSSProperties
        }
      >
        <svg
          className={styles.connectors}
          data-testid="connectors"
          aria-hidden="true"
          focusable="false"
        >
          {paths.map(({ key, d }) => (
            <path
              key={key}
              d={d}
              className={styles.path}
              data-link={key === PROJECT_KEY ? 'next' : 'card'}
              data-active={
                (key !== PROJECT_KEY && (open || current)) || undefined
              }
            />
          ))}
        </svg>
        <div className={styles.nodeCell}>
          <StageNode
            ref={nodeRef}
            stage={stage}
            count={count}
            current={current}
          />
        </div>
        <div className={styles.cardCell}>
          <StageCard
            ref={topicRef(stage.number, 'right', 'card')}
            headerRef={topicRef(stage.number, 'right', 'header')}
            stage={stage}
            parts={parts}
            labels={labels}
            count={count}
            open={open}
            onToggle={onToggle}
            current={current}
          />
          {stage.milestones.map((milestone) => (
            <p
              key={milestone}
              className={styles.milestone}
              data-testid="stage-milestone"
            >
              <FlagIcon className={styles.flag} size={14} />
              {milestone}
            </p>
          ))}
        </div>
      </li>
    </ConnectorsContext>
  );
}

/**
 * Linha do tempo vertical: um nó por etapa, ligado ao seguinte e ao seu
 * cartão por curvas (useConnectors, uma instância por linha).
 */
export function StageTimeline({ items, labels }: Props) {
  const { progress, ready } = useProgress();
  // No servidor e na hidratação ainda não se sabe o que está feito: o
  // destaque entra no render seguinte.
  const current = ready
    ? firstPendingStage(items, progress)?.stage.number
    : undefined;
  const [open, setOpen] = useState<readonly Stage['number'][]>([]);
  // São 8 linhas: a lista entra assim que qualquer parte dela aparece.
  const { ref, revealed } = useRevealOnce<HTMLOListElement>(0);

  const toggle = (number: Stage['number']) =>
    setOpen((numbers) =>
      numbers.includes(number)
        ? numbers.filter((item) => item !== number)
        : [...numbers, number],
    );

  return (
    <ol
      ref={ref}
      className={styles.timeline}
      data-revealed={revealed || undefined}
    >
      {items.map((item, index) => (
        <StageRow
          key={item.stage.number}
          item={item}
          index={index}
          next={items[index + 1]?.stage.number ?? null}
          labels={labels}
          current={item.stage.number === current}
          open={open.includes(item.stage.number)}
          onToggle={() => toggle(item.stage.number)}
        />
      ))}
    </ol>
  );
}
