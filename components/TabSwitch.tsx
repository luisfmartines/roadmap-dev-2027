'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Tab } from '@/lib/schema';
import { useSlidingPill } from '@/lib/useSlidingPill';
import styles from './TabSwitch.module.css';

type Props = { tabs: Tab[]; label: string };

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
  const { listRef, style, ready } = useSlidingPill<HTMLDivElement>(
    'a[aria-current="page"]',
    active?.id,
  );

  return (
    <nav aria-label={label}>
      <div
        ref={listRef}
        className={styles.tabs}
        data-measured={style ? '' : undefined}
        data-ready={ready ? '' : undefined}
      >
        {style ? (
          <span className={styles.pill} aria-hidden="true" style={style} />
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
