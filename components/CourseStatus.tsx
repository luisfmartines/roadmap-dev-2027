'use client';

import type { CourseStatus as Status } from '@/lib/progress';
import type { AluraLabels } from '@/lib/schema';
import { useSlidingPill } from '@/lib/useSlidingPill';
import styles from './CourseStatus.module.css';

export const COURSE_STATUSES: Status[] = ['todo', 'doing', 'done'];

type Props = {
  value: Status;
  onChange: (status: Status) => void;
  /** aria-label do grupo, ex.: "Status de Formação Next.js". */
  label: string;
  options: AluraLabels['cursos']['opcoes'];
  /** false dentro de uma seção fechada: a pílula espera para ser medida. */
  visible: boolean;
};

/**
 * Seletor de três estados no desenho do filtro de nível: botões com
 * aria-pressed e a pílula deslizante, com a cor do estado.
 */
export function CourseStatus({
  value,
  onChange,
  label,
  options,
  visible,
}: Props) {
  const { listRef, style, ready } = useSlidingPill<HTMLDivElement>(
    'button[aria-pressed="true"]',
    value,
    visible,
  );

  return (
    <div
      ref={listRef}
      role="group"
      aria-label={label}
      className={styles.group}
      data-status={value}
      data-measured={style ? '' : undefined}
      data-ready={ready ? '' : undefined}
    >
      {style ? (
        <span className={styles.pill} aria-hidden="true" style={style} />
      ) : null}
      {COURSE_STATUSES.map((status) => (
        <button
          key={status}
          type="button"
          className={styles.option}
          aria-pressed={status === value}
          onClick={() => onChange(status)}
        >
          {options[status]}
        </button>
      ))}
    </div>
  );
}
