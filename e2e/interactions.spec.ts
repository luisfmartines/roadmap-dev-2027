import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const viewport = { width: 1280, height: 900 };

// Vídeo só neste spec. O do primeiro teste vira docs/screens/etapa-4.webm.
test.use({ viewport, video: { mode: 'on', size: viewport } });

const VIDEO_PATH = 'docs/screens/etapa-4.webm';

/** Gatilho do primeiro tópico da primeira parte. */
function firstTopic(page: Page) {
  const card = page.locator('article').first();
  return { card, trigger: card.locator('h3 button') };
}

async function expectControls(
  page: Page,
  trigger: ReturnType<Page['locator']>,
) {
  const id = await trigger.getAttribute('aria-controls');
  expect(id).toBeTruthy();
  await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
}

test('abre e fecha tópico com mouse e teclado', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const { card, trigger } = firstTopic(page);

  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expectControls(page, trigger);

  // Mouse.
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(card.getByRole('link').first()).toBeVisible();
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  // Teclado: chega pelo Tab, abre com Enter, fecha com Espaço.
  await page.locator('body').click({ position: { x: 5, y: 5 } });
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    if (await trigger.evaluate((el) => el === document.activeElement)) break;
  }
  await expect(trigger).toBeFocused();

  // Anel de foco duplo, desenhado no ::after que cobre o cabeçalho.
  const ring = await trigger.evaluate(
    (el) => getComputedStyle(el, '::after').boxShadow,
  );
  expect(ring).toMatch(/0px 0px 0px 2px.*0px 0px 0px 4px/);

  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  // O link do recurso entra na ordem do Tab só com o tópico aberto.
  await page.keyboard.press('Tab');
  await expect(card.getByRole('link').first()).toBeFocused();
  await trigger.focus();
  await page.keyboard.press('Space');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  // Nó da parte e projeto, também pelo teclado.
  const node = page.getByTestId('part-node').first();
  await node.focus();
  await page.keyboard.press('Enter');
  await expect(node).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(node).toHaveAttribute('aria-expanded', 'false');

  // Esc fecha o nó e o projeto, com o foco de volta no botão.
  await page.keyboard.press('Enter');
  await expect(node).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(node).toHaveAttribute('aria-expanded', 'false');
  await expect(node).toBeFocused();

  const project = page.getByTestId('project-block').first();
  await project.focus();
  await page.keyboard.press('Enter');
  await expect(project).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(project).toHaveAttribute('aria-expanded', 'false');
  await expect(project).toBeFocused();

  // Rola até as partes de baixo para o vídeo mostrar a entrada.
  const last = page.locator('section').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveAttribute('data-revealed');
  await page.waitForTimeout(800);

  const video = page.video();
  await page.close();
  await video?.saveAs(VIDEO_PATH);
});

test('/?topic=02-express-nestjs abre o tópico certo', async ({ page }) => {
  await page.goto('/?topic=02-express-nestjs');
  const card = page.locator('#topico-02-express-nestjs');
  const trigger = card.locator('h3 button');

  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(trigger).toHaveText(/NestJS/);
  await expect(card).toBeInViewport();

  // Só ele aberto em toda a página.
  await expect(
    page.locator('article button[aria-expanded="true"]'),
  ).toHaveCount(1);
});

test('todo gatilho é <button> com aria-expanded e aria-controls válidos', async ({
  page,
}) => {
  await page.goto('/');
  // O CSS do Playwright entra em shadow DOM; fica só o DOM da página, sem o
  // botão das Dev Tools do Next quando o teste reaproveita um `next dev`.
  const { count, problems } = await page
    .locator('[aria-expanded]')
    .evaluateAll((all) => {
      const elements = all.filter((el) => el.getRootNode() === document);
      return {
        count: elements.length,
        problems: elements.flatMap((el) => {
          const issues: string[] = [];
          const name = el.textContent?.trim().slice(0, 40);
          if (el.tagName !== 'BUTTON') issues.push(`${name}: não é <button>`);
          if (el.getAttribute('aria-expanded') !== 'false')
            issues.push(`${name}: começa aberto`);
          const id = el.getAttribute('aria-controls');
          if (!id || !document.getElementById(id))
            issues.push(`${name}: aria-controls sem alvo`);
          return issues;
        }),
      };
    });
  // 14 nós + 14 projetos + os tópicos.
  expect(count).toBeGreaterThan(28);
  expect(problems).toEqual([]);
});

test('abas: aria-current na ativa e pílula desliza até ela', async ({
  page,
}) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Seções do roadmap' });
  const roadmap = nav.getByRole('link', { name: 'Roadmap' });
  const alura = nav.getByRole('link', { name: 'Estude na Alura' });
  const trimestres = nav.getByRole('link', { name: 'Trimestres 2027' });

  await expect(roadmap).toHaveAttribute('aria-current', 'page');
  await expect(alura).not.toHaveAttribute('aria-current');

  const pillMatches = (link: ReturnType<Page['locator']>) =>
    link.evaluate((el) => {
      const pill = el
        .closest('nav')!
        .querySelector<HTMLElement>('[aria-hidden="true"]')!;
      const a = el.getBoundingClientRect();
      const p = pill.getBoundingClientRect();
      return Math.abs(a.left - p.left) < 1 && Math.abs(a.width - p.width) < 1;
    });

  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => pillMatches(roadmap)).toBe(true);

  await alura.click();
  await expect(page).toHaveURL(/\/alura$/);
  await expect(alura).toHaveAttribute('aria-current', 'page');
  await expect(roadmap).not.toHaveAttribute('aria-current');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Roadmap Dev 2027' }),
  ).toBeVisible();
  await expect(page).toHaveTitle('Estude na Alura · Roadmap Dev 2027');
  await expect(
    page.getByRole('heading', { level: 2, name: 'Carreiras de origem' }),
  ).toBeVisible();
  await expect.poll(() => pillMatches(alura)).toBe(true);

  // Teclado: Enter no link também navega.
  await trimestres.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/trimestres$/);
  await expect(trimestres).toHaveAttribute('aria-current', 'page');
  await expect.poll(() => pillMatches(trimestres)).toBe(true);

  // Após o resize, a pílula acompanha a aba.
  await page.setViewportSize({ width: 600, height: 900 });
  await expect.poll(() => pillMatches(trimestres)).toBe(true);
});

test('entrada: seções fora da tela esperam invisíveis e sobem ao aparecer', async ({
  page,
}) => {
  await page.goto('/');
  const last = page.locator('section').last();
  await expect(last).not.toHaveAttribute('data-revealed');
  expect(await last.evaluate((el) => getComputedStyle(el).opacity)).toBe('0');

  // A posição no layout não muda com a entrada (só opacity e transform).
  const before = await last.evaluate((el) => (el as HTMLElement).offsetTop);
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveAttribute('data-revealed');
  await expect
    .poll(() => last.evaluate((el) => getComputedStyle(el).opacity))
    .toBe('1');
  expect(await last.evaluate((el) => (el as HTMLElement).offsetTop)).toBe(
    before,
  );
});

test.describe('com movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' });

  test('tudo visível e sem animação de entrada', async ({ page }) => {
    await page.goto('/');
    const states = await page
      .locator('section')
      .evaluateAll((sections) =>
        sections.map((el) => [
          getComputedStyle(el).opacity,
          getComputedStyle(el).animationName,
        ]),
      );
    // 14 partes + o aviso da trilha contínua de algoritmos.
    expect(states.length).toBe(15);
    for (const state of states) expect(state).toEqual(['1', 'none']);
  });

  // Com o movimento reduzido nada fica no meio de uma animação: o axe vê o
  // estado final de cada elemento.
  for (const path of [
    '/',
    '/?topic=02-express-nestjs',
    '/alura',
    '/trimestres',
  ]) {
    test(`nenhuma violação do axe em ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      if (path.includes('topic')) {
        await expect(
          page.locator('#topico-02-express-nestjs h3 button'),
        ).toHaveAttribute('aria-expanded', 'true');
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

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('as seções aparecem sem esperar a entrada', async ({ page }) => {
    await page.goto('/');
    const opacities = await page
      .locator('section')
      .evaluateAll((sections) =>
        sections.map((el) => getComputedStyle(el).opacity),
      );
    // 14 partes + o aviso da trilha contínua de algoritmos.
    expect(opacities).toEqual(Array(15).fill('1'));
    // A aba ativa pinta o próprio fundo, já que não há pílula.
    await expect(page.getByRole('link', { name: 'Roadmap' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});
