import type { Metadata } from 'next';
import { AluraStudy } from '@/components/AluraStudy';
import { CertificationTable } from '@/components/CertificationTable';
import { ResourceCard } from '@/components/ResourceCard';
import { RevealSection } from '@/components/RevealSection';
import { coursesByPart } from '@/lib/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  certifications,
  freeResources,
  parts,
  site,
} from '@/lib/content';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'alura')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.alura.descricao,
};

export default function Page() {
  const labels = site.alura;
  const newTabLabel = site.rotulos.novaAba;

  return (
    <>
      <main className={styles.main}>
        <p className={styles.lead}>{labels.lead}</p>

        <AluraStudy
          sections={coursesByPart(parts, aluraCourses)}
          courses={aluraCourses}
          careers={aluraCareers}
          totalHours={aluraTotalHours}
          labels={labels}
          newTabLabel={newTabLabel}
        />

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
