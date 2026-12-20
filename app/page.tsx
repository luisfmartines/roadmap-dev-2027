import { Roadmap } from '@/components/Roadmap';
import { RoadmapCanvas } from '@/components/RoadmapCanvas';
import { parts, site } from '@/lib/content';

export default function Home() {
  return (
    <main>
      <RoadmapCanvas>
        <Roadmap parts={parts} labels={site.rotulos} />
      </RoadmapCanvas>
    </main>
  );
}
