import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

const next = (page: Page) => page.getByTestId('next-course');
const toggle = (page: Page, part: string) =>
  page.locator(`#parte-${part} h3 button`);
/** Números das partes com o cartão aberto. */
const openParts = (page: Page) =>
  page
    .locator('[id^="parte-"]:has(h3 button[aria-expanded="true"])')
    .evaluateAll((all) => all.map((el) => el.id.slice(-2)));
/** Abre a página já com estes status salvos. */
const withCourses = (page: Page, courses: Record<string, string>) =>
  page.addInitScript((saved) => {
    if (sessionStorage.getItem('ok')) return;
    sessionStorage.setItem('ok', '1');
    localStorage.setItem(
      'roadmap:v1',
      JSON.stringify({
        schemaVersion: 4,
        topics: {},
        projects: {},
        courses: saved,
      }),
    );
  }, courses);
const filter = (page: Page, name: string) =>
  page
    .getByRole('group', { name: 'Filtrar cursos por origem' })
    .getByRole('button', { name });
const cards = (page: Page) => page.getByTestId('course-card');
const freeCards = (page: Page) => page.getByTestId('free-card');

test('sem progresso, só a parte 01 abre; mouse e teclado abrem e fecham', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/alura');
  await expect(
    page.getByText('63 cursos na fase 1 · 393h de cursos da Alura'),
  ).toBeVisible();
  await expect(cards(page)).toHaveCount(101);
  await expect(page.locator('main:visible')).not.toContainText('Avulso');
  await expect.poll(() => openParts(page)).toEqual(['01']);
  await expect(toggle(page, '01')).toContainText('0 de 11 feitos');
  await expect(page.locator('#curso-uv-projects')).toBeVisible();

  // Mouse: abrir um não fecha o outro.
  await toggle(page, '02').click();
  expect(await openParts(page)).toEqual(['01', '02']);
  await expect(page.locator('#curso-cs50-sql')).toBeInViewport();
  await toggle(page, '01').click();
  expect(await openParts(page)).toEqual(['02']);

  // Teclado: o que está fechado não recebe foco.
  await toggle(page, '01').focus();
  await page.keyboard.press('Tab');
  await expect(toggle(page, '02')).toBeFocused();
  await page.keyboard.press('Enter');
  expect(await openParts(page)).toEqual([]);
  await page.keyboard.press('Tab');
  await expect(toggle(page, '03')).toBeFocused();
  await page.keyboard.press('Space');
  expect(await openParts(page)).toEqual(['03']);
  await page.keyboard.press('Tab');
  await expect(
    page.locator('#parte-03').getByTestId('course-card').first().locator('a'),
  ).toBeFocused();
  expect(errors).toEqual([]);
});

test('com um curso da 03 em andamento, só a 03 abre e ele é o da vez', async ({
  page,
}) => {
  await withCourses(page, { 'docker-workshop': 'doing' });
  await page.goto('/alura');
  await expect(next(page)).toContainText('Continue de onde parou');
  await expect(next(page)).toContainText('Parte 03 · Gratuito');
  await expect.poll(() => openParts(page)).toEqual(['03']);

  // Concluído, volta ao primeiro A fazer; a 03 continua aberta.
  await next(page).getByRole('button', { name: 'Feito' }).click();
  await expect(next(page)).toContainText('Próximo curso');
  await expect(next(page)).toContainText('Git Colaborativo');
  expect(await openParts(page)).toEqual(['01', '03']);
});

test('o "Próximo curso" troca ao concluir, e o nome abre o cartão certo', async ({
  page,
}) => {
  await page.goto('/alura');
  await expect(next(page)).toContainText('Git Colaborativo');
  await expect(
    next(page).getByRole('link', { name: /^Abrir curso/ }),
  ).toHaveAttribute('target', '_blank');

  for (const name of ['Git Colaborativo', 'Sistema Operacional', 'Guia de']) {
    await expect(next(page)).toContainText(name);
    await next(page).getByRole('button', { name: 'Feito' }).click();
  }
  await expect(page.getByTestId('course-progress')).toHaveText(
    '3 de 63 feitos',
  );
  await expect(next(page)).toContainText('Python: aplicando');

  await toggle(page, '01').click();
  expect(await openParts(page)).toEqual([]);
  await next(page)
    .getByRole('button', { name: /^Python: aplicando/ })
    .click();
  expect(await openParts(page)).toEqual(['01']);
  const card = page.locator('#curso-python-aplicando-orientacao-objetos');
  await expect(card).toHaveAttribute('data-next');
  await expect(card.getByRole('link')).toBeFocused();
  await expect(card).toBeInViewport({ ratio: 1 });

  await page.reload();
  await expect(page.getByTestId('course-progress')).toHaveText(
    '3 de 63 feitos',
  );
  await expect(page.locator('#curso-uv-projects')).toHaveAttribute(
    'data-status',
    'done',
  );
});

for (const width of [1280, 375]) {
  test(`o "Próximo curso" fica na mesma linha da lista em ${width}px`, async ({
    page,
  }) => {
    // O nome mais longo do plano.
    await withCourses(page, {
      'ia-seguranca-desenvolvimento-software': 'doing',
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/alura');
    await expect.poll(() => openParts(page)).toEqual(['10']);
    const edges = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((el) => {
          const { left, right } = el.getBoundingClientRect();
          return [left, right];
        });
    const box = await edges('[data-testid="next-course"]');
    expect(await edges('#parte-01 h3 button')).toEqual(box);
    expect(await edges('#parte-10 [data-testid="course-card"]')).toEqual(box);

    const name = next(page).getByRole('button').first();
    expect(await name.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
      true,
    );
    if (width === 375) {
      const link = await next(page).getByRole('link').boundingBox();
      const status = await next(page).getByRole('group').boundingBox();
      const card = await next(page).boundingBox();
      // 16px de padding e 1px de borda de cada lado.
      expect(link!.width).toBe(card!.width - 34);
      expect(status!.width).toBe(link!.width);
    }
  });

  test(`a altura do "Próximo curso" já vem reservada em ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/alura');
    await page.evaluate(() => document.fonts.ready);
    const filterTop = () =>
      page
        .getByRole('group', { name: 'Filtrar cursos por origem' })
        .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await expect(next(page)).toBeVisible();
    const loaded = await filterTop();

    // O HTML do servidor, sem os scripts do Next: antes de ler o progresso.
    await page.route('**/_next/static/**/*.js*', (route) => route.abort());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    await expect(next(page)).toHaveCount(0);
    expect(await filterTop()).toBe(loaded);
  });
}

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
  // A parte pedida abre, junto com a atual, e fica na tela.
  await expect.poll(() => openParts(page)).toEqual(['01', '03']);
  await page.waitForTimeout(600); // os cartões abrem e a página se ajusta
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

test.describe('screenshots', () => {
  test.use({ reducedMotion: 'reduce', colorScheme: 'dark' });

  for (const [width, suffix] of [
    [1280, ''],
    [375, '-celular'],
  ] as const) {
    test(`v4.4 em ${width}px`, async ({ page }) => {
      const shot = (name: string) => `docs/screens/${name}${suffix}.png`;
      const settle = async () => {
        await page.evaluate(() => document.fonts.ready);
        await page.addStyleTag({ content: 'nextjs-portal { display: none; }' });
      };
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      await settle();
      await page.screenshot({ path: shot('v44-topo') });

      await withCourses(page, {
        'git-colaborativo-workflows-e-boas-praticas-em-equipe': 'done',
      });
      await page.goto('/alura');
      await expect.poll(() => openParts(page)).toEqual(['01']);
      await settle();
      await page.screenshot({ path: shot('v44-proximo-curso') });
      await page.screenshot({ path: shot('v44-cartoes'), fullPage: true });
    });
  }
});
