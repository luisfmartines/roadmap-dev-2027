import type { ReactNode } from 'react';
import type { CourseStatus } from '@/lib/progress';
import type { CourseItem, Labels } from '@/lib/schema';
import { fillTemplate } from '@/lib/template';
import { ExternalLink } from './ExternalLink';
import styles from './CourseCard.module.css';

type Props = {
  course: CourseItem;
  status: CourseStatus;
  labels: Pick<Labels, 'novaAba' | 'carga' | 'statusCurso'>;
  /** Versão do painel do tópico: sem número, e o status só como texto. */
  compact?: boolean;
  /** Lido antes do número de ordem, para leitores de tela. */
  orderLabel?: string;
  /** id do card, alvo do "Próximo curso". */
  id?: string;
  isNext?: boolean;
  /** Seletor de status. */
  children?: ReactNode;
};

/** Card de um curso, igual para Alura e gratuitos. */
export function CourseCard({
  course,
  status,
  labels,
  compact = false,
  orderLabel,
  id,
  isNext = false,
  children,
}: Props) {
  return (
    <div
      id={id}
      className={styles.card}
      data-testid="course-card"
      data-compact={compact || undefined}
      data-status={status}
      data-next={isNext || undefined}
    >
      {compact ? null : (
        <span className={styles.order}>
          <span className={styles.srOnly}>{orderLabel} </span>
          {course.order}
        </span>
      )}
      <div className={styles.body}>
        <ExternalLink href={course.url} newTabLabel={labels.novaAba}>
          {course.name}
        </ExternalLink>
        <p className={styles.meta}>
          {[
            course.origin,
            ...(course.hours === null
              ? []
              : [fillTemplate(labels.carga, { horas: course.hours })]),
            ...(compact && status !== 'todo'
              ? [labels.statusCurso[status]]
              : []),
          ].join(' · ')}
        </p>
      </div>
      {children ? <div className={styles.status}>{children}</div> : null}
    </div>
  );
}
