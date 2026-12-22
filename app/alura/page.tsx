import type { Metadata } from 'next';
import { AluraStudy } from '@/components/AluraStudy';
import { CertificationTable } from '@/components/CertificationTable';
import { ExternalLink } from '@/components/ExternalLink';
import { ResourceCard } from '@/components/ResourceCard';
import { RevealSection } from '@/components/RevealSection';
import { coursesByPart } from '@/lib/alura';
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
import type { AluraLabels } from '@/lib/schema';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'alura')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.alura.descricao,
};

// "Ver tópicos" da trilha abre no roadmap o primeiro tópico da última parte.
const trackTopicId = parts.find(
  (part) => part.number === continuousTrack.toPart,
)?.topics[0]?.id;

type Gap = AluraLabels['naoCobre']['itens'][number];

function GapList({
  items,
  newTabLabel,
}: {
  items: Gap[];
  newTabLabel: string;
}) {
  return (
    <ul className={styles.gaps}>
      {items.map((item) => (
        <li key={item.nome}>
          <span className={styles.gapName}>{item.nome}</span>
          {item.detalhe ? (
            <span className={styles.gapDetail}> ({item.detalhe})</span>
          ) : null}
          <span className={styles.gapLinks}>
            {item.links.map((link) => (
              <ExternalLink
                key={link.url}
                href={link.url}
                newTabLabel={newTabLabel}
              >
                {link.label}
              </ExternalLink>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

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
                  {fillTemplate(rotulos.trilha.verTopicosParte, {
                    parte: continuousTrack.toPart,
                  })}
                </span>
              </a>
            ) : null}
          </p>
        </RevealSection>

        <RevealSection
          className={styles.section}
          aria-labelledby="alura-nao-cobre"
        >
          <h2 id="alura-nao-cobre" className={styles.heading}>
            {labels.naoCobre.titulo}
          </h2>
          <GapList items={labels.naoCobre.itens} newTabLabel={newTabLabel} />
          <h3 id="alura-cobre-parte" className={styles.subheading}>
            {labels.naoCobre.parcial.titulo}
          </h3>
          <GapList
            items={labels.naoCobre.parcial.itens}
            newTabLabel={newTabLabel}
          />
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
