import type { ReactNode } from 'react';
import type { CourseItem } from '@/lib/schema';
import styles from './FreeCourseCard.module.css';

export type FreeCourse = {
  course: CourseItem;
  /** Títulos dos tópicos que o curso ensina. */
  topics: string[];
};

type Props = FreeCourse & {
  id: string;
  isNext: boolean;
  labels: { ensina: string; ingles: string };
  newTabLabel: string;
  /** Seletor de status: fica acima do link, que cobre o card inteiro. */
  children: ReactNode;
};

/** Card de um curso gratuito: o card inteiro abre o site em nova aba. */
export function FreeCourseCard({
  course,
  topics,
  id,
  isNext,
  labels,
  newTabLabel,
  children,
}: Props) {
  return (
    <article
      id={id}
      className={styles.card}
      data-testid="free-card"
      data-next={isNext || undefined}
    >
      <div className={styles.header}>
        <span className={styles.initial} aria-hidden="true">
          {course.provider.charAt(0).toLocaleUpperCase('pt-BR')}
        </span>
        <p className={styles.provider}>{course.provider}</p>
      </div>
      <h3 className={styles.name}>
        {/* O ::after do link cobre o card. */}
        <a
          className={styles.link}
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {course.name}
          <span className={styles.srOnly}> ({newTabLabel})</span>
        </a>
      </h3>
      <p className={styles.meta}>
        <span className={styles.kind}>{course.kind}</span>
        {course.language === 'en' ? <span>{labels.ingles}</span> : null}
      </p>
      <ul className={styles.topics} aria-label={labels.ensina}>
        {topics.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
      <div className={styles.status}>{children}</div>
    </article>
  );
}
