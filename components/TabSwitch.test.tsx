import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { site } from '@/lib/content';
import { activeTab, TabSwitch } from './TabSwitch';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

const tabs = site.abas;

describe('activeTab', () => {
  it('casa "/" só com a raiz e as outras rotas também com sub-rotas', () => {
    expect(activeTab(tabs, '/')?.id).toBe('roadmap');
    expect(activeTab(tabs, '/alura')?.id).toBe('alura');
    expect(activeTab(tabs, '/trimestres/q1')?.id).toBe('trimestres');
    expect(activeTab(tabs, '/aluraxyz')).toBeUndefined();
    expect(activeTab(tabs, '/outra')).toBeUndefined();
  });
});

describe('TabSwitch', () => {
  beforeEach(() => {
    pathname = '/';
  });

  it('renderiza as três abas como links com aria-current na ativa', () => {
    pathname = '/alura';
    render(<TabSwitch tabs={tabs} label={site.rotulos.navegacao} />);

    const nav = screen.getByRole('navigation', {
      name: site.rotulos.navegacao,
    });
    expect(nav).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/',
      '/alura',
      '/trimestres',
    ]);
    expect(
      screen.getByRole('link', { name: 'Estude na Alura' }),
    ).toHaveAttribute('aria-current', 'page');
    expect(
      links.filter((link) => link.hasAttribute('aria-current')),
    ).toHaveLength(1);
  });

  it('põe a pílula atrás da aba ativa', () => {
    render(<TabSwitch tabs={tabs} label={site.rotulos.navegacao} />);
    const pill = document.querySelector<HTMLElement>('[aria-hidden="true"]');
    expect(pill).not.toBeNull();
    // No jsdom os offsets são 0, mas as variáveis precisam existir.
    expect(pill!.style.getPropertyValue('--pill-x')).toBe('0px');
    expect(pill!.style.getPropertyValue('--pill-width')).toBe('0px');
  });
});
