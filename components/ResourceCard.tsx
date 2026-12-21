import type { Resource } from '@/lib/schema';
import { faviconUrl } from '@/lib/resources';
import { DocumentIcon, PlayIcon } from './icons';
import styles from './ResourceCard.module.css';
import { ResourceThumb } from './ResourceThumb';

type Props = Resource & {
  /** og:image juntada por lib/content.ts a partir de content/og-cache.json. */
  image?: string | null;
  /** Avisado a leitores de tela depois do nome do link. */
  newTabLabel: string;
};

export function ResourceCard({
  label,
  url,
  kind,
  price,
  image = null,
  newTabLabel,
}: Props) {
  const KindIcon = kind === 'video' ? PlayIcon : DocumentIcon;

  return (
    <a
      className={styles.card}
      data-kind={kind}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ResourceThumb image={image} favicon={faviconUrl(url)} />
      <span className={styles.text}>
        <span className={styles.label}>
          {label}
          <span className={styles.srOnly}> ({newTabLabel})</span>
        </span>
        {price ? <span className={styles.price}>{price}</span> : null}
      </span>
      <KindIcon className={styles.icon} size={14} />
    </a>
  );
}
