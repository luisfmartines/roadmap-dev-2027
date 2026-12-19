import type { Resource } from '@/lib/schema';
import { faviconUrl } from '@/lib/resources';
import { DocumentIcon, PlayIcon } from './icons';
import styles from './ResourceCard.module.css';

type Props = Resource & {
  /** Avisado a leitores de tela depois do nome do link. */
  newTabLabel: string;
};

export function ResourceCard({ label, url, kind, price, newTabLabel }: Props) {
  const KindIcon = kind === 'video' ? PlayIcon : DocumentIcon;

  return (
    <a
      className={styles.card}
      data-kind={kind}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.thumb}>
        {/* Miniatura provisória: favicon de 64px de outro domínio, sem
            ganho em passar pelo otimizador do next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={faviconUrl(url)}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      </span>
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
