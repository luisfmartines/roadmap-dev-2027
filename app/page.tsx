import { PageHeader } from '@/components/PageHeader';
import { Roadmap } from '@/components/Roadmap';
import { RoadmapCanvas } from '@/components/RoadmapCanvas';
import { parts, site } from '@/lib/content';

export default function Home() {
  return (
    <main>
      <PageHeader site={site} />
      <RoadmapCanvas>
        <Roadmap parts={parts} labels={site.rotulos} />
      </RoadmapCanvas>
    </main>
  );
}
