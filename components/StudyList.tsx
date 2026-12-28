import { useId } from 'react';
import { formatHours, type StudyItem } from '@/lib/alura';
import type { Labels } from '@/lib/schema';
import { fillTemplate } from '@/lib/template';
import { ExternalLink } from './ExternalLink';
import styles from './StudyList.module.css';

type Props = {
  items: StudyItem[];
  labels: Labels;
};

/** "Onde estudar": cursos e materiais do tópico, com origem, carga e idioma. */
export function StudyList({ items, labels }: Props) {
  const titleId = useId();
  const { estudo } = labels;

  return (
    <div className={styles.study} data-testid="study">
      <p id={titleId} className={styles.title}>
        {estudo.titulo}
      </p>
      <ul className={styles.list} aria-labelledby={titleId}>
        {items.map((item) => (
          <li key={item.url}>
            <ExternalLink href={item.url} newTabLabel={labels.novaAba}>
              {item.name}
            </ExternalLink>
            <span className={styles.meta}>
              {[
                item.provider === null
                  ? estudo.alura
                  : fillTemplate(estudo.gratis, { origem: item.provider }),
                formatHours(item.hours, labels.carga),
                labels.idiomas[item.language],
                ...(item.support ? [estudo.apoio] : []),
              ].join(' · ')}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
