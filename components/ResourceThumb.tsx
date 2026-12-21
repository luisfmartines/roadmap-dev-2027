'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './ResourceCard.module.css';

type Props = {
  /** og:image do recurso (content/og-cache.json), ou null. */
  image: string | null;
  favicon: string;
};

/**
 * Otimizada pelo next/image → se o otimizador recusar, direto do host
 * (unoptimized) → se falhar de novo, fica só o favicon.
 */
type Attempt = 'optimized' | 'direct' | 'failed';

export function ResourceThumb({ image, favicon }: Props) {
  const [attempt, setAttempt] = useState<Attempt>('optimized');
  const [loaded, setLoaded] = useState(false);
  const showImage = image !== null && attempt !== 'failed';

  return (
    <span className={styles.thumb} data-loaded={showImage && loaded}>
      {/* Favicon de 64px de outro domínio: fica por baixo enquanto a prévia
          carrega e é o fallback quando ela não existe ou falha. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.favicon}
        src={favicon}
        alt=""
        width={24}
        height={24}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
      {showImage ? (
        <Image
          key={attempt}
          className={styles.preview}
          src={image}
          alt=""
          width={80}
          height={48}
          unoptimized={attempt === 'direct'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            setAttempt((a) => (a === 'optimized' ? 'direct' : 'failed'));
          }}
        />
      ) : null}
    </span>
  );
}
