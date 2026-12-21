import { describe, expect, it } from 'vitest';
import { dragOffset, shouldDismiss } from '@/lib/sheetDrag';

describe('sheetDrag', () => {
  it('só acompanha o arraste para baixo', () => {
    expect(dragOffset(100, 160)).toBe(60);
    expect(dragOffset(100, 40)).toBe(0);
  });

  it('fecha ao passar de um quarto da altura', () => {
    expect(shouldDismiss({ offset: 99, height: 400, velocity: 0 })).toBe(false);
    expect(shouldDismiss({ offset: 101, height: 400, velocity: 0 })).toBe(true);
  });

  it('fecha com um gesto rápido, mas não com um toque tremido', () => {
    expect(shouldDismiss({ offset: 40, height: 400, velocity: 0.8 })).toBe(
      true,
    );
    expect(shouldDismiss({ offset: 4, height: 400, velocity: 0.8 })).toBe(
      false,
    );
  });
});
