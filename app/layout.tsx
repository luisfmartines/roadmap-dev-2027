import type { Metadata } from 'next';
import { JetBrains_Mono, Onest, Oxanium } from 'next/font/google';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/lib/content';
import './globals.css';

const sans = Onest({ variable: '--font-sans', subsets: ['latin'] });
const mono = JetBrains_Mono({ variable: '--font-mono', subsets: ['latin'] });
const display = Oxanium({ variable: '--font-display', subsets: ['latin'] });

export const metadata: Metadata = {
  title: site.titulo,
  description: site.subtitulo,
};

// Roda antes da primeira pintura. As animações de entrada só escondem o
// conteúdo com html[data-js]: sem JavaScript, tudo fica visível.
const markJs = "document.documentElement.setAttribute('data-js','')";

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      // O script acima muda o atributo antes da hidratação.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
      </head>
      <body>
        {/* No layout, o cabeçalho continua montado entre as páginas e a
            pílula das abas desliza de uma para a outra. */}
        <PageHeader site={site} />
        {children}
      </body>
    </html>
  );
}
