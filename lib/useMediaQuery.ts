'use client';

import { useCallback, useSyncExternalStore } from 'react';

/** Os mesmos limites dos @media do CSS. */
export const MOBILE_QUERY = '(max-width: 767.98px)';
export const DESKTOP_QUERY = '(min-width: 1024px)';

const hasMatchMedia = () => typeof window.matchMedia === 'function';
const getServerSnapshot = () => false;

/** Se a media query vale agora; false no servidor e na hidratação. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      if (!hasMatchMedia()) return () => {};
      const media = window.matchMedia(query);
      media.addEventListener('change', callback);
      return () => media.removeEventListener('change', callback);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => hasMatchMedia() && window.matchMedia(query).matches,
    getServerSnapshot,
  );
}
