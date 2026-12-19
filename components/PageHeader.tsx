import type { Site } from '@/lib/schema';
import { RouteIcon } from './icons';
import { TabSwitch } from './TabSwitch';
import styles from './PageHeader.module.css';

type Props = { site: Site };

export function PageHeader({ site }: Props) {
  return (
    <header className={styles.header}>
      <TabSwitch tabs={site.abas} label={site.rotulos.navegacao} />
      <h1 className={styles.title}>
        <RouteIcon className={styles.icon} size={30} />
        {site.titulo}
      </h1>
      <p className={styles.subtitle}>{site.subtitulo}</p>
    </header>
  );
}
