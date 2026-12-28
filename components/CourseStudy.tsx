'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import {
  COURSE_ORIGINS,
  courseDomId,
  coursePartId,
  currentCourse,
  doneCount,
  matchesOrigin,
  partFromHash,
  type CoursePart,
  type CourseStatuses,
} from '@/lib/courses';
import { EXPAND_SETTLE_MS, prefersReducedMotion } from '@/lib/motion';
import { fillTemplate, progressStore, useProgress } from '@/lib/progress';
import type {
  CourseItem,
  CourseLabels,
  Labels as SiteLabels,
  Phase,
} from '@/lib/schema';
import { useHash } from '@/lib/useHash';
import { setUrlOrigin, useUrlOrigin } from '@/lib/useUrlOrigin';
import { Collapse } from './Collapse';
import { CourseCard } from './CourseCard';
import { CourseStatus } from './CourseStatus';
import { FilterChips } from './FilterChips';
import { FreeCourseCard, type FreeCourse } from './FreeCourseCard';
import { ChevronIcon } from './icons';
import { NextCourse } from './NextCourse';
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
  /** Fase 1: o que conta na barra. */
  plan: { courses: CourseItem[]; hours: number };
  labels: CourseLabels;
  siteLabels: Pick<SiteLabels, 'novaAba' | 'carga' | 'statusCurso'>;
};

/**
 * Aba "Cursos": progresso da fase 1, "Próximo curso", filtro de origem
 * e a lista por fase, com um cartão que abre e fecha por parte. "Gratuitos"
 * troca a lista por uma grade de cards, sempre aberta.
 */
export function CourseStudy({ phases, free, plan, labels, siteLabels }: Props) {
  const { progress, ready } = useProgress();
  const statuses = progress.courses;
  const origin = useUrlOrigin();
  const current = currentCourse(
    phases.flatMap((phase) => phase.parts.flatMap(({ courses }) => courses)),
    statuses,
  );
  const next = current?.course;
  const tones = new Map<string | undefined, CoursePart['tone']>(
    phases.flatMap(({ parts }) =>
      parts.map(({ part }) => [part.number, part.tone] as const),
    ),
  );
  const total = doneCount(plan.courses, statuses);
  const progressText = fillTemplate(labels.topo.progresso, {
    feitos: total.done,
    total: total.total,
  });

  // Cartões abertos. O da parte atual abre sozinho, só depois de lido o
  // progresso salvo (senão abriria o 01 e logo outro), e o do link "Ver
  // cursos" do roadmap (#parte-NN) também. Nenhum fecha sozinho, para a lista
  // não pular. Ajuste de estado durante o render, a partir do valor anterior.
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const hashPart = partFromHash(useHash());
  const currentPart = ready ? (next?.partNumber ?? null) : null;
  const [seen, setSeen] = useState<{
    currentPart: string | null;
    hashPart: string | null;
  }>({ currentPart: null, hashPart: null });
  if (seen.currentPart !== currentPart || seen.hashPart !== hashPart) {
    setSeen({ currentPart, hashPart });
    const opened = { ...open };
    if (currentPart && currentPart !== seen.currentPart) {
      opened[currentPart] = true;
    }
    if (hashPart && hashPart !== seen.hashPart) opened[hashPart] = true;
    setOpen(opened);
  }

  // O cartão atual pode abrir acima da parte pedida no endereço e empurrá-la
  // para fora da tela: volta a ela com os dois já abertos.
  useEffect(() => {
    if (!hashPart) return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(coursePartId(hashPart))
        ?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }, EXPAND_SETTLE_MS);
    return () => window.clearTimeout(timer);
  }, [hashPart]);

  function showNext() {
    if (!next) return;
    const { id, partNumber } = next;
    const settled = open[partNumber] === true && matchesOrigin(next, origin);
    // Abre já neste clique: o curso precisa sair do `inert` para receber o
    // foco. Com um filtro que o esconde, volta à lista inteira.
    flushSync(() => {
      setOpen((value) => ({ ...value, [partNumber]: true }));
      if (!matchesOrigin(next, origin)) setUrlOrigin('todos');
    });
    const card = document.getElementById(courseDomId(id));
    card?.querySelector('a')?.focus({ preventScroll: true });
    window.setTimeout(
      () =>
        card?.scrollIntoView({
          block: 'center',
          behavior: prefersReducedMotion() ? 'instant' : 'smooth',
        }),
      settled ? 0 : EXPAND_SETTLE_MS,
    );
  }

  const status = (course: CourseItem, visible = true) => (
    <CourseStatus
      value={statuses[course.id] ?? 'todo'}
      onChange={(value) => progressStore.setCourse(course.id, value)}
      label={fillTemplate(labels.rotuloStatus, { curso: course.name })}
      options={siteLabels.statusCurso}
      visible={visible}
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
        <NextCourse
          current={current}
          tone={tones.get(next?.partNumber)}
          ready={ready}
          onShow={showNext}
          labels={labels.topo}
          siteLabels={siteLabels}
        >
          {next ? status(next) : null}
        </NextCourse>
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
            <div className={styles.cards}>
              {parts.map(({ part, courses }) => {
                const shown = courses.filter((c) => matchesOrigin(c, origin));
                if (shown.length === 0) return null;
                const isOpen = open[part.number] === true;
                return (
                  <PartCourses
                    key={part.number}
                    part={part}
                    summary={partSummary(shown, statuses, labels)}
                    toggle={{
                      open: isOpen,
                      onToggle: () =>
                        setOpen((value) => ({
                          ...value,
                          [part.number]: !value[part.number],
                        })),
                    }}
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
                            {status(course, isOpen)}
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

/**
 * Título da parte, com número, tom e contagem, e os cursos dela. Com `toggle`,
 * o título é o botão de um cartão que abre e fecha.
 */
function PartCourses({
  part,
  summary,
  toggle,
  children,
}: {
  part: CoursePart;
  summary: string;
  toggle?: { open: boolean; onToggle: () => void };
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
      {toggle ? (
        <>
          <h3 className={styles.cardHeading}>
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={toggle.open}
              aria-controls={`${id}-cursos`}
              onClick={toggle.onToggle}
            >
              <span id={`${id}-titulo`} className={styles.partTitle}>
                <span className={styles.chip}>{part.number}</span>{' '}
                <span>{part.title}</span>
              </span>{' '}
              <span className={styles.partSummary} data-testid="part-summary">
                {summary}
              </span>
              <ChevronIcon className={styles.chevron} size={14} />
            </button>
          </h3>
          <Collapse open={toggle.open} id={`${id}-cursos`} gap={8}>
            {children}
          </Collapse>
        </>
      ) : (
        <>
          <div className={styles.partHeading}>
            <h2 id={`${id}-titulo`} className={styles.partTitle}>
              <span className={styles.chip}>{part.number}</span>{' '}
              <span>{part.title}</span>
            </h2>
            <p className={styles.partSummary} data-testid="part-summary">
              {summary}
            </p>
          </div>
          {children}
        </>
      )}
    </RevealSection>
  );
}
