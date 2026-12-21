import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrast, mix, readPalette } from '@/lib/palette';

const css = readFileSync('app/globals.css', 'utf8');
const TONES = [
  'navy',
  'amber',
  'violet',
  'green',
  'blue',
  'red',
  'teal',
  'sand',
];
/** WCAG AA para texto normal. */
const AA = 4.5;

describe('contrast', () => {
  it('segue a fórmula do WCAG', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });
});

describe.each(['light', 'dark'] as const)(
  'contraste AA no tema %s',
  (theme) => {
    const palette = readPalette(css, theme);
    const color = (name: string) => palette[name]!;

    it.each(TONES)('%s sobre o fundo, o tom suave e a mistura', (tone) => {
      const text = color(`${tone}-600`);
      const soft = color(`${tone}-100`);
      const backgrounds = {
        bg: color('bg'),
        soft,
        // Cartões de recurso e linhas da Alura: tom suave a 45–55% sobre o fundo.
        mix: mix(soft, color('bg'), 0.55),
      };
      for (const [name, background] of Object.entries(backgrounds)) {
        expect(contrast(text, background), name).toBeGreaterThanOrEqual(AA);
        expect(contrast(color('ink'), background), name).toBeGreaterThanOrEqual(
          AA,
        );
        expect(
          contrast(color('muted'), background),
          name,
        ).toBeGreaterThanOrEqual(AA);
      }
    });

    it('texto e texto secundário sobre as superfícies neutras', () => {
      for (const background of ['bg', 'bg-subtle', 'project-bg']) {
        for (const text of ['ink', 'muted']) {
          expect(
            contrast(color(text), color(background)),
            `${text} em ${background}`,
          ).toBeGreaterThanOrEqual(AA);
        }
      }
      // Aba ativa e botões cheios: --bg sobre --ink e sobre --red-600.
      expect(contrast(color('bg'), color('ink'))).toBeGreaterThanOrEqual(AA);
      expect(contrast(color('bg'), color('red-600'))).toBeGreaterThanOrEqual(
        AA,
      );
    });
  },
);
