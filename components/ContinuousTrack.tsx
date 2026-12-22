'use client';

import { useId, type MouseEvent } from 'react';
import { fillTemplate } from '@/lib/progress';
import type { ContinuousTrack as Track, Labels } from '@/lib/schema';
import { ExternalLink } from './ExternalLink';
import { RevealSection } from './RevealSection';
import styles from './ContinuousTrack.module.css';

type Props = {
  track: Track;
  labels: Labels;
  /** Primeiro tópico da última parte da trilha, aberto por "Ver tópicos". */
  topicId?: string;
  onOpenTopic: (topicId: string) => void;
};

/**
 * Aviso discreto da trilha contínua, mostrado antes da parte em que ela
 * começa. "Ver tópicos" é um link para ?topic= (funciona sem JavaScript e em
 * nova aba); no clique simples, abre o tópico sem recarregar a página.
 */
export function ContinuousTrack({
  track,
  labels,
  topicId,
  onOpenTopic,
}: Props) {
  const titleId = useId();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!topicId) return;
    const modified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (modified || event.button !== 0) return;
    event.preventDefault();
    onOpenTopic(topicId);
  }

  return (
    <RevealSection className={styles.track} aria-labelledby={titleId}>
      <p className={styles.head}>
        <span className={styles.chip}>
          {track.fromPart}–{track.toPart}
        </span>
        <span id={titleId} className={styles.title}>
          {track.title}
        </span>
      </p>
      <p className={styles.summary}>{track.summary}</p>
      <p className={styles.links}>
        {topicId ? (
          <a
            className={styles.link}
            href={`?topic=${encodeURIComponent(topicId)}`}
            onClick={handleClick}
          >
            {labels.trilha.verTopicos}
            <span className={styles.srOnly}>
              {' '}
              {fillTemplate(labels.trilha.verTopicosParte, {
                parte: track.toPart,
              })}
            </span>
          </a>
        ) : null}
        <ExternalLink href={track.url} newTabLabel={labels.novaAba}>
          {labels.trilha.praticar}
        </ExternalLink>
      </p>
    </RevealSection>
  );
}
