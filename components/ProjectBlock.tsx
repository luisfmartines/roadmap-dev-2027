'use client';

import { useId, useState, type Ref } from 'react';
import type { Labels, Project } from '@/lib/schema';
import { closeOnEscape } from '@/lib/closeOnEscape';
import { Collapse } from './Collapse';
import { DoneCheckbox } from './DoneCheckbox';
import { ChevronIcon, PencilIcon } from './icons';
import styles from './ProjectBlock.module.css';

type Props = {
  project: Project;
  labels: Pick<
    Labels,
    'projeto' | 'requisitos' | 'stack' | 'repositorio' | 'entregavel'
  >;
  done: boolean;
  onDoneChange: (done: boolean) => void;
  /** aria-label do checkbox, já com o título. */
  doneLabel: string;
  ref?: Ref<HTMLDivElement>;
};

export function ProjectBlock({
  project,
  labels,
  done,
  onDoneChange,
  doneLabel,
  ref,
}: Props) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <div
      ref={ref}
      className={styles.block}
      data-done={done || undefined}
      onKeyDown={closeOnEscape(open, () => setOpen(false))}
    >
      {/* Irmão do gatilho, não filho: um botão não pode conter outro, e o
          closeOnEscape procura o gatilho como filho direto do bloco. */}
      <DoneCheckbox
        className={styles.done}
        checked={done}
        onChange={onDoneChange}
        label={doneLabel}
      />
      <button
        type="button"
        className={styles.trigger}
        data-testid="project-block"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.icon}>
          <PencilIcon size={14} />
        </span>
        <span className={styles.text}>
          <span className={styles.label}>{labels.projeto}</span>
          <span className={styles.title}>{project.title}</span>
        </span>
        <ChevronIcon className={styles.chevron} size={16} />
      </button>
      <Collapse open={open} id={detailsId}>
        <div className={styles.details}>
          <p className={styles.summary}>{project.summary}</p>
          <dl className={styles.facts}>
            <div>
              <dt className={styles.term}>{labels.requisitos}</dt>
              <dd>
                <ul className={styles.requirements}>
                  {project.requirements.map((requirement) => (
                    <li key={requirement}>{requirement}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className={styles.term}>{labels.stack}</dt>
              <dd>
                <ul className={styles.stack}>
                  {project.stack.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className={styles.term}>{labels.repositorio}</dt>
              <dd className={styles.deliverable}>{project.repository}</dd>
            </div>
            <div>
              <dt className={styles.term}>{labels.entregavel}</dt>
              <dd className={styles.deliverable}>{project.deliverable}</dd>
            </div>
          </dl>
        </div>
      </Collapse>
    </div>
  );
}
