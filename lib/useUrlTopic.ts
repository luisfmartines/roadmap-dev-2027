'use client';

import { useCallback, useEffect, useEffectEvent } from 'react';
import { useRouter } from 'next/navigation';
import { EXPAND_SETTLE_MS, prefersReducedMotion } from './motion';

const PARAM = 'topic';

/** id do elemento do cartão do tópico, alvo do scrollIntoView. */
export function topicDomId(topicId: string): string {
  return `topico-${topicId}`;
}

/** Mesma URL com ?topic= trocado (ou removido, se `topicId` for null). */
export function topicHref(
  location: Pick<Location, 'pathname' | 'search' | 'hash'>,
  topicId: string | null,
): string {
  const params = new URLSearchParams(location.search);
  if (topicId) params.set(PARAM, topicId);
  else params.delete(PARAM);
  const query = params.toString();
  return `${location.pathname}${query ? `?${query}` : ''}${location.hash}`;
}

/**
 * Liga o tópico atual ao parâmetro ?topic= da URL.
 *
 * Ao montar, se a URL tiver ?topic=, chama `openFromUrl` (que devolve se o id
 * existe) e rola até o cartão quando ele terminar de abrir. Devolve a função
 * que grava o tópico atual na URL (null remove), sem rolar a página.
 *
 * A URL é lida de `window.location` no efeito, e não com useSearchParams,
 * para a página continuar pré-renderizada sem precisar de Suspense.
 */
export function useUrlTopic(openFromUrl: (topicId: string) => boolean) {
  const router = useRouter();
  const open = useEffectEvent(openFromUrl);

  useEffect(() => {
    const topicId = new URLSearchParams(window.location.search).get(PARAM);
    if (!topicId || !open(topicId)) return;

    const reduced = prefersReducedMotion();
    const timer = window.setTimeout(
      () => {
        document.getElementById(topicDomId(topicId))?.scrollIntoView({
          behavior: reduced ? 'instant' : 'smooth',
          block: 'center',
        });
      },
      reduced ? 0 : EXPAND_SETTLE_MS,
    );
    return () => clearTimeout(timer);
  }, []);

  return useCallback(
    (topicId: string | null) => {
      const { pathname, search, hash } = window.location;
      const href = topicHref(window.location, topicId);
      if (href !== `${pathname}${search}${hash}`) {
        router.replace(href, { scroll: false });
      }
    },
    [router],
  );
}
