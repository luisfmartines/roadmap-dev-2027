import type { Metadata } from 'next';
import { Placeholder } from '@/components/Placeholder';
import { site } from '@/lib/content';

const tab = site.abas.find((aba) => aba.id === 'trimestres')!;

export const metadata: Metadata = { title: `${tab.label} · ${site.titulo}` };

export default function Page() {
  return <Placeholder title={tab.label} text={site.rotulos.emBreve} />;
}
