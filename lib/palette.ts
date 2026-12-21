import type { Theme } from './theme';

/** Nome do token sem "--" → cor #rrggbb. */
export type Palette = Record<string, string>;

function block(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`globals.css sem o bloco ${selector}`);
  return css.slice(start, css.indexOf('}', start));
}

/** Tokens de cor hexadecimais do tema, lidos do texto do globals.css. */
export function readPalette(css: string, theme: Theme): Palette {
  const source = block(css, theme === 'dark' ? "[data-theme='dark']" : ':root');
  return Object.fromEntries(
    [...source.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map(
      ([, name, value]) => [name!, value!],
    ),
  );
}

function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

/** color-mix(in srgb, a <weight>, b). */
export function mix(a: string, b: string, weight: number): string {
  const other = channels(b);
  return `#${channels(a)
    .map((value, i) =>
      Math.round(value * weight + other[i]! * (1 - weight))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** Razão de contraste do WCAG, de 1 a 21. */
export function contrast(a: string, b: string): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light! + 0.05) / (dark! + 0.05);
}
