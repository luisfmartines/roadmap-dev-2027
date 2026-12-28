'use client';

import { useId, type CSSProperties, type ReactNode } from 'react';
import type { CurrentCourse } from '@/lib/courses';
import type { CourseLabels, Labels, Part } from '@/lib/schema';
import { fillTemplate } from '@/lib/template';
import { ExternalIcon } from './icons';
import styles from './NextCourse.module.css';

type Props = {
  /** O curso da vez, ou null com a fase 1 toda feita. */
  current: CurrentCourse | null;
  /** Tom da parte do curso. */
  tone?: Part['tone'];
  /** false antes de ler o progresso salvo: o cartão só reserva a altura. */
  ready: boolean;
  /** Clique no nome: leva ao curso na lista. */
  onShow: () => void;
  labels: CourseLabels['topo'];
  siteLabels: Pick<Labels, 'novaAba' | 'carga'>;
  /** Seletor de status, o mesmo dos cards da lista. */
  children?: ReactNode;
};

/** Cartão "Próximo curso", no topo da aba Cursos. */
export function NextCourse({
  current,
  tone,
  ready,
  onShow,
  labels,
  siteLabels,
  children,
}: Props) {
  const labelId = useId();

  if (!ready) return <div className={styles.card} aria-hidden="true" />;
  if (!current) {
    return (
      <div className={styles.card}>
        <p className={styles.allDone}>{labels.tudoFeito}</p>
      </div>
    );
  }

  const { course, doing } = current;
  return (
    <section
      className={styles.card}
      aria-labelledby={labelId}
      data-testid="next-course"
      style={
        {
          '--tone': `var(--${tone}-600)`,
          '--tone-soft': `var(--${tone}-100)`,
        } as CSSProperties
      }
    >
      {/* Ao concluir, o foco fica no seletor e o leitor de tela ouve o novo. */}
      <div className={styles.text} aria-live="polite">
        <p id={labelId} className={styles.label}>
          {doing ? labels.continuar : labels.proximo}
        </p>
        <button type="button" className={styles.name} onClick={onShow}>
          {course.name}
        </button>
        <p className={styles.meta}>
          {[
            fillTemplate(labels.parte, { parte: course.partNumber }),
            course.origin,
            ...(course.hours === null
              ? []
              : [fillTemplate(siteLabels.carga, { horas: course.hours })]),
          ].join(' · ')}
        </p>
      </div>
      <div className={styles.actions}>
        <a
          className={styles.open}
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {labels.abrir}
          <span className={styles.srOnly}>
            : {course.name} ({siteLabels.novaAba})
          </span>
          <ExternalIcon size={12} />
        </a>
        {children}
      </div>
    </section>
  );
}
