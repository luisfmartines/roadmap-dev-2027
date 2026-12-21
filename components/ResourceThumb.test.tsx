import { fireEvent, render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ResourceThumb } from './ResourceThumb';

const favicon = 'https://www.google.com/s2/favicons?domain=a.com&sz=64';
const image = 'https://a.com/og.png';
const images = (root: HTMLElement) => [...root.querySelectorAll('img')];

it('sem prévia, mostra só o favicon', () => {
  const { container } = render(
    <ResourceThumb image={null} favicon={favicon} />,
  );
  expect(images(container).map((img) => img.src)).toEqual([favicon]);
});

it('revela a prévia ao carregar', async () => {
  const { container } = render(
    <ResourceThumb image={image} favicon={favicon} />,
  );
  const thumb = container.firstElementChild;
  expect(thumb).toHaveAttribute('data-loaded', 'false');
  fireEvent.load(images(container)[1]!);
  await expect.poll(() => thumb?.getAttribute('data-loaded')).toBe('true');
});

it('se o otimizador falhar tenta o host; se falhar de novo, fica o favicon', () => {
  const { container } = render(
    <ResourceThumb image={image} favicon={favicon} />,
  );
  expect(images(container)[1]!.src).toContain('/_next/image');
  fireEvent.error(images(container)[1]!);
  expect(images(container)[1]!.src).toBe(image);
  fireEvent.error(images(container)[1]!);
  expect(images(container).map((img) => img.src)).toEqual([favicon]);
});
