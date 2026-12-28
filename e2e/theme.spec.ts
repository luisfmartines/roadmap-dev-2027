import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const theme = (page: Page) =>
  page.evaluate(() => document.documentElement.dataset.theme);
const toggle = (page: Page) =>
  page.getByRole('button', { name: 'Tema escuro' });

test('o tema escolhido persiste após recarregar', async ({ page }) => {
  await page.goto('/');
  expect(await theme(page)).toBe('light');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');

  await toggle(page).click();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await theme(page)).toBe('dark');
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(15, 18, 23)',
  );

  await page.reload();
  expect(await theme(page)).toBe('dark');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');

  // E vale nas outras páginas; pelo teclado, volta ao claro.
  await page.goto('/alura');
  expect(await theme(page)).toBe('dark');
  await toggle(page).focus();
  await page.keyboard.press('Enter');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  expect(await theme(page)).toBe('light');
});

test.describe('sistema no escuro', () => {
  test.use({ colorScheme: 'dark' });

  test('a primeira visita segue o sistema; a escolha salva vale mais', async ({
    page,
  }) => {
    await page.goto('/');
    expect(await theme(page)).toBe('dark');
    await toggle(page).click();
    await page.reload();
    expect(await theme(page)).toBe('light');
  });

  test('sem flash: já está escuro antes de qualquer script do Next', async ({
    page,
  }) => {
    // Só o script inline do <head> roda: os do Next são bloqueados.
    await page.route('**/_next/static/**/*.js*', (route) => route.abort());
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(await theme(page)).toBe('dark');
  });

  test('sem erro de hidratação', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (/hydrat|#418|#423|#425/i.test(message.text()))
        errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });

  for (const path of [
    '/?topic=02-fastapi',
    '/alura',
    '/alura?origem=gratuitos',
    '/etapas',
  ]) {
    test(`nenhuma violação do axe no escuro em ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      if (path === '/alura?origem=gratuitos') {
        await expect(page.getByTestId('free-card')).toHaveCount(31);
      }
      // Abre o que estiver fechado, para o axe ver todo o conteúdo.
      if (path === '/etapas' || path === '/alura') {
        if (path === '/alura') {
          // Já leu o progresso: o cartão da parte atual abriu.
          await expect(page.getByTestId('next-course')).toBeVisible();
        }
        await page
          .locator('main [aria-expanded="false"]')
          .evaluateAll((triggers: HTMLElement[]) =>
            triggers.forEach((trigger) => trigger.click()),
          );
        await expect(
          page.locator('main [aria-expanded="true"]').first(),
        ).toBeVisible();
        await expect(page.locator('main [aria-expanded="false"]')).toHaveCount(
          0,
        );
      }
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        violations.map(({ id, nodes }) => ({
          id,
          alvos: nodes.map((node) => node.target.join(' ')),
        })),
      ).toEqual([]);
    });
  }
});

test.describe('screenshots no celular', () => {
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(colorScheme, () => {
      test.use({
        colorScheme,
        reducedMotion: 'reduce',
        viewport: { width: 375, height: 812 },
        deviceScaleFactor: 2,
      });

      test(`tema ${colorScheme}`, async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => document.fonts.ready);
        await expect(toggle(page)).toHaveAttribute(
          'aria-pressed',
          String(colorScheme === 'dark'),
        );
        await page.addStyleTag({ content: 'nextjs-portal { display: none; }' });
        const name = colorScheme === 'dark' ? 'escuro' : 'claro';
        await page.screenshot({
          path: `docs/screens/etapa-9-mobile-${name}.png`,
        });
      });
    });
  }
});
