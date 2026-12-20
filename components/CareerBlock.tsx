import type { AluraCareer, AluraLabels } from '@/lib/schema';
import { ExternalLink } from './ExternalLink';
import { ExternalIcon } from './icons';
import styles from './CareerBlock.module.css';

type Props = {
  careers: AluraCareer[];
  labels: AluraLabels['carreira'];
  newTabLabel: string;
};

/**
 * "Sua carreira": a principal em destaque e as complementares como chips.
 * A nota de cada chip é um tooltip (hover ou foco) ligado por
 * aria-describedby, então leitores de tela a ouvem junto com o link.
 */
export function CareerBlock({ careers, labels, newTabLabel }: Props) {
  const main = careers.find((career) => career.role === 'principal')!;
  const others = careers.filter((career) => career.role === 'complementar');

  return (
    <section className={styles.block} aria-labelledby="alura-carreira">
      <h2 id="alura-carreira" className={styles.heading}>
        {labels.titulo}
      </h2>

      <div className={styles.main}>
        <p className={styles.eyebrow}>{labels.principal}</p>
        <h3 className={styles.mainName}>{main.name}</h3>
        <p className={styles.note}>{main.note}</p>
        <p>
          <ExternalLink href={main.url} newTabLabel={newTabLabel}>
            {labels.abrir}
          </ExternalLink>
        </p>
      </div>

      <h3 id="alura-complementares" className={styles.subheading}>
        {labels.complementares}
      </h3>
      <ul className={styles.chips} aria-labelledby="alura-complementares">
        {others.map((career) => {
          const tipId = `carreira-${career.slug}-nota`;
          return (
            <li key={career.slug} className={styles.chipItem}>
              <a
                className={styles.chip}
                href={career.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby={tipId}
              >
                {career.name}
                <span className={styles.srOnly}> ({newTabLabel})</span>
                <ExternalIcon className={styles.icon} size={11} />
              </a>
              <span id={tipId} role="tooltip" className={styles.tip}>
                {career.note}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
