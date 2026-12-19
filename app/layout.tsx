import type { Metadata } from 'next';
import { JetBrains_Mono, Onest, Oxanium } from 'next/font/google';
import { site } from '@/content/site';
import './globals.css';

const sans = Onest({ variable: '--font-sans', subsets: ['latin'] });
const mono = JetBrains_Mono({ variable: '--font-mono', subsets: ['latin'] });
const display = Oxanium({ variable: '--font-display', subsets: ['latin'] });

export const metadata: Metadata = {
  title: site.titulo,
  description: site.subtitulo,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
