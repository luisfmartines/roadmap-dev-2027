'use client';

import {
  useEffect,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type Ref,
} from 'react';
import { PROJECT_KEY } from '@/lib/connectors';
import { partsCount, useProgress, type Count } from '@/lib/progress';
import type { QuarterPart } from '@/lib/quarters';
import type { Quarter, QuarterLabels } from '@/lib/schema';
import { ConnectorsContext, useConnectors } from '@/lib/useConnectors';
import { useCurrentQuarter } from '@/lib/useCurrentQuarter';
import { useRevealOnce } from '@/lib/useRevealOnce';
import { QuarterCard } from './QuarterCard';
import styles from './QuarterTimeline.module.css';

export type TimelineQuarter = { quarter: Quarter; parts: QuarterPart[] };

type Props = { items: TimelineQuarter[]; labels: QuarterLabels };

function nodeDomId(id: Quarter['id']): string {
  return `trimestre-no-${id.toLowerCase()}`;
}

/** Nó do trimestre no desenho do PartNode: número, meses e a barra. */
function QuarterNode({
  quarter,
  count,
  current,
  ref,
}: {
  quarter: Quarter;
  count: Count;
  current: boolean;
  ref: Ref<HTMLDivElement>;
}) {
  // Decorativo: o cartão ao lado repete o texto e é quem abre e fecha.
  return (
    <div
      ref={ref}
      id={nodeDomId(quarter.id)}
      className={styles.node}
      data-testid="quarter-node"
      data-current={current || undefined}
      aria-hidden="true"
      style={{ '--progress': count.done / count.total } as CSSProperties}
    >
      <span className={styles.chip}>{quarter.id}</span>
      <span className={styles.title}>{quarter.months}</span>
      <span className={styles.bar} />
    </div>
  );
}

function QuarterRow({
  item,
  index,
  nextId,
  labels,
  current,
  open,
  onToggle,
}: {
  item: TimelineQuarter;
  index: number;
  /** Próximo trimestre: a curva desce do nó deste até o nó dele. */
  nextId: Quarter['id'] | null;
  labels: QuarterLabels;
  current: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const { quarter, parts } = item;
  const { progress } = useProgress();
  const count = partsCount(parts, progress);
  const { paths, containerRef, nodeRef, projectRef, topicRef, animateFor } =
    useConnectors<HTMLLIElement, HTMLDivElement, HTMLElement>();

  // O "projeto" do hook é o nó do trimestre seguinte, que está em outra
  // linha: pega o elemento depois que todas as linhas estão no DOM.
  useEffect(() => {
    projectRef.current = nextId
      ? document.getElementById(nodeDomId(nextId))
      : null;
    animateFor(0);
  }, [nextId, projectRef, animateFor]);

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
            '--tone': `var(--${quarter.tone}-600)`,
            '--tone-soft': `var(--${quarter.tone}-100)`,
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
          <QuarterNode
            ref={nodeRef}
            quarter={quarter}
            count={count}
            current={current}
          />
        </div>
        <div className={styles.cardCell}>
          <QuarterCard
            ref={topicRef(quarter.id, 'right', 'card')}
            headerRef={topicRef(quarter.id, 'right', 'header')}
            quarter={quarter}
            parts={parts}
            labels={labels}
            count={count}
            open={open}
            onToggle={onToggle}
            current={current}
          />
        </div>
      </li>
    </ConnectorsContext>
  );
}

/**
 * Linha do tempo vertical: um nó por trimestre, ligado ao seguinte e ao seu
 * cartão por curvas (useConnectors, uma instância por linha).
 */
export function QuarterTimeline({ items, labels }: Props) {
  const current = useCurrentQuarter(labels.ano);
  const [open, setOpen] = useState<readonly Quarter['id'][]>([]);
  const { ref, revealed } = useRevealOnce<HTMLOListElement>();

  const toggle = (id: Quarter['id']) =>
    setOpen((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );

  return (
    <ol
      ref={ref}
      className={styles.timeline}
      data-revealed={revealed || undefined}
    >
      {items.map((item, index) => (
        <QuarterRow
          key={item.quarter.id}
          item={item}
          index={index}
          nextId={items[index + 1]?.quarter.id ?? null}
          labels={labels}
          current={item.quarter.id === current}
          open={open.includes(item.quarter.id)}
          onToggle={() => toggle(item.quarter.id)}
        />
      ))}
    </ol>
  );
}
