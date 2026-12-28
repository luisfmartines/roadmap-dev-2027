import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

const nextButton = (page: Page) => page.getByTestId('next-course');
const filter = (page: Page, name: string) =>
  page
    .getByRole('group', { name: 'Filtrar cursos por origem' })
    .getByRole('button', { name });
const cards = (page: Page) => page.getByTestId('course-card');
const freeCards = (page: Page) => page.getByTestId('free-card');

test('lista única: todos os cursos visíveis, sem nada recolhido', async ({
  page,
}) => {
  await page.goto('/alura');
  await expect(
    page.getByText('63 cursos na fase 1 · 393h de cursos da Alura'),
  ).toBeVisible();
  await expect(cards(page)).toHaveCount(101);
  await expect(page.locator('main:visible [aria-expanded]')).toHaveCount(0);
  await expect(page.locator('main:visible')).not.toContainText('Avulso');
  const hidden = await cards(page).evaluateAll(
    (all) => all.filter((card) => !card.checkVisibility()).length,
  );
  expect(hidden).toBe(0);
});

test('marcar cursos da Alura e gratuitos atualiza a barra e o "Próximo curso"', async ({
  page,
}) => {
  await page.goto('/alura');
  await expect(nextButton(page)).toContainText('1. Git Colaborativo');

  for (const name of [
    /^Status de Git Colaborativo/,
    /^Status de Sistema Operacional Linux/,
    /^Status de Guia de projetos com uv/,
  ]) {
    await page
      .getByRole('group', { name })
      .getByRole('button', { name: 'Feito' })
      .click();
  }
  await expect(page.getByTestId('course-progress')).toHaveText(
    '3 de 63 feitos',
  );
  await expect(nextButton(page)).toContainText('4. Python: aplicando');

  // O botão leva ao item seguinte e o foca.
  await nextButton(page).click();
  const card = page.locator('#curso-python-aplicando-orientacao-objetos');
  await expect(card).toHaveAttribute('data-next');
  await expect(card.getByRole('link')).toBeFocused();
  await expect(card).toBeInViewport();

  await page.reload();
  await expect(page.getByTestId('course-progress')).toHaveText(
    '3 de 63 feitos',
  );
  await expect(page.locator('#curso-uv-projects')).toHaveAttribute(
    'data-status',
    'done',
  );
});

test('filtro pelo teclado, guardado na URL', async ({ page }) => {
  await page.goto('/alura');
  await expect(filter(page, 'Todos')).toHaveAttribute('aria-pressed', 'true');

  await filter(page, 'Todos').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/alura\?origem=alura$/);
  await expect(cards(page)).toHaveCount(70);

  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(page).toHaveURL(/\/alura\?origem=gratuitos$/);
  await expect(filter(page, 'Gratuitos')).toBeFocused();
  await expect(freeCards(page)).toHaveCount(31);
  await expect(cards(page)).toHaveCount(0);

  // O endereço abre direto na mesma visualização.
  await page.reload();
  await expect(freeCards(page)).toHaveCount(31);

  // Clicar na aba volta à lista inteira.
  await page
    .getByRole('navigation', { name: 'Seções do roadmap' })
    .getByRole('link', { name: 'Cursos' })
    .click();
  await expect(page).toHaveURL(/\/alura$/);
  await expect(cards(page)).toHaveCount(101);
});

for (const [width, columns] of [
  [1280, 3],
  [800, 2],
  [375, 1],
] as const) {
  test(`gratuitos em ${width}px: ${columns} por linha, sem estourar a página`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/alura?origem=gratuitos');
    await expect(freeCards(page)).toHaveCount(31);
    await page.evaluate(() => document.fonts.ready);
    const grid = page.locator('#parte-05 ul').first();
    expect(
      await grid.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(' ').length,
      ),
    ).toBe(columns);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    // O seletor de status cabe dentro do card.
    const overflow = await freeCards(page).evaluateAll(
      (all) =>
        all.filter((card) => {
          const group = card.querySelector('[role="group"]')!;
          return (
            group.scrollWidth > group.clientWidth ||
            group.getBoundingClientRect().right >
              card.getBoundingClientRect().right
          );
        }).length,
    );
    expect(overflow).toBe(0);
  });
}

test('o card gratuito inteiro abre o site em nova aba; o status, não', async ({
  page,
  context,
}) => {
  // Nenhum site de fora é acessado de verdade.
  await context.route(/^https:\/\//, (route) =>
    route.fulfill({ contentType: 'text/html', body: 'ok' }),
  );
  await page.goto('/alura?origem=gratuitos');
  const card = page.locator('#curso-uv-projects');
  await card.getByRole('button', { name: 'Em andamento' }).click();
  await expect(
    card.getByRole('button', { name: 'Em andamento' }),
  ).toHaveAttribute('aria-pressed', 'true');
  expect(context.pages()).toHaveLength(1);

  // Clique no canto do card, longe do texto do link.
  const popup = page.waitForEvent('popup');
  await card.click({ position: { x: 200, y: 20 } });
  expect((await popup).url()).toBe(
    'https://docs.astral.sh/uv/guides/projects/',
  );
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`hover do card gratuito com movimento ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/alura?origem=gratuitos');
    const card = page.locator('#curso-uv-projects');
    await card.hover();
    await expect(card).toHaveCSS(
      'transform',
      reducedMotion === 'reduce' ? 'none' : 'matrix(1, 0, 0, 1, 0, -2)',
    );
  });
}

test('tópico mostra "Onde estudar" com a lista única', async ({ page }) => {
  await page.goto('/?topic=02-fastapi');
  const study = page.locator('#topico-02-fastapi').getByTestId('study');
  await expect(study).toContainText('Onde estudar');
  await expect(study).toContainText('Alura · 8h');
  await expect(study).toContainText('Gratuito · Eduardo Mendes');
  await expect(
    study.getByRole('link', { name: /^FastAPI do Zero/ }),
  ).toHaveAttribute('href', 'https://fastapidozero.dunossauro.com/estavel/');
});

test('"Ver cursos" no nó da parte leva à parte em /alura', async ({ page }) => {
  await page.goto('/');
  await page.locator('#no-parte-03').click();
  const summary = page
    .locator('section[aria-labelledby="no-parte-03"]')
    .getByTestId('part-courses');
  await expect(summary).toContainText(/\d+ cursos · \d+h de cursos da Alura/);

  await summary.getByRole('link', { name: 'Ver cursos da etapa 03' }).click();
  await expect(page).toHaveURL(/\/alura#parte-03$/);
  // O id é único mesmo com a rota anterior guardada (escondida) no DOM.
  await expect(page.locator('#parte-03')).toHaveCount(1);
  await expect(page.locator('#parte-03-titulo')).toBeInViewport();
});

test('mostra a trilha contínua, com os links', async ({ page }) => {
  await page.goto('/alura');
  const track = page.locator('section[aria-labelledby="cursos-trilha"]');
  await expect(track).toContainText('Trilha contínua de algoritmos');
  await expect(
    track.getByRole('link', { name: /Lista de problemas no NeetCode/ }),
  ).toHaveAttribute('href', 'https://neetcode.io/practice');
  await expect(
    track.getByRole('link', { name: 'Ver tópicos da trilha 15' }),
  ).toHaveAttribute('href', /^\/\?topic=15-/);
});
