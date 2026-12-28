'use client';

import { useRef, type KeyboardEvent, type Ref } from 'react';
import { fillTemplate, type Count } from '@/lib/progress';
import type { Stage, StageLabels } from '@/lib/schema';
import type { StagePart } from '@/lib/stages';
import { Collapse } from './Collapse';
import { ChevronIcon, FlagIcon } from './icons';
import styles from './StageCard.module.css';
import { StagePartChips } from './StagePartChips';

type Props = {
  stage: Stage;
  parts: StagePart[];
  labels: StageLabels;
  /** Tópicos + projetos feitos nas partes vinculadas. */
  count: Count;
  open: boolean;
  onToggle: () => void;
  /** Primeira etapa com item pendente: borda no tom e o selo "Agora". */
  current: boolean;
  ref?: Ref<HTMLElement>;
  /** O conector mira o centro do cabeçalho, que não muda ao expandir. */
  headerRef?: Ref<HTMLElement>;
};

export function stageDomId(number: Stage['number']): string {
  return `etapa-${number}`;
}

export function StageCard({
  stage,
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
  const domId = stageDomId(stage.number);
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
      data-testid="stage-card"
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
            <span className={styles.chip}>
              {fillTemplate(labels.etapa, { numero: stage.number })}
            </span>{' '}
            <span className={styles.title}>{stage.title}</span>
            {current ? (
              <>
                {' '}
                <span className={styles.now} data-testid="stage-now">
                  {labels.agora}
                </span>
              </>
            ) : null}
          </button>
        </h2>
        <ChevronIcon className={styles.chevron} size={16} />
      </header>

      <div className={styles.summary}>
        <p className={styles.advance}>
          <span className={styles.term}>{labels.avance}</span>{' '}
          <span>{stage.advanceWhen}</span>
        </p>
        <div className={styles.progress}>
          <div
            className={styles.track}
            role="progressbar"
            aria-label={fillTemplate(labels.barra, { etapa: stage.number })}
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
              <StagePartChips parts={parts} />
            </dd>
          </div>
          <div>
            <dt className={styles.term}>{labels.cursos}</dt>
            <dd>
              {stage.courses.length > 0 ? (
                <ul className={styles.courses}>
                  {stage.courses.map((course) => (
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
            <dd className={styles.text}>{stage.deliverable}</dd>
          </div>
          {stage.milestones.length > 0 ? (
            <div>
              <dt className={styles.term}>{labels.marcos}</dt>
              <dd>
                <ul className={styles.milestones}>
                  {stage.milestones.map((milestone) => (
                    <li key={milestone}>
                      <FlagIcon className={styles.flag} size={14} />
                      {milestone}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </Collapse>
    </article>
  );
}
