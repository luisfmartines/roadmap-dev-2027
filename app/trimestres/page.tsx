import type { Metadata } from 'next';
import { QuarterTimeline } from '@/components/QuarterTimeline';
import { parts, quarters, site } from '@/lib/content';
import { quarterParts } from '@/lib/quarters';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'trimestres')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.trimestres.descricao,
};

export default function Page() {
  const labels = site.trimestres;
  const items = quarters.map((quarter) => ({
    quarter,
    parts: quarterParts(quarter, parts),
  }));

  return (
    <main className={styles.main}>
      <div className={styles.intro}>
        <p className={styles.pace}>{labels.ritmo}</p>
        <p className={styles.band}>{labels.faixa}</p>
      </div>
      <QuarterTimeline items={items} labels={labels} />
    </main>
  );
}
