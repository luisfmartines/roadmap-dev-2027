'use client';

import { useSyncExternalStore } from 'react';
import { COURSE_ORIGINS, type CourseOrigin } from './courses';

const PARAM = 'origem';

/** Origem em ?origem=; qualquer outro valor (ou nenhum) é "todos". */
export function parseOrigin(search: string): CourseOrigin {
  const value = new URLSearchParams(search).get(PARAM);
  return COURSE_ORIGINS.find((origin) => origin === value) ?? 'todos';
}

/** Mesma URL com ?origem= trocado (ou removido, em "todos"). */
export function originHref(
  location: Pick<Location, 'pathname' | 'search' | 'hash'>,
  origin: CourseOrigin,
): string {
  const params = new URLSearchParams(location.search);
  if (origin === 'todos') params.delete(PARAM);
  else params.set(PARAM, origin);
  const query = params.toString();
  return `${location.pathname}${query ? `?${query}` : ''}${location.hash}`;
}

const listeners = new Set<() => void>();

/** Avisa que a URL pode ter mudado: quem usa o filtro relê. */
export function notifyOrigin() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

const getSnapshot = () => parseOrigin(window.location.search);
const getServerSnapshot = (): CourseOrigin => 'todos';

/** Grava o filtro na URL, sem navegar nem rolar a página. */
export function setUrlOrigin(origin: CourseOrigin) {
  window.history.replaceState(null, '', originHref(window.location, origin));
  notifyOrigin();
}

/**
 * Filtro de origem guardado em ?origem=. No servidor e na hidratação é
 * "todos": a página continua pré-renderizada com a lista inteira. A navegação
 * do Next não dispara popstate; quem avisa é o OriginWatcher.
 */
export function useUrlOrigin(): CourseOrigin {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
