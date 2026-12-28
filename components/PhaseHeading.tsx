'use client';

import {
  fillTemplate,
  partsOfPhase,
  projectCount,
  topicCount,
  useProgress,
} from '@/lib/progress';
import type { Labels, Part, Phase } from '@/lib/schema';
import styles from './PhaseHeading.module.css';

type Props = {
  phase: Phase;
  /** Todas as partes; as da fase são separadas aqui. */
  parts: Part[];
  labels: Pick<Labels, 'fases' | 'progresso'>;
};

/**
 * Título de uma fase no roadmap. A fase 1 é contada no topo da página; as
 * outras mostram aqui o próprio contador.
 */
export function PhaseHeading({ phase, parts, labels }: Props) {
  const { progress } = useProgress();
  const own = partsOfPhase(parts, phase);
  const topics = topicCount(own, progress);
  const projects = projectCount(own, progress);

  return (
    <div className={styles.heading} data-testid="phase-heading">
      <h2 className={styles.title}>{labels.fases[phase]}</h2>
      {phase === 1 ? null : (
        <p className={styles.count}>
          {fillTemplate(labels.progresso.resumo, {
            feitos: topics.done,
            total: topics.total,
            projetosFeitos: projects.done,
            projetos: projects.total,
          })}
        </p>
      )}
    </div>
  );
}
