import { PageHeader } from '@/components/PageHeader';
import { PartSection } from '@/components/PartSection';
import { RoadmapCanvas } from '@/components/RoadmapCanvas';
import { parts, site } from '@/lib/content';

export default function Home() {
  return (
    <main>
      <PageHeader site={site} />
      <RoadmapCanvas>
        {parts.map((part) => (
          <PartSection
            key={part.slug}
            part={part}
            projectLabel={site.rotulos.projeto}
            levelLabels={site.rotulos.niveis}
          />
        ))}
      </RoadmapCanvas>
    </main>
  );
}
