import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  window.addEventListener('popstate', callback);
  // A navegação do Next pelo cliente (<Link href="/alura#parte-03">) troca a
  // URL sem disparar hashchange, às vezes depois de montar a página: relê no
  // próximo quadro.
  const frame = requestAnimationFrame(callback);
  return () => {
    window.removeEventListener('hashchange', callback);
    window.removeEventListener('popstate', callback);
    cancelAnimationFrame(frame);
  };
}

const getSnapshot = () => window.location.hash;
const getServerSnapshot = () => '';

/** Hash atual da URL ("#parte-03"); vazio no servidor e na hidratação. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
