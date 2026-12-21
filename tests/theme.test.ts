import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createProgressStore, STORAGE_KEY } from '@/lib/progress';
import { themeScript } from '@/lib/theme';

const root = document.documentElement;

function run({ saved, dark }: { saved?: string; dark: boolean }) {
  if (saved !== undefined) localStorage.setItem(STORAGE_KEY, saved);
  vi.stubGlobal('matchMedia', () => ({ matches: dark }));
  new Function(themeScript)();
  return root.getAttribute('data-theme');
}

describe('script do tema', () => {
  beforeEach(() => {
    localStorage.clear();
    root.removeAttribute('data-theme');
    root.removeAttribute('data-js');
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('na primeira visita segue o sistema', () => {
    expect(run({ dark: true })).toBe('dark');
    expect(run({ dark: false })).toBe('light');
    expect(root).toHaveAttribute('data-js');
  });

  it('o tema salvo vale mais que o sistema', () => {
    expect(run({ saved: '{"theme":"light"}', dark: true })).toBe('light');
    expect(run({ saved: '{"theme":"dark"}', dark: false })).toBe('dark');
  });

  it('com o salvo inválido ou o storage bloqueado, segue o sistema', () => {
    expect(run({ saved: '{quebrado', dark: true })).toBe('dark');
    expect(run({ saved: '{"theme":"roxo"}', dark: true })).toBe('dark');
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });
    expect(run({ dark: true })).toBe('dark');
  });
});

describe('tema no progresso', () => {
  beforeEach(() => localStorage.clear());

  it('salva junto do progresso e sobrevive ao zerar', () => {
    const store = createProgressStore(() => localStorage);
    expect(store.getSnapshot().theme).toBeUndefined();
    store.setTheme('dark');
    store.setTopic('02-nestjs', true);
    store.reset();
    const again = createProgressStore(() => localStorage).getSnapshot();
    expect(again.theme).toBe('dark');
    expect(again.topics).toEqual({});
  });
});
