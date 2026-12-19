import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

test('layout estático mostra as 12 partes com seus projetos', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Roadmap Dev 2027' }),
  ).toBeVisible();
  await expect(page.getByTestId('part-node')).toHaveCount(12);
  await expect(page.getByText('PROJETO PRÁTICO', { exact: true })).toHaveCount(
    12,
  );

  await page.evaluate(() => document.fonts.ready);
  // Se o teste reaproveitar um `next dev`, o indicador não entra no screenshot.
  await page.addStyleTag({ content: 'nextjs-portal { display: none; }' });
  await page.screenshot({ path: 'docs/screens/etapa-2.png' });
});
