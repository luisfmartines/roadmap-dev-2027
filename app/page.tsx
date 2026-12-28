import { ProgressSummary } from '@/components/ProgressSummary';
import { ResetProgress } from '@/components/ResetProgress';
import { Roadmap } from '@/components/Roadmap';
import { RoadmapCanvas } from '@/components/RoadmapCanvas';
import { aluraSummaryByPart, studyByTopic } from '@/lib/alura';
import {
  aluraCourses,
  continuousTrack,
  freeResources,
  parts,
  site,
} from '@/lib/content';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <ProgressSummary parts={parts} labels={site.rotulos.progresso} />
        <RoadmapCanvas>
          <Roadmap
            parts={parts}
            labels={site.rotulos}
            aluraByPart={aluraSummaryByPart(aluraCourses)}
            studyByTopic={studyByTopic(aluraCourses, freeResources)}
            track={continuousTrack}
          />
        </RoadmapCanvas>
      </main>
      <footer className={styles.footer}>
        <ResetProgress labels={site.rotulos.progresso.zerar} />
      </footer>
    </>
  );
}
