import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', title: 'Roadmap Dev 2027' },
  { path: '/alura', title: 'Estude na Alura · Roadmap Dev 2027' },
  { path: '/trimestres', title: 'Trimestres 2027 · Roadmap Dev 2027' },
];

for (const { path, title } of pages) {
  test(`metadados de ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    const content = (selector: string) =>
      page.locator(`head ${selector}`).first().getAttribute('content');

    const description = await content('meta[name="description"]');
    expect(description!.length).toBeGreaterThan(50);
    expect(await content('meta[property="og:title"]')).toBe(title);
    expect(await content('meta[property="og:description"]')).toBe(description);
    expect(await content('meta[property="og:locale"]')).toBe('pt_BR');
    expect(await content('meta[property="og:image"]')).toContain(
      '/opengraph-image',
    );
    expect(await content('meta[property="og:image:alt"]')).toBeTruthy();
    expect(await content('meta[name="twitter:card"]')).toBe(
      'summary_large_image',
    );
    expect(await content('meta[name="twitter:image"]')).toContain(
      '/opengraph-image',
    );

    const canonical = await page
      .locator('head link[rel="canonical"]')
      .getAttribute('href');
    expect(new URL(canonical!).pathname).toBe(path);
    expect(new URL((await content('meta[property="og:url"]'))!).pathname).toBe(
      path,
    );
    await expect(
      page.locator('head link[rel="icon"][type="image/svg+xml"]'),
    ).toHaveCount(1);
  });
}

test('imagem Open Graph, sitemap e robots respondem', async ({ request }) => {
  const image = await request.get('/opengraph-image');
  expect(image.headers()['content-type']).toBe('image/png');

  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url!).pathname,
  );
  expect(urls).toEqual(pages.map(({ path }) => path));

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Allow: \//);
  expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
});

test.describe('CLS no celular', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const { path } of pages) {
    test(`abaixo de 0,05 em ${path}, com a página rolada até o fim`, async ({
      page,
    }) => {
      await page.addInitScript(() => {
        const state = window as unknown as { cls: number };
        state.cls = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const shift = entry as PerformanceEntry & {
              value: number;
              hadRecentInput: boolean;
            };
            if (!shift.hadRecentInput) state.cls += shift.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      // Soma tudo (mais severo que a janela de sessão do CLS oficial).
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
      });
      await page.waitForTimeout(400);
      expect(
        await page.evaluate(() => (window as unknown as { cls: number }).cls),
      ).toBeLessThan(0.05);
      // Toda <img> reserva o próprio espaço.
      expect(
        await page
          .locator('img:not([width][height])')
          .evaluateAll((images) => images.length),
      ).toBe(0);
    });
  }
});
