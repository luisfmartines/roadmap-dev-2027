import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { CareerBlock } from '@/components/CareerBlock';
import { CertificationTable } from '@/components/CertificationTable';
import { CourseTable } from '@/components/CourseTable';
import { ResourceCard } from '@/components/ResourceCard';
import { RevealSection } from '@/components/RevealSection';
import { coursesByPart } from '@/lib/alura';
import {
  aluraCareers,
  aluraCourses,
  certifications,
  freeResources,
  parts,
  site,
} from '@/lib/content';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'alura')!;

export const metadata: Metadata = { title: `${tab.label} · ${site.titulo}` };

export default function Page() {
  const labels = site.alura;
  const newTabLabel = site.rotulos.novaAba;

  return (
    <>
      <main className={styles.main}>
        <p className={styles.lead}>{labels.lead}</p>

        <CareerBlock
          careers={aluraCareers}
          labels={labels.carreira}
          newTabLabel={newTabLabel}
        />

        {coursesByPart(parts, aluraCourses).map(({ part, courses }) => {
          const headingId = `alura-parte-${part.number}`;
          return (
            <RevealSection
              key={part.number}
              className={styles.section}
              aria-labelledby={headingId}
            >
              <h2
                id={headingId}
                className={styles.partHeading}
                style={
                  {
                    '--tone': `var(--${part.tone}-600)`,
                    '--tone-soft': `var(--${part.tone}-100)`,
                  } as CSSProperties
                }
              >
                <span className={styles.chip}>{part.number}</span>
                <span className={styles.partTitle}>{part.title}</span>
              </h2>
              {courses.length > 0 ? (
                <CourseTable
                  courses={courses}
                  labels={labels.cursos}
                  newTabLabel={newTabLabel}
                  labelledBy={headingId}
                />
              ) : (
                <p className={styles.empty}>{labels.cursos.semCursos}</p>
              )}
            </RevealSection>
          );
        })}

        <RevealSection
          className={styles.section}
          aria-labelledby="alura-nao-cobre"
        >
          <h2 id="alura-nao-cobre" className={styles.heading}>
            {labels.naoCobre.titulo}
          </h2>
          <ul className={styles.gaps}>
            {labels.naoCobre.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.gapsNote}>{labels.naoCobre.nota}</p>
        </RevealSection>

        <RevealSection
          className={styles.section}
          aria-labelledby="alura-complementos"
        >
          <h2 id="alura-complementos" className={styles.heading}>
            {labels.complementos.titulo}
          </h2>
          <ul className={styles.resources}>
            {freeResources.map((resource) => (
              <li key={resource.url}>
                <ResourceCard {...resource} newTabLabel={newTabLabel} />
              </li>
            ))}
          </ul>
        </RevealSection>

        <RevealSection
          className={styles.section}
          aria-labelledby="alura-certificacoes"
        >
          <h2 id="alura-certificacoes" className={styles.heading}>
            {labels.certificacoes.titulo}
          </h2>
          <CertificationTable
            certifications={certifications}
            labels={labels.certificacoes}
            labelledBy="alura-certificacoes"
          />
        </RevealSection>
      </main>
      <footer className={styles.footer}>
        <p>{labels.rodape}</p>
      </footer>
    </>
  );
}
