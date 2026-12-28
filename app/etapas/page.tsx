import type { Metadata } from 'next';
import { StagePartChips } from '@/components/StagePartChips';
import { StageTimeline } from '@/components/StageTimeline';
import { continuousStage, parts, site, stages } from '@/lib/content';
import { stageParts } from '@/lib/stages';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'etapas')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.etapas.descricao,
};

export default function Page() {
  const labels = site.etapas;
  const items = stages.map((stage) => ({
    stage,
    parts: stageParts(stage.partNumbers, parts),
  }));

  return (
    <main className={styles.main}>
      <p className={styles.pace}>{labels.ritmo}</p>
      <StageTimeline items={items} labels={labels} />
      <section
        className={styles.continuous}
        aria-labelledby="etapa-continua"
        data-testid="continuous-stage"
      >
        <h2 id="etapa-continua" className={styles.continuousTitle}>
          {continuousStage.title}
        </h2>
        <p className={styles.continuousText}>{continuousStage.summary}</p>
        <StagePartChips
          parts={stageParts(continuousStage.partNumbers, parts)}
        />
      </section>
    </main>
  );
}
