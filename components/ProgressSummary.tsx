'use client';

import {
  fillTemplate,
  levelCounts,
  projectCount,
  topicCount,
  useProgress,
} from '@/lib/progress';
import type { Labels, Level, Part } from '@/lib/schema';
import { LevelFilter } from './LevelFilter';
import styles from './ProgressSummary.module.css';

type Props = { parts: Part[]; labels: Labels['progresso'] };

const LEVELS: Level[] = ['jr', 'pleno', 'senior'];

/** Contador do topo: total, barra fina, progresso por nível e o filtro. */
export function ProgressSummary({ parts, labels }: Props) {
  const { progress } = useProgress();
  const topics = topicCount(parts, progress);
  const projects = projectCount(parts, progress);
  const byLevel = levelCounts(parts, progress);
  // Nível sem nenhum tópico não aparece no contador nem no filtro.
  const levels = LEVELS.filter((level) => byLevel[level].total > 0);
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
      <p className={styles.levels}>
        {levels
          .map((level) =>
            fillTemplate(labels.porNivel, {
              nivel: labels.filtro[level],
              feitos: byLevel[level].done,
              total: byLevel[level].total,
            }),
          )
          .join(' · ')}
      </p>
      <LevelFilter
        value={progress.filter}
        filters={['todos', ...levels]}
        labels={labels.filtro}
      />
    </div>
  );
}
