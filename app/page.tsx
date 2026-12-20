import { ProgressSummary } from '@/components/ProgressSummary';
import { ResetProgress } from '@/components/ResetProgress';
import { Roadmap } from '@/components/Roadmap';
import { RoadmapCanvas } from '@/components/RoadmapCanvas';
import { parts, site } from '@/lib/content';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <main>
        <ProgressSummary parts={parts} labels={site.rotulos.progresso} />
        <RoadmapCanvas>
          <Roadmap parts={parts} labels={site.rotulos} />
        </RoadmapCanvas>
      </main>
      <footer className={styles.footer}>
        <ResetProgress labels={site.rotulos.progresso.zerar} />
      </footer>
    </>
  );
}
