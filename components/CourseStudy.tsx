'use client';

import { type CSSProperties, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import {
  COURSE_ORIGINS,
  courseDomId,
  coursePartId,
  doneCount,
  matchesOrigin,
  nextCourse,
  type CoursePart,
  type CourseStatuses,
} from '@/lib/courses';
import { prefersReducedMotion } from '@/lib/motion';
import { fillTemplate, progressStore, useProgress } from '@/lib/progress';
import type {
  CourseItem,
  CourseLabels,
  Labels as SiteLabels,
  Phase,
} from '@/lib/schema';
import { setUrlOrigin, useUrlOrigin } from '@/lib/useUrlOrigin';
import { CourseCard } from './CourseCard';
import { CourseStatus } from './CourseStatus';
import { FilterChips } from './FilterChips';
import { FreeCourseCard, type FreeCourse } from './FreeCourseCard';
import { RevealSection } from './RevealSection';
import styles from './CourseStudy.module.css';

/** Uma fase da lista, com os cursos de cada parte na ordem do plano. */
export type PhaseCourses = {
  phase: Phase;
  title: string;
  /** Carga dos cursos da Alura da fase. */
  hours: number;
  parts: { part: CoursePart; courses: CourseItem[] }[];
};

type Props = {
  phases: PhaseCourses[];
  /** Visualização "Gratuitos": só as partes que têm algum. */
  free: { part: CoursePart; courses: FreeCourse[] }[];
  /** Fase 1: o que conta na barra e no "Próximo curso". */
  plan: { courses: CourseItem[]; hours: number };
  labels: CourseLabels;
  siteLabels: Pick<SiteLabels, 'novaAba' | 'carga' | 'statusCurso'>;
};

/**
 * Aba "Cursos": progresso da fase 1, filtro de origem e a lista por fase e
 * por parte, com Alura e gratuitos juntos. "Gratuitos" troca a lista por uma
 * grade de cards.
 */
export function CourseStudy({ phases, free, plan, labels, siteLabels }: Props) {
  const { progress } = useProgress();
  const statuses = progress.courses;
  const origin = useUrlOrigin();
  const next = nextCourse(plan.courses, statuses);
  const total = doneCount(plan.courses, statuses);
  const progressText = fillTemplate(labels.topo.progresso, {
    feitos: total.done,
    total: total.total,
  });

  function goToNext() {
    if (!next) return;
    // Com um filtro que esconde o próximo curso, volta à lista inteira.
    if (!matchesOrigin(next, origin)) flushSync(() => setUrlOrigin('todos'));
    const card = document.getElementById(courseDomId(next.id));
    card?.scrollIntoView({
      block: 'center',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
    card?.querySelector('a')?.focus({ preventScroll: true });
  }

  const status = (course: CourseItem) => (
    <CourseStatus
      value={statuses[course.id] ?? 'todo'}
      onChange={(value) => progressStore.setCourse(course.id, value)}
      label={fillTemplate(labels.rotuloStatus, { curso: course.name })}
      options={siteLabels.statusCurso}
    />
  );

  return (
    <>
      <div className={styles.overview}>
        <p className={styles.totals}>
          {fillTemplate(labels.topo.totais, {
            itens: total.total,
            carga: fillTemplate(siteLabels.carga, { horas: plan.hours }),
          })}
        </p>
        <div className={styles.bar}>
          <p data-testid="course-progress">{progressText}</p>
          <div
            className={styles.track}
            role="progressbar"
            aria-label={labels.topo.barra}
            aria-valuemin={0}
            aria-valuemax={total.total}
            aria-valuenow={total.done}
            aria-valuetext={progressText}
          >
            <span
              className={styles.fill}
              style={{
                transform: `scaleX(${total.total ? total.done / total.total : 0})`,
              }}
            />
          </div>
        </div>
        {next ? (
          <button
            type="button"
            className={styles.next}
            onClick={goToNext}
            data-testid="next-course"
          >
            <span className={styles.nextLabel}>{labels.topo.proximo}</span>
            <span className={styles.nextItem}>
              {fillTemplate(labels.topo.item, {
                ordem: next.order,
                curso: next.name,
              })}
            </span>
          </button>
        ) : (
          <p className={styles.allDone}>{labels.topo.tudoFeito}</p>
        )}
        <FilterChips
          value={origin}
          options={COURSE_ORIGINS}
          labels={labels.filtro}
          label={labels.filtro.rotulo}
          onChange={setUrlOrigin}
        />
      </div>

      {origin === 'gratuitos' ? (
        <div key="gratuitos" className={styles.parts} data-testid="free-view">
          {free.map(({ part, courses }) => (
            <PartCourses
              key={part.number}
              part={part}
              heading="h2"
              summary={partSummary(
                courses.map(({ course }) => course),
                statuses,
                labels,
              )}
            >
              <ul className={styles.grid}>
                {courses.map(({ course, topics }) => (
                  <li key={course.id}>
                    <FreeCourseCard
                      course={course}
                      topics={topics}
                      id={courseDomId(course.id)}
                      isNext={course.id === next?.id}
                      labels={labels.gratuitos}
                      newTabLabel={siteLabels.novaAba}
                    >
                      {status(course)}
                    </FreeCourseCard>
                  </li>
                ))}
              </ul>
            </PartCourses>
          ))}
        </div>
      ) : (
        phases.map(({ phase, title, hours, parts }) => (
          <section
            key={phase}
            className={styles.phase}
            aria-labelledby={`cursos-fase-${phase}`}
          >
            <div className={styles.phaseHeading}>
              <h2 id={`cursos-fase-${phase}`} className={styles.phaseTitle}>
                {title}
              </h2>
              {phase === 1 ? null : (
                <p className={styles.phaseHours}>
                  {fillTemplate(labels.fases[phase], {
                    carga: fillTemplate(siteLabels.carga, { horas: hours }),
                  })}
                </p>
              )}
            </div>
            <div className={styles.parts}>
              {parts.map(({ part, courses }) => {
                const shown = courses.filter((c) => matchesOrigin(c, origin));
                if (shown.length === 0) return null;
                return (
                  <PartCourses
                    key={part.number}
                    part={part}
                    heading="h3"
                    summary={partSummary(shown, statuses, labels)}
                  >
                    <ul className={styles.list}>
                      {shown.map((course) => (
                        <li key={course.id}>
                          <CourseCard
                            course={course}
                            status={statuses[course.id] ?? 'todo'}
                            labels={siteLabels}
                            orderLabel={labels.rotuloOrdem}
                            id={courseDomId(course.id)}
                            isNext={course.id === next?.id}
                          >
                            {status(course)}
                          </CourseCard>
                        </li>
                      ))}
                    </ul>
                  </PartCourses>
                );
              })}
            </div>
          </section>
        ))
      )}
    </>
  );
}

function partSummary(
  courses: CourseItem[],
  statuses: CourseStatuses,
  labels: CourseLabels,
): string {
  const count = doneCount(courses, statuses);
  return fillTemplate(labels.parte, {
    feitos: count.done,
    total: count.total,
  });
}

/** Título da parte, com número, tom e contagem, e os cursos dela. */
function PartCourses({
  part,
  heading: Heading,
  summary,
  children,
}: {
  part: CoursePart;
  heading: 'h2' | 'h3';
  summary: string;
  children: ReactNode;
}) {
  const id = coursePartId(part.number);
  return (
    <RevealSection
      id={id}
      className={styles.section}
      aria-labelledby={`${id}-titulo`}
      style={
        {
          '--tone': `var(--${part.tone}-600)`,
          '--tone-soft': `var(--${part.tone}-100)`,
        } as CSSProperties
      }
    >
      <div className={styles.partHeading}>
        <Heading id={`${id}-titulo`} className={styles.partTitle}>
          <span className={styles.chip}>{part.number}</span> {part.title}
        </Heading>
        <p className={styles.partSummary} data-testid="part-summary">
          {summary}
        </p>
      </div>
      {children}
    </RevealSection>
  );
}
