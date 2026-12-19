'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import type { Tab } from '@/lib/schema';
import styles from './TabSwitch.module.css';

type Props = { tabs: Tab[]; label: string };

type Pill = { x: number; width: number };

/** Aba da rota atual: "/" só casa com "/", as demais também com sub-rotas. */
export function activeTab(tabs: Tab[], pathname: string): Tab | undefined {
  return tabs.find((tab) =>
    tab.href === '/'
      ? pathname === '/'
      : pathname === tab.href || pathname.startsWith(`${tab.href}/`),
  );
}

/**
 * Abas de navegação entre as páginas. Uma pílula absoluta fica atrás da aba
 * ativa e desliza até a nova (translateX + width medidos), sem animar layout.
 *
 * Sem JavaScript (antes de medir), a própria aba ativa pinta o fundo.
 */
export function TabSwitch({ tabs, label }: Props) {
  const pathname = usePathname();
  const active = activeTab(tabs, pathname);
  const listRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<Pill | null>(null);
  // A primeira posição entra sem transição; só as trocas seguintes deslizam.
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const link = listRef.current?.querySelector<HTMLElement>(
      'a[aria-current="page"]',
    );
    if (!link) {
      setPill(null);
      return;
    }
    const next = { x: link.offsetLeft, width: link.offsetWidth };
    setPill((current) =>
      current && current.x === next.x && current.width === next.width
        ? current
        : next,
    );
  }, []);

  // Antes da pintura, para a pílula não aparecer na aba antiga.
  useLayoutEffect(measure, [measure, active?.id]);

  useEffect(() => {
    let mounted = true;
    const frame = requestAnimationFrame(() => setReady(true));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(() => {
      if (mounted) measure();
    });
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  return (
    <nav aria-label={label}>
      <div
        ref={listRef}
        className={styles.tabs}
        data-measured={pill ? '' : undefined}
        data-ready={ready && pill ? '' : undefined}
      >
        {pill ? (
          <span
            className={styles.pill}
            aria-hidden="true"
            style={
              {
                '--pill-x': `${pill.x}px`,
                '--pill-width': `${pill.width}px`,
              } as CSSProperties
            }
          />
        ) : null}
        <ul className={styles.list}>
          {tabs.map((tab) => {
            const current = tab.id === active?.id;
            return (
              <li key={tab.id}>
                <Link
                  href={tab.href}
                  className={styles.tab}
                  aria-current={current ? 'page' : undefined}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
