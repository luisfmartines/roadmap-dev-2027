import type { Site } from '@/lib/schema';
import { RouteIcon } from './icons';
import styles from './PageHeader.module.css';

type Props = { site: Site };

export function PageHeader({ site }: Props) {
  return (
    <header className={styles.header}>
      <nav aria-label={site.rotulos.navegacao}>
        <ul className={styles.tabs}>
          {site.abas.map((aba) => {
            const ativa = aba.id === site.abaAtiva;
            return (
              <li key={aba.id}>
                <span
                  className={styles.tab}
                  data-active={ativa || undefined}
                  aria-current={ativa ? 'page' : undefined}
                >
                  {aba.label}
                </span>
              </li>
            );
          })}
        </ul>
      </nav>
      <h1 className={styles.title}>
        <RouteIcon className={styles.icon} size={30} />
        {site.titulo}
      </h1>
      <p className={styles.subtitle}>{site.subtitulo}</p>
    </header>
  );
}
