import type { Metadata } from 'next';
import { AluraStudy } from '@/components/AluraStudy';
import { CertificationTable } from '@/components/CertificationTable';
import { ExternalLink } from '@/components/ExternalLink';
import { RevealSection } from '@/components/RevealSection';
import { coursesByPart, freeByPart } from '@/lib/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  certifications,
  continuousTrack,
  freeResources,
  parts,
  site,
} from '@/lib/content';
import { fillTemplate } from '@/lib/template';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'alura')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.alura.descricao,
};

// "Ver tópicos" da trilha abre no roadmap o primeiro tópico da parte dela.
// lib/content.ts garante que a parte existe.
const trackPart = parts.find(
  (part) => part.number === continuousTrack.topicsPart,
)!;
const trackTopicId = trackPart.topics[0]?.id;

export default function Page() {
  const labels = site.alura;
  const rotulos = site.rotulos;
  const newTabLabel = rotulos.novaAba;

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
          loadLabels={rotulos.carga}
          newTabLabel={newTabLabel}
        />

        <RevealSection
          className={`${styles.section} ${styles.track}`}
          aria-labelledby="alura-trilha"
        >
          <h2 id="alura-trilha" className={styles.heading}>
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
          aria-labelledby="alura-gratuitos"
        >
          <h2 id="alura-gratuitos" className={styles.heading}>
            {labels.gratuitos.titulo}
          </h2>
          <div className={styles.free}>
            {freeByPart(parts, freeResources).map(({ part, items }) => (
              <div key={part.number} className={styles.freePart}>
                <h3 className={styles.freeHeading}>
                  <span className={styles.chip}>{part.number}</span>{' '}
                  {part.title}
                </h3>
                <ul className={styles.freeList}>
                  {items.map((item) => (
                    <li key={item.id}>
                      <ExternalLink href={item.url} newTabLabel={newTabLabel}>
                        {item.name}
                      </ExternalLink>
                      <span className={styles.freeMeta}>
                        {fillTemplate(labels.gratuitos.detalhe, {
                          origem: item.provider,
                          idioma: rotulos.idiomas[item.language],
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
