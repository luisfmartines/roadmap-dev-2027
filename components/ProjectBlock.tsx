import type { Ref } from 'react';
import type { Project } from '@/lib/schema';
import { ChevronIcon, PencilIcon } from './icons';
import styles from './ProjectBlock.module.css';

type Props = Pick<Project, 'title'> & {
  label: string;
  ref?: Ref<HTMLButtonElement>;
};

export function ProjectBlock({ title, label, ref }: Props) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.block}
      data-testid="project-block"
      aria-expanded={false}
    >
      <span className={styles.icon}>
        <PencilIcon size={14} />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        <span className={styles.title}>{title}</span>
      </span>
      <ChevronIcon className={styles.chevron} size={16} />
    </button>
  );
}
