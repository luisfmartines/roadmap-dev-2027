'use client';

import { useId } from 'react';
import { useProgress } from '@/lib/progress';
import type { CourseItem, Labels } from '@/lib/schema';
import { CourseCard } from './CourseCard';
import styles from './StudyList.module.css';

type Props = {
  items: CourseItem[];
  labels: Labels;
};

/** "Onde estudar": os cursos do tópico, no mesmo card da aba Cursos. */
export function StudyList({ items, labels }: Props) {
  const titleId = useId();
  const { progress } = useProgress();

  return (
    <div className={styles.study} data-testid="study">
      <p id={titleId} className={styles.title}>
        {labels.estudo.titulo}
      </p>
      <ul className={styles.list} aria-labelledby={titleId}>
        {items.map((course) => (
          <li key={course.id}>
            <CourseCard
              course={course}
              status={progress.courses[course.id] ?? 'todo'}
              labels={labels}
              compact
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
