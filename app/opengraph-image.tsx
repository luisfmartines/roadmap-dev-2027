import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { parts, site } from '@/lib/content';
import { readPalette } from '@/lib/palette';

export const alt = `${site.titulo}: ${site.subtitulo}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Gerada no build. O next/og não entende var(), então as cores saem do próprio
 * globals.css.
 */
export default function OpengraphImage() {
  const colors = readPalette(
    readFileSync(join(process.cwd(), 'app/globals.css'), 'utf8'),
    'light',
  );

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        padding: '0 64px',
        background: colors.bg,
        color: colors.ink,
      }}
    >
      <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: -3 }}>
        {site.titulo}
      </div>
      <div style={{ marginTop: 8, color: colors.muted, fontSize: 34 }}>
        {site.subtitulo}
      </div>
      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 44 }}
      >
        {parts.map((part) => (
          <div
            key={part.number}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 16px 8px 8px',
              border: `2px solid ${colors[`${part.tone}-600`]}`,
              borderRadius: 10,
              color: colors[`${part.tone}-600`],
              fontSize: 22,
            }}
          >
            <div
              style={{
                display: 'flex',
                padding: '2px 8px',
                borderRadius: 6,
                background: colors[`${part.tone}-100`],
              }}
            >
              {part.number}
            </div>
            {part.title}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
