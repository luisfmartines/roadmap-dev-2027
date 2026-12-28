import type { CourseLabels, Certification } from '@/lib/schema';
import styles from './AluraTable.module.css';

type Props = {
  certifications: Certification[];
  labels: CourseLabels['certificacoes'];
  /** id do título da seção, que dá nome à tabela. */
  labelledBy: string;
};

/**
 * Certificações com preço, prioridade e quando fazer. As de prioridade
 * "Cortar" ficam riscadas e apagadas, mas com a nota legível.
 */
export function CertificationTable({
  certifications,
  labels,
  labelledBy,
}: Props) {
  return (
    <table className={styles.table} aria-labelledby={labelledBy}>
      <thead>
        <tr>
          <th scope="col">{labels.nome}</th>
          <th scope="col" className={styles.narrow}>
            {labels.preco}
          </th>
          <th scope="col" className={styles.narrow}>
            {labels.prioridade}
          </th>
          <th scope="col" className={styles.narrow}>
            {labels.quando}
          </th>
        </tr>
      </thead>
      <tbody>
        {certifications.map((cert) => (
          <tr
            key={cert.name}
            data-cut={cert.priority === 'Cortar' || undefined}
            data-testid="certification"
          >
            <td className={styles.name}>
              <span className={styles.struck}>{cert.name}</span>
              <span className={styles.note}>{cert.note}</span>
            </td>
            <td className={styles.meta} data-label={labels.preco}>
              <span className={styles.struck}>{cert.price}</span>
            </td>
            <td className={styles.badgeCell}>
              <span className={styles.badge} data-priority={cert.priority}>
                {cert.priority}
              </span>
            </td>
            <td className={styles.meta} data-label={labels.quando}>
              <span className={styles.struck}>{cert.when}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
