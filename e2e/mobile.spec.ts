import { expect, test, type Page } from '@playwright/test';

/** Primeiro cartão de tópico, seu gatilho e o painel. */
function parts(page: Page) {
  const card = page.locator('article').first();
  return {
    card,
    trigger: card.locator('h3 button'),
    panel: page.getByRole('dialog'),
  };
}

const bodyOverflow = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).overflow);

test.describe('celular (375x812)', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });

  test('abre o bottom sheet, fecha com Esc e o foco volta ao cartão', async ({
    page,
  }) => {
    await page.goto('/');
    const { trigger, panel } = parts(page);
    const title = (await trigger.textContent())!.trim();

    await trigger.tap();
    await expect(panel).toBeVisible();
    await expect(panel).toHaveAttribute('aria-modal', 'true');
    await expect(panel).toHaveAccessibleName(title);
    await expect(panel.getByRole('link').first()).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page).toHaveURL(/\?topic=/);
    expect(await bodyOverflow(page)).toBe('hidden');

    // Encostado embaixo, na largura toda.
    await expect
      .poll(async () => {
        const box = (await panel.boundingBox())!;
        return [box.x, box.width, Math.round(box.y + box.height)];
      })
      .toEqual([0, 375, 812]);

    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/\/$/);
    expect(await bodyOverflow(page)).toBe('visible');
  });

  test('o foco fica preso no painel', async ({ page }) => {
    await page.goto('/');
    const { trigger, panel } = parts(page);
    await trigger.tap();
    await expect(panel).toBeVisible();

    const stops = await panel.locator('button, a[href]').count();
    for (const key of ['Tab', 'Shift+Tab']) {
      for (let i = 0; i <= stops; i++) {
        await page.keyboard.press(key);
        expect(
          await panel.evaluate((el) => el.contains(document.activeElement)),
        ).toBe(true);
      }
    }
  });

  test('fecha com toque no overlay', async ({ page }) => {
    await page.goto('/');
    const { trigger, panel } = parts(page);
    await trigger.tap();
    await expect(panel).toBeVisible();
    await page.touchscreen.tap(180, 20);
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('arrastar pouco volta; arrastar bastante para baixo fecha', async ({
    page,
  }) => {
    await page.goto('/');
    const { trigger, panel } = parts(page);
    await trigger.tap();
    await expect
      .poll(async () => {
        const box = (await panel.boundingBox())!;
        return Math.round(box.y + box.height);
      })
      .toBe(812);
    const { y: top, height } = (await panel.boundingBox())!;

    const drag = async (distance: number) => {
      await page.mouse.move(100, top + 12);
      await page.mouse.down();
      await page.mouse.move(100, top + 12 + distance, { steps: 5 });
      expect((await panel.boundingBox())!.y).toBeCloseTo(top + distance, 0);
      // Parado antes de soltar: conta a distância, não a velocidade.
      await page.waitForTimeout(150);
      await page.mouse.up();
    };

    await drag(20);
    await expect
      .poll(async () => Math.round((await panel.boundingBox())!.y))
      .toBe(Math.round(top));

    await drag(Math.round(height * 0.6));
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('coluna única: nó, esquerda, direita, com linha-guia e sem curvas', async ({
    page,
  }) => {
    await page.goto('/');
    const section = page.locator('section').first();
    await expect(section).toHaveAttribute('data-revealed');
    await expect(section.getByTestId('connectors')).toBeHidden();

    const top = async (selector: string) =>
      (await section.locator(selector).first().boundingBox())!.y;
    const node = await top('[data-testid="part-node"]');
    const left = await top('[data-side="left"]');
    const right = await top('[data-side="right"]');
    expect(node).toBeLessThan(left);
    expect(left).toBeLessThan(right);

    const guide = await section
      .locator('[data-side="left"]')
      .evaluate((column) => {
        const style = getComputedStyle(column, '::before');
        const probe = document.createElement('i');
        probe.style.color = 'var(--guide)';
        column.append(probe);
        const expected = getComputedStyle(probe).color;
        probe.remove();
        return {
          width: style.width,
          matches: style.backgroundColor === expected,
        };
      });
    expect(guide).toEqual({ width: '2px', matches: true });
  });

  for (const path of ['/', '/alura', '/trimestres']) {
    test(`sem rolagem horizontal da página em ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(375);
      // A aba ativa fica visível mesmo quando as abas rolam na horizontal.
      await expect(
        page.locator('nav a[aria-current="page"]:visible'),
      ).toBeInViewport({ ratio: 1 });
    });
  }

  // Em 320px o nome do curso não cabe em nenhuma fonte, então o teste não
  // depende da que o sistema usa.
  test('o "Próximo curso" corta o nome longo sem alargar a página', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/alura');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByTestId('next-course')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  });

  test('as abas rolam na horizontal se não couberem', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const list = page.locator('nav > div');
    expect(
      await list.evaluate((el) => ({
        overflows: el.scrollWidth > el.clientWidth,
        overflowX: getComputedStyle(el).overflowX,
      })),
    ).toEqual({ overflows: true, overflowX: 'auto' });
  });
});

test.describe('desktop (1280x900)', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('"Ver detalhes" abre o drawer e o main abre espaço', async ({
    page,
  }) => {
    await page.goto('/');
    const { card, trigger, panel } = parts(page);
    const main = page.locator('main');
    const paddingRight = () =>
      main.evaluate((el) => getComputedStyle(el).paddingRight);

    await trigger.click();
    await expect(panel).toBeHidden();
    const details = card.getByRole('button', { name: /^Ver detalhes/ });
    await details.click();

    await expect(panel).toBeVisible();
    await expect.poll(paddingRight).toBe('420px');
    await expect
      .poll(() => panel.boundingBox())
      .toEqual({ x: 860, y: 0, width: 420, height: 900 });

    // Esc fecha só o painel; o tópico continua aberto.
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(details).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect.poll(paddingRight).toBe('0px');
  });

  test('entre 768 e 1023px o tópico abre no lugar, sem painel', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 900, height: 900 });
    await page.goto('/');
    const { card, trigger, panel } = parts(page);
    await trigger.click();
    await expect(card.getByRole('link').first()).toBeVisible();
    await expect(
      card.getByRole('button', { name: /^Ver detalhes/ }),
    ).toBeHidden();
    await expect(panel).toBeHidden();
  });

  for (const width of [768, 1024, 1280]) {
    test(`as três colunas cabem em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      const { card, trigger, panel } = parts(page);
      await trigger.click();
      if (width >= 1024) {
        await card.getByRole('button', { name: /^Ver detalhes/ }).click();
        await expect(panel).toBeVisible();
      }

      // Nada passa da área útil do <main> (que desconta o drawer).
      await expect
        .poll(() =>
          page.locator('main').evaluate((main) => {
            const limit =
              main.getBoundingClientRect().right -
              parseFloat(getComputedStyle(main).paddingRight);
            return [...main.querySelectorAll('article, article *')].filter(
              (el) =>
                !el.closest('[inert]') &&
                el.getBoundingClientRect().right > limit,
            ).length;
          }),
        )
        .toBe(0);
      // E o selo de nível fica dentro do seu cartão.
      const leaking = await page
        .locator('article [data-level]')
        .evaluateAll((levels) =>
          levels.flatMap((level) =>
            level.getBoundingClientRect().right >
            level.closest('article')!.getBoundingClientRect().right
              ? [level.closest('article')!.id]
              : [],
          ),
        );
      expect(leaking).toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    });
  }
});
