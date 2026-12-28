import { ProgressSummary } from '@/components/ProgressSummary';
import { ResetProgress } from '@/components/ResetProgress';
import { Roadmap } from '@/components/Roadmap';
import { RoadmapCanvas } from '@/components/RoadmapCanvas';
import { sumHours } from '@/lib/courses';
import {
  continuousTrack,
  coursesByPart,
  coursesByTopic,
  parts,
  site,
} from '@/lib/content';
import styles from './page.module.css';

/** Número da parte → resumo dos cursos dela, para o nó. */
const summaryByPart = Object.fromEntries(
  parts.map(({ number }) => {
    const own = coursesByPart(number);
    return [number, { courses: own.length, hours: sumHours(own) }];
  }),
);

/** id do tópico → cursos de "Onde estudar". */
const studyByTopic = Object.fromEntries(
  parts.flatMap((part) =>
    part.topics.map(({ id }) => [id, coursesByTopic(id)]),
  ),
);

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <ProgressSummary parts={parts} labels={site.rotulos.progresso} />
        <RoadmapCanvas>
          <Roadmap
            parts={parts}
            labels={site.rotulos}
            coursesByPart={summaryByPart}
            studyByTopic={studyByTopic}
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
