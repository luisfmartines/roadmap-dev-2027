'use client';

import { useId, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import {
  aluraCourseDomId,
  aluraPartId,
  careerCounts,
  doneCount,
  formatHours,
  isAvulso,
  mainCourses,
  nextCourse,
  partFromHash,
  sumHours,
  type CourseStatuses,
  type PartCourses,
} from '@/lib/alura';
import { prefersReducedMotion } from '@/lib/motion';
import {
  fillTemplate,
  progressStore,
  useProgress,
  type Count,
} from '@/lib/progress';
import type {
  AluraCareer,
  AluraCourse,
  AluraLabels,
  Labels as SiteLabels,
} from '@/lib/schema';
import { useHash } from '@/lib/useHash';
import { Collapse } from './Collapse';
import { CourseStatus } from './CourseStatus';
import { ExternalLink } from './ExternalLink';
import { RevealSection } from './RevealSection';
import { ChevronIcon } from './icons';
import styles from './AluraStudy.module.css';

type Labels = Pick<AluraLabels, 'topo' | 'carreiras' | 'secoes' | 'cursos'>;

type Props = {
  /** Uma entrada por parte, com os itens em `order`. */
  sections: PartCourses[];
  /** Todos; só os principais contam nos totais. */
  courses: AluraCourse[];
  careers: AluraCareer[];
  /** Horas dos principais. */
  totalHours: number;
  labels: Labels;
  loadLabels: SiteLabels['carga'];
  newTabLabel: string;
};

/**
 * Aba "Estude na Alura": totais e o botão "Próximo curso", o progresso por
 * carreira de origem e uma seção recolhível por parte. Os três leem o mesmo
 * progress.courses, então ficam num componente só.
 */
export function AluraStudy({
  sections,
  courses,
  careers,
  totalHours,
  labels,
  loadLabels,
  newTabLabel,
}: Props) {
  const { progress, ready } = useProgress();
  const statuses = progress.courses;
  const next = nextCourse(courses, statuses);
  const hashPart = partFromHash(useHash());

  // Seções abertas. A do próximo item abre sozinha (só depois de lido o
  // storage, para não abrir a 00 e logo outra) e a do hash também; nenhuma
  // fecha sozinha, para não sumir com o que está sob o cursor.
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const autoPart = ready ? (next?.partNumber ?? null) : null;
  // Começa vazio: numa navegação pelo cliente o storage já vem lido no
  // primeiro render, e a seção do próximo item também precisa abrir.
  const [seen, setSeen] = useState<{
    autoPart: string | null;
    hashPart: string | null;
  }>({ autoPart: null, hashPart: null });
  if (seen.autoPart !== autoPart || seen.hashPart !== hashPart) {
    setSeen({ autoPart, hashPart });
    const opened = { ...open };
    if (autoPart && autoPart !== seen.autoPart) opened[autoPart] = true;
    if (hashPart && hashPart !== seen.hashPart) opened[hashPart] = true;
    setOpen(opened);
  }

  function goToNext() {
    if (!next) return;
    // Abre a seção já neste clique: a linha precisa sair do `inert` antes de
    // receber o foco.
    flushSync(() =>
      setOpen((current) => ({ ...current, [next.partNumber]: true })),
    );
    const row = document.getElementById(aluraCourseDomId(next.id));
    row?.scrollIntoView({
      block: 'center',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
    row?.querySelector('a')?.focus({ preventScroll: true });
  }

  const total = doneCount(mainCourses(courses), statuses);
  const byCareer = careerCounts(careers, courses, statuses);
  const main = careers.find((career) => career.role === 'principal')!;
  const others = careers.filter((career) => career.role !== 'principal');

  return (
    <>
      <div className={styles.overview}>
        <p className={styles.totals}>
          {fillTemplate(labels.topo.totais, {
            itens: total.total,
            carga: formatHours(totalHours, loadLabels),
          })}
        </p>
        <Bar
          count={total}
          text={fillTemplate(labels.topo.progresso, {
            feitos: total.done,
            total: total.total,
          })}
          label={labels.topo.barra}
          testId="alura-progress"
          wide
        />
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
      </div>

      <RevealSection
        className={styles.careers}
        aria-labelledby="alura-carreiras"
      >
        <h2 id="alura-carreiras" className={styles.heading}>
          {labels.carreiras.titulo}
        </h2>
        <CareerCard
          career={main}
          count={byCareer[main.slug]!}
          labels={labels.carreiras}
          newTabLabel={newTabLabel}
        />
        <ul className={styles.careerGrid}>
          {others.map((career) => (
            <li key={career.slug}>
              <CareerCard
                career={career}
                count={byCareer[career.slug]!}
                labels={labels.carreiras}
                newTabLabel={newTabLabel}
              />
            </li>
          ))}
        </ul>
      </RevealSection>

      <div className={styles.parts}>
        {sections.map(({ part, courses: partCourses, support }) => (
          <PartCourses
            key={part.number}
            part={part}
            courses={partCourses}
            support={support}
            statuses={statuses}
            nextId={next?.id}
            open={open[part.number] === true}
            onToggle={() =>
              setOpen((current) => ({
                ...current,
                [part.number]: !current[part.number],
              }))
            }
            labels={labels}
            loadLabels={loadLabels}
            newTabLabel={newTabLabel}
          />
        ))}
      </div>
    </>
  );
}

/** Contagem em texto e barra fina, no desenho do ProgressSummary. */
function Bar({
  count,
  text,
  label,
  testId,
  wide = false,
}: {
  count: Count;
  text: string;
  label: string;
  testId?: string;
  wide?: boolean;
}) {
  return (
    <div className={styles.bar} data-wide={wide || undefined}>
      <p className={styles.count} data-testid={testId}>
        {text}
      </p>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={count.total}
        aria-valuenow={count.done}
        aria-valuetext={text}
      >
        <span
          className={styles.fill}
          style={{
            transform: `scaleX(${count.total ? count.done / count.total : 0})`,
          }}
        />
      </div>
    </div>
  );
}

function CareerCard({
  career,
  count,
  labels,
  newTabLabel,
}: {
  career: AluraCareer;
  count: Count;
  labels: Labels['carreiras'];
  newTabLabel: string;
}) {
  const principal = career.role === 'principal';
  return (
    <article
      className={styles.career}
      data-principal={principal || undefined}
      data-testid={`career-${career.slug}`}
    >
      {principal ? <p className={styles.eyebrow}>{labels.principal}</p> : null}
      <h3 className={styles.careerName}>
        <ExternalLink href={career.url} newTabLabel={newTabLabel}>
          {career.name}
        </ExternalLink>
      </h3>
      <p className={styles.note}>{career.note}</p>
      <Bar
        count={count}
        text={fillTemplate(labels.progresso, {
          feitos: count.done,
          total: count.total,
        })}
        label={fillTemplate(labels.barra, { carreira: career.name })}
      />
    </article>
  );
}

function PartCourses({
  part,
  courses,
  support,
  statuses,
  nextId,
  open,
  onToggle,
  labels,
  loadLabels,
  newTabLabel,
}: PartCourses & {
  statuses: CourseStatuses;
  nextId?: string;
  open: boolean;
  onToggle: () => void;
  labels: Labels;
  loadLabels: SiteLabels['carga'];
  newTabLabel: string;
}) {
  const sectionId = aluraPartId(part.number);
  const supportId = useId();
  const [supportOpen, setSupportOpen] = useState(false);
  const count = doneCount(courses, statuses);
  const rows = (items: AluraCourse[], visible: boolean) => (
    <ul className={styles.rows}>
      {items.map((course) => (
        <CourseRow
          key={course.id}
          course={course}
          status={statuses[course.id] ?? 'todo'}
          isNext={course.id === nextId}
          visible={visible}
          labels={labels.cursos}
          loadLabels={loadLabels}
          newTabLabel={newTabLabel}
        />
      ))}
    </ul>
  );

  return (
    <RevealSection
      id={sectionId}
      className={styles.section}
      aria-labelledby={`${sectionId}-titulo`}
      style={
        {
          '--tone': `var(--${part.tone}-600)`,
          '--tone-soft': `var(--${part.tone}-100)`,
        } as CSSProperties
      }
    >
      <h2 className={styles.partHeading}>
        <button
          type="button"
          id={`${sectionId}-titulo`}
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={`${sectionId}-cursos`}
          onClick={onToggle}
        >
          <span className={styles.chip}>{part.number}</span>
          <span className={styles.partTitle}>{part.title}</span>
          <span className={styles.partSummary} data-testid="part-summary">
            {fillTemplate(labels.secoes.resumo, {
              feitos: count.done,
              total: count.total,
              carga: formatHours(sumHours(courses), loadLabels),
            })}
          </span>
          <ChevronIcon className={styles.chevron} size={14} />
        </button>
      </h2>
      <Collapse open={open} id={`${sectionId}-cursos`} gap={8}>
        <div className={styles.groups}>
          {rows(courses, open)}
          {support.length > 0 ? (
            <div data-testid="support-courses">
              <h3 className={styles.supportHeading}>
                <button
                  type="button"
                  className={styles.supportToggle}
                  aria-expanded={supportOpen}
                  aria-controls={supportId}
                  onClick={() => setSupportOpen((value) => !value)}
                >
                  <ChevronIcon className={styles.chevron} size={12} />
                  {labels.secoes.apoio}
                </button>
              </h3>
              <Collapse open={supportOpen} id={supportId}>
                {rows(support, open && supportOpen)}
              </Collapse>
            </div>
          ) : null}
        </div>
      </Collapse>
    </RevealSection>
  );
}

function CourseRow({
  course,
  status,
  isNext,
  visible,
  labels,
  loadLabels,
  newTabLabel,
}: {
  course: AluraCourse;
  status: CourseStatuses[string];
  isNext: boolean;
  visible: boolean;
  labels: Labels['cursos'];
  loadLabels: SiteLabels['carga'];
  newTabLabel: string;
}) {
  const badges = isAvulso(course)
    ? [{ key: 'avulso', short: labels.avulso, full: labels.avulso }]
    : course.careers.map((career) => ({
        key: career,
        short: fillTemplate(labels.selo, {
          carreira: labels.siglas[career] ?? career,
          nivel: course.careerLevel,
        }),
        full: fillTemplate(labels.selo, {
          carreira: career,
          nivel: course.careerLevel,
        }),
      }));

  return (
    <li
      id={aluraCourseDomId(course.id)}
      className={styles.row}
      data-status={status}
      data-next={isNext || undefined}
    >
      <span className={styles.order}>
        <span className={styles.srOnly}>{labels.rotuloOrdem} </span>
        {course.order}
      </span>
      <div className={styles.body}>
        <ExternalLink href={course.url} newTabLabel={newTabLabel}>
          {course.name}
        </ExternalLink>
        <span className={styles.badges}>
          <span className={styles.srOnly}>{labels.rotuloSelo} </span>
          {badges.map((badge) => (
            <span
              key={badge.key}
              className={styles.badge}
              data-avulso={isAvulso(course) || undefined}
              title={badge.full}
            >
              <span aria-hidden="true">{badge.short}</span>
              <span className={styles.srOnly}>{badge.full}</span>
            </span>
          ))}
        </span>
      </div>
      <span
        className={styles.hours}
        data-unknown={course.hours === null || undefined}
      >
        {formatHours(course.hours, loadLabels)}
      </span>
      <div className={styles.status}>
        <CourseStatus
          value={status}
          onChange={(value) => progressStore.setCourse(course.id, value)}
          label={fillTemplate(labels.rotuloStatus, { curso: course.name })}
          options={labels.opcoes}
          visible={visible}
        />
      </div>
    </li>
  );
}
