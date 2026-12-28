import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CertificationTable } from '@/components/CertificationTable';
import { CourseStudy, type PhaseCourses } from '@/components/CourseStudy';
import { ExternalLink } from '@/components/ExternalLink';
import { OriginWatcher } from '@/components/OriginWatcher';
import { RevealSection } from '@/components/RevealSection';
import {
  certifications,
  continuousTrack,
  coursesByPart,
  coursesByPhase,
  freeCourses,
  hoursByPhase,
  parts,
  site,
  stagePlan,
} from '@/lib/content';
import type { CoursePart } from '@/lib/courses';
import { fillTemplate } from '@/lib/template';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'cursos')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.cursos.descricao,
};

/** Só o que o título da parte usa vai para o navegador. */
const coursePart = ({ number, title, tone }: CoursePart): CoursePart => ({
  number,
  title,
  tone,
});

const phases: PhaseCourses[] = (
  [
    { phase: 1, title: stagePlan.phase1.title },
    { phase: 2, title: stagePlan.phase2.title },
    { phase: 'continua', title: stagePlan.continuous.title },
  ] as const
).map(({ phase, title }) => ({
  phase,
  title,
  hours: hoursByPhase(phase),
  parts: parts
    .filter((part) => part.phase === phase)
    .map((part) => ({
      part: coursePart(part),
      courses: coursesByPart(part.number),
    })),
}));

const topicTitles = new Map(
  parts.flatMap((part) => part.topics.map(({ id, title }) => [id, title])),
);
const free = parts
  .map((part) => ({
    part: coursePart(part),
    courses: freeCourses
      .filter((course) => course.partNumber === part.number)
      // lib/content.ts garante que os tópicos existem.
      .map((course) => ({
        course,
        topics: course.topics.map((id) => topicTitles.get(id)!),
      })),
  }))
  .filter(({ courses }) => courses.length > 0);

// "Ver tópicos" da trilha abre no roadmap o primeiro tópico da parte dela.
// lib/content.ts garante que a parte existe.
const trackPart = parts.find(
  (part) => part.number === continuousTrack.topicsPart,
)!;
const trackTopicId = trackPart.topics[0]?.id;

export default function Page() {
  const labels = site.cursos;
  const rotulos = site.rotulos;
  const newTabLabel = rotulos.novaAba;

  return (
    <>
      <main className={styles.main}>
        <p className={styles.lead}>{labels.lead}</p>

        <Suspense>
          <OriginWatcher />
        </Suspense>
        <CourseStudy
          phases={phases}
          free={free}
          plan={{ courses: coursesByPhase(1), hours: hoursByPhase(1) }}
          labels={labels}
          siteLabels={{
            novaAba: newTabLabel,
            carga: rotulos.carga,
            statusCurso: rotulos.statusCurso,
          }}
        />

        <RevealSection
          className={`${styles.section} ${styles.track}`}
          aria-labelledby="cursos-trilha"
        >
          <h2 id="cursos-trilha" className={styles.heading}>
            <span className={styles.chip}>
              {continuousTrack.fromPart}–{continuousTrack.toPart}
            </span>{' '}
            {continuousTrack.title}
          </h2>
          <p className={styles.trackSummary}>{continuousTrack.summary}</p>
          <p className={styles.trackLinks}>
            <ExternalLink href={continuousTrack.url} newTabLabel={newTabLabel}>
              {labels.trilha.praticar}
            </ExternalLink>
            {trackTopicId ? (
              <a
                className={styles.trackTopic}
                href={`/?topic=${encodeURIComponent(trackTopicId)}`}
              >
                {rotulos.trilha.verTopicos}
                <span className={styles.srOnly}>
                  {' '}
                  {fillTemplate(rotulos.partes[trackPart.label].de, {
                    parte: trackPart.number,
                  })}
                </span>
              </a>
            ) : null}
          </p>
        </RevealSection>

        <RevealSection
          className={styles.section}
          aria-labelledby="cursos-certificacoes"
        >
          <h2 id="cursos-certificacoes" className={styles.heading}>
            {labels.certificacoes.titulo}
          </h2>
          <CertificationTable
            certifications={certifications}
            labels={labels.certificacoes}
            labelledBy="cursos-certificacoes"
          />
        </RevealSection>
      </main>
      <footer className={styles.footer}>
        <p>{labels.rodape}</p>
      </footer>
    </>
  );
}
