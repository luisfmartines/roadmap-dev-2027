import type { Metadata } from 'next';
import { StagePartChips } from '@/components/StagePartChips';
import { StageTimeline } from '@/components/StageTimeline';
import { parts, site, stagePlan, stages } from '@/lib/content';
import type { Phase } from '@/lib/schema';
import { stageParts } from '@/lib/stages';
import styles from './page.module.css';

const tab = site.abas.find((aba) => aba.id === 'etapas')!;

export const metadata: Metadata = {
  title: tab.label,
  description: site.etapas.descricao,
};

/** Faixa com os links das partes de uma fase estudada sem sequência. */
function PhaseBand({
  id,
  phase,
  content,
}: {
  id: string;
  phase: Phase;
  content: { title: string; summary: string };
}) {
  const numbers = parts
    .filter((part) => part.phase === phase)
    .map((part) => part.number);
  return (
    <section className={styles.band} aria-labelledby={id}>
      <h2 id={id} className={styles.bandTitle}>
        {content.title}
      </h2>
      <p className={styles.bandText}>{content.summary}</p>
      <StagePartChips parts={stageParts(numbers, parts)} />
    </section>
  );
}

export default function Page() {
  const labels = site.etapas;
  const { phase1, phase2, continuous, rule } = stagePlan;
  const items = stages.map((stage) => ({
    stage,
    parts: stageParts([stage.number], parts),
  }));

  return (
    <main className={styles.main}>
      <p className={styles.pace}>{labels.ritmo}</p>
      <section className={styles.phase} aria-labelledby="etapas-fase-1">
        <h2 id="etapas-fase-1" className={styles.phaseTitle}>
          {phase1.title}
        </h2>
        <StageTimeline items={items} labels={labels} />
      </section>
      <PhaseBand id="etapas-fase-2" phase={2} content={phase2} />
      <PhaseBand id="etapas-continuas" phase="continua" content={continuous} />
      <section className={styles.band} aria-labelledby="etapas-regra">
        <h2 id="etapas-regra" className={styles.bandTitle}>
          {rule.title}
        </h2>
        <ul className={styles.rule}>
          {rule.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
