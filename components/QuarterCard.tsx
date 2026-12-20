'use client';

import Link from 'next/link';
import {
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type Ref,
} from 'react';
import { fillTemplate, type Count } from '@/lib/progress';
import type { QuarterPart } from '@/lib/quarters';
import type { Quarter, QuarterLabels } from '@/lib/schema';
import { Collapse } from './Collapse';
import { ChevronIcon, FlagIcon } from './icons';
import styles from './QuarterCard.module.css';

type Props = {
  quarter: Quarter;
  parts: QuarterPart[];
  labels: QuarterLabels;
  /** Tópicos + projetos feitos nas partes vinculadas. */
  count: Count;
  open: boolean;
  onToggle: () => void;
  /** Trimestre da data atual: borda no tom e o selo "Agora". */
  current: boolean;
  ref?: Ref<HTMLElement>;
  /** O conector mira o centro do cabeçalho, que não muda ao expandir. */
  headerRef?: Ref<HTMLElement>;
};

export function quarterDomId(id: Quarter['id']): string {
  return `trimestre-${id.toLowerCase()}`;
}

export function QuarterCard({
  quarter,
  parts,
  labels,
  count,
  open,
  onToggle,
  current,
  ref,
  headerRef,
}: Props) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const domId = quarterDomId(quarter.id);
  const contentId = `${domId}-conteudo`;
  const countText = fillTemplate(labels.progresso, {
    feitos: count.done,
    total: count.total,
  });

  // Esc com o foco em qualquer ponto do cartão fecha e devolve o foco ao
  // botão (o conteúdo fechado fica inert).
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Escape' || !open || event.defaultPrevented) return;
    event.preventDefault();
    onToggle();
    triggerRef.current?.focus();
  };

  return (
    <article
      id={domId}
      ref={ref}
      className={styles.card}
      data-testid="quarter-card"
      data-open={open || undefined}
      data-current={current || undefined}
      onKeyDown={onKeyDown}
    >
      <header className={styles.header} ref={headerRef}>
        <h2 className={styles.heading}>
          {/* O ::after do botão cobre o cabeçalho inteiro. */}
          <button
            ref={triggerRef}
            type="button"
            className={styles.trigger}
            aria-expanded={open}
            aria-controls={contentId}
            onClick={onToggle}
          >
            {/* Os espaços separam as palavras no nome acessível; no flex
                eles não ocupam lugar. */}
            <span className={styles.chip}>{quarter.id}</span>{' '}
            <span className={styles.months}>{quarter.months}</span>
            {current ? (
              <>
                {' '}
                <span className={styles.now} data-testid="quarter-now">
                  {labels.agora}
                </span>
              </>
            ) : null}
          </button>
        </h2>
        <ChevronIcon className={styles.chevron} size={16} />
      </header>

      <div className={styles.summary}>
        <p className={styles.focus}>
          <span className={styles.term}>{labels.foco}</span> {quarter.focus}
        </p>
        <div className={styles.progress}>
          <div
            className={styles.track}
            role="progressbar"
            aria-label={fillTemplate(labels.barra, { trimestre: quarter.id })}
            aria-valuemin={0}
            aria-valuemax={count.total}
            aria-valuenow={count.done}
            aria-valuetext={countText}
          >
            <span
              className={styles.fill}
              style={{ transform: `scaleX(${count.done / count.total})` }}
            />
          </div>
          <span className={styles.count} aria-hidden="true">
            {countText}
          </span>
        </div>
      </div>

      <Collapse open={open} id={contentId}>
        <dl className={styles.facts}>
          <div>
            <dt className={styles.term}>{labels.partes}</dt>
            <dd>
              <ul className={styles.parts}>
                {parts.map((part) => (
                  <li key={part.number}>
                    <Link
                      href={part.href}
                      className={styles.part}
                      style={
                        {
                          '--part-tone': `var(--${part.tone}-600)`,
                          '--part-tone-soft': `var(--${part.tone}-100)`,
                        } as CSSProperties
                      }
                    >
                      <span className={styles.partNumber}>{part.number}</span>{' '}
                      <span className={styles.partTitle}>{part.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className={styles.term}>{labels.cursos}</dt>
            <dd>
              {quarter.courses.length > 0 ? (
                <ul className={styles.courses}>
                  {quarter.courses.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              ) : (
                <p className={styles.empty}>{labels.semCursos}</p>
              )}
            </dd>
          </div>
          <div>
            <dt className={styles.term}>{labels.entregavel}</dt>
            <dd className={styles.text}>{quarter.deliverable}</dd>
          </div>
          <div>
            <dt className={styles.term}>{labels.marcos}</dt>
            <dd>
              <ul className={styles.milestones}>
                {quarter.milestones.map((milestone) => (
                  <li key={milestone}>
                    <FlagIcon className={styles.flag} size={14} />
                    {milestone}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Collapse>
    </article>
  );
}
