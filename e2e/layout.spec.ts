import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

test('mostra as 14 partes com curvas ligando o nó aos tópicos e ao projeto', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Roadmap Dev 2027' }),
  ).toBeVisible();
  await expect(page.getByTestId('part-node')).toHaveCount(14);
  await expect(page.getByText('PROJETO PRÁTICO', { exact: true })).toHaveCount(
    14,
  );

  await page.evaluate(() => document.fonts.ready);

  // Cada parte tem uma curva por tópico e mais uma até o projeto.
  const sections = page.locator('section:has([data-testid="connectors"])');
  await expect(sections).toHaveCount(14);
  for (const section of await sections.all()) {
    const cards = await section.locator('article').count();
    await expect(
      section.locator('[data-testid="connectors"] path[d^="M "]'),
    ).toHaveCount(cards + 1);
  }

  // A curva do primeiro tópico à esquerda termina na borda direita do
  // cabeçalho, no centro vertical dele.
  const first = sections.first();
  const { end, header } = await first.evaluate((section) => {
    const container = section.getBoundingClientRect();
    const path = section.querySelector<SVGPathElement>(
      '[data-testid="connectors"] path',
    )!;
    const length = path.getTotalLength();
    const point = path.getPointAtLength(length);
    const rect = section
      .querySelector('[data-side="left"] header')!
      .getBoundingClientRect();
    return {
      end: { x: point.x, y: point.y },
      header: {
        x: rect.right - container.left,
        y: rect.top + rect.height / 2 - container.top,
      },
    };
  });
  expect(end.x).toBeCloseTo(header.x, 0);
  expect(end.y).toBeCloseTo(header.y, 0);

  // Se o teste reaproveitar um `next dev`, o indicador não entra no screenshot.
  await page.addStyleTag({ content: 'nextjs-portal { display: none; }' });
  await page.screenshot({ path: 'docs/screens/etapa-3.png' });
});
