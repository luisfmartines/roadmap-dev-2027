'use client';

import { useEffect } from 'react';
import { progressStore, useProgress } from '@/lib/progress';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { MoonIcon, SunIcon } from './icons';
import styles from './ThemeToggle.module.css';

/**
 * Botão sol/lua. O tema da primeira pintura já vem do script do <head>; aqui
 * ele só muda depois: por clique, em outra aba ou no sistema (sem escolha
 * salva). O ícone visível vem do CSS por data-theme, então não pisca antes da
 * hidratação.
 */
export function ThemeToggle({ label }: { label: string }) {
  const { progress, ready } = useProgress();
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)');
  const theme = progress.theme ?? (systemDark ? 'dark' : 'light');

  useEffect(() => {
    // Na hidratação o valor ainda não é o salvo: o do script vale.
    if (ready) document.documentElement.dataset.theme = theme;
  }, [ready, theme]);

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={label}
      aria-pressed={theme === 'dark'}
      onClick={() =>
        progressStore.setTheme(theme === 'dark' ? 'light' : 'dark')
      }
    >
      <SunIcon className={styles.sun} size={20} />
      <MoonIcon className={styles.moon} size={20} />
    </button>
  );
}
