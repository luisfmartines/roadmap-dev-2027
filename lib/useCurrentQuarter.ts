'use client';

import { useSyncExternalStore } from 'react';
import { currentQuarter } from './quarters';

const subscribe = () => () => {};
const getServerSnapshot = () => null;

/**
 * Trimestre em destaque pela data do navegador. A página é pré-renderizada no
 * build: no servidor e na hidratação nenhum fica em destaque (a data do build
 * não vale para quem abre depois); o destaque entra no render seguinte.
 */
export function useCurrentQuarter(year: number) {
  return useSyncExternalStore(
    subscribe,
    () => currentQuarter(new Date(), year),
    getServerSnapshot,
  );
}
