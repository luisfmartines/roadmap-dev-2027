import type { Project } from '@/lib/schema';
import { ChevronIcon, PencilIcon } from './icons';
import styles from './ProjectBlock.module.css';

type Props = Pick<Project, 'title'> & { label: string };

export function ProjectBlock({ title, label }: Props) {
  return (
    <button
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
