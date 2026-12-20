'use client';

import { fillTemplate, progressStore, useProgress } from '@/lib/progress';
import type { AluraCourse, AluraLabels } from '@/lib/schema';
import { CourseStatus } from './CourseStatus';
import { ExternalLink } from './ExternalLink';
import styles from './AluraTable.module.css';

type Props = {
  courses: AluraCourse[];
  labels: AluraLabels['cursos'];
  newTabLabel: string;
  /** id do título da seção, que dá nome à tabela. */
  labelledBy: string;
};

/**
 * Cursos de uma parte com o status salvo em progress.courses e um selo com a
 * carreira de origem e o nível (ou "Avulso"). Tabela no
 * desktop; abaixo de 768px, o CSS transforma cada linha num cartão.
 */
export function CourseTable({
  courses,
  labels,
  newTabLabel,
  labelledBy,
}: Props) {
  const { progress } = useProgress();

  return (
    <table className={styles.table} aria-labelledby={labelledBy}>
      <thead>
        <tr>
          <th scope="col">{labels.curso}</th>
          <th scope="col" className={styles.narrow}>
            {labels.carga}
          </th>
          <th scope="col" className={styles.narrow}>
            {labels.status}
          </th>
        </tr>
      </thead>
      <tbody>
        {courses.map((course) => {
          const status = progress.courses[course.id] ?? 'todo';
          return (
            <tr key={course.id} data-status={status}>
              <td className={styles.name}>
                <ExternalLink href={course.url} newTabLabel={newTabLabel}>
                  {course.name}
                </ExternalLink>{' '}
                <span
                  className={styles.career}
                  data-avulso={course.careerLevel === '—' ? '' : undefined}
                >
                  <span className={styles.srOnly}>{labels.rotuloSelo} </span>
                  {course.careerLevel === '—'
                    ? course.career
                    : fillTemplate(labels.selo, {
                        carreira: course.career,
                        nivel: course.careerLevel,
                      })}
                </span>
              </td>
              <td
                className={styles.meta}
                data-label={labels.carga}
                data-empty={course.hours ? undefined : ''}
              >
                {course.hours ?? labels.semCarga}
              </td>
              <td className={styles.status}>
                <CourseStatus
                  value={status}
                  onChange={(next) => progressStore.setCourse(course.id, next)}
                  label={fillTemplate(labels.rotuloStatus, {
                    curso: course.name,
                  })}
                  options={labels.opcoes}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
