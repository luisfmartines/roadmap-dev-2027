import type { Metadata } from 'next';
import { JetBrains_Mono, Onest, Oxanium } from 'next/font/google';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/lib/content';
import { siteUrl } from '@/lib/siteUrl';
import { themeScript } from '@/lib/theme';
import './globals.css';

const sans = Onest({ variable: '--font-sans', subsets: ['latin'] });
const mono = JetBrains_Mono({ variable: '--font-mono', subsets: ['latin'] });
const display = Oxanium({ variable: '--font-display', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: site.titulo, template: `%s · ${site.titulo}` },
  description: site.descricao,
  // "./" = a rota de cada página. Título e descrição do Open Graph e do
  // Twitter vêm dos da página; a imagem, de opengraph-image.tsx.
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.titulo,
    url: './',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      // O script do <head> muda os atributos antes da hidratação.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
