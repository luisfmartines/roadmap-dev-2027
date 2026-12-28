'use client';

import {
  fillTemplate,
  partsOfPhase,
  projectCount,
  topicCount,
  useProgress,
} from '@/lib/progress';
import type { Labels, Part } from '@/lib/schema';
import styles from './ProgressSummary.module.css';

type Props = {
  /** Todas as partes; as da fase 1 são separadas aqui. */
  parts: Part[];
  labels: Labels['progresso'];
};

/** Contador do topo: total e barra fina, só da fase 1. */
export function ProgressSummary({ parts, labels }: Props) {
  const { progress } = useProgress();
  const phase1 = partsOfPhase(parts, 1);
  const topics = topicCount(phase1, progress);
  const projects = projectCount(phase1, progress);
  const done = topics.done + projects.done;
  const total = topics.total + projects.total;

  const summary = fillTemplate(labels.resumo, {
    feitos: topics.done,
    total: topics.total,
    projetosFeitos: projects.done,
    projetos: projects.total,
  });

  return (
    <div className={styles.summary}>
      <p className={styles.count} data-testid="progress-summary">
        {summary}
      </p>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={labels.barraTotal}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={summary}
      >
        <span
          className={styles.fill}
          style={{ transform: `scaleX(${done / total})` }}
        />
      </div>
    </div>
  );
}
