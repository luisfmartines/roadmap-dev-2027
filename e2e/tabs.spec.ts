import { expect, test, type Locator, type Page } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

function tabs(page: Page) {
  const nav = page.getByRole('navigation', { name: 'Seções do roadmap' });
  return {
    roadmap: nav.getByRole('link', { name: 'Roadmap' }),
    alura: nav.getByRole('link', { name: 'Estude na Alura' }),
    etapas: nav.getByRole('link', { name: 'Etapas' }),
  };
}

/** A pílula está exatamente atrás do link. */
function pillMatches(link: Locator) {
  return link.evaluate((el) => {
    const pill = el
      .closest('nav')!
      .querySelector<HTMLElement>('[aria-hidden="true"]')!;
    const a = el.getBoundingClientRect();
    const p = pill.getBoundingClientRect();
    return Math.abs(a.left - p.left) < 1 && Math.abs(a.width - p.width) < 1;
  });
}

/** Botão que abre o cartão da etapa ("Etapa 1 Fundamentos…"). */
function stageTrigger(page: Page, number: number) {
  return page.getByRole('button', { name: new RegExp(`^Etapa ${number} `) });
}

async function hideDevIndicator(page: Page) {
  // Se o teste reaproveitar um `next dev`, o indicador não entra no screenshot.
  await page.addStyleTag({ content: 'nextjs-portal { display: none; }' });
}

test('navega entre as 3 abas e a pílula acompanha', async ({ page }) => {
  const tab = tabs(page);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(tab.roadmap).toHaveAttribute('aria-current', 'page');
  await expect.poll(() => pillMatches(tab.roadmap)).toBe(true);

  await tab.alura.click();
  await expect(page).toHaveURL(/\/alura$/);
  await expect(page).toHaveTitle('Estude na Alura · Roadmap Dev 2027');
  await expect(tab.alura).toHaveAttribute('aria-current', 'page');
  await expect(tab.roadmap).not.toHaveAttribute('aria-current');
  await expect.poll(() => pillMatches(tab.alura)).toBe(true);

  await tab.etapas.click();
  await expect(page).toHaveURL(/\/etapas$/);
  await expect(page).toHaveTitle('Etapas · Roadmap Dev 2027');
  await expect(tab.etapas).toHaveAttribute('aria-current', 'page');
  await expect.poll(() => pillMatches(tab.etapas)).toBe(true);
  await expect(
    page.getByText(
      'Sem datas: você avança quando o projeto da parte fica pronto.',
    ),
  ).toBeVisible();
  await expect(page.getByTestId('stage-node')).toHaveCount(4);

  // E de volta, pelo teclado.
  await tab.roadmap.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/$/);
  await expect(tab.roadmap).toHaveAttribute('aria-current', 'page');
  await expect.poll(() => pillMatches(tab.roadmap)).toBe(true);
});

test('linha do tempo: curvas ligam cada nó ao cartão e ao próximo nó', async ({
  page,
}) => {
  await page.goto('/etapas');
  await page.evaluate(() => document.fonts.ready);
  const rows = page.locator('li:has([data-testid="stage-node"])');
  await expect(rows).toHaveCount(4);

  // Etapas 1 a 3: curva até o cartão e até o próximo nó. Etapa 4: só até o cartão.
  for (const [index, row] of (await rows.all()).entries()) {
    await expect(row.locator('path[data-link="card"]')).toHaveCount(1);
    await expect(row.locator('path[data-link="next"]')).toHaveCount(
      index < 3 ? 1 : 0,
    );
  }

  // A curva da etapa 1 até a 2 termina no topo do nó da 2.
  const { end, top } = await rows.first().evaluate((row) => {
    const box = row.getBoundingClientRect();
    const path = row.querySelector<SVGPathElement>('path[data-link="next"]')!;
    const point = path.getPointAtLength(path.getTotalLength());
    const next = row.nextElementSibling!.querySelector(
      '[data-testid="stage-node"]',
    )!;
    const rect = next.getBoundingClientRect();
    return {
      end: { x: point.x, y: point.y },
      top: {
        x: rect.left + rect.width / 2 - box.left,
        y: rect.top - box.top,
      },
    };
  });
  expect(end.x).toBeCloseTo(top.x, 0);
  expect(end.y).toBeCloseTo(top.y, 0);
});

test('destaca a primeira etapa com item pendente', async ({ page }) => {
  await page.goto('/etapas');
  await expect(page.getByTestId('stage-now')).toHaveCount(1);
  await expect(stageTrigger(page, 1)).toContainText('Agora');
  await expect(page.locator('#etapa-1')).toHaveAttribute('data-current');

  // Conclui as partes 00 a 03 no Roadmap: o destaque passa para a etapa 2.
  await tabs(page).roadmap.click();
  for (const part of ['00', '01', '02', '03']) {
    const section = page.locator(`section[aria-labelledby="no-parte-${part}"]`);
    // all() não espera: garante antes que a página já apareceu.
    await expect(section).toBeVisible();
    for (const box of await section.getByRole('checkbox').all()) {
      await box.click();
      await expect(box).toHaveAttribute('aria-checked', 'true');
    }
  }
  await tabs(page).etapas.click();
  await expect(stageTrigger(page, 2)).toContainText('Agora');
  await expect(page.getByTestId('stage-now')).toHaveCount(1);
});

test('faixa contínua: partes 10 e 11 com link para o Roadmap', async ({
  page,
}) => {
  await page.goto('/etapas');
  const band = page.getByRole('region', { name: 'Contínua' });
  await expect(band).toContainText('inglês desde a 00');
  const links = band.getByRole('link');
  await expect(links).toHaveCount(2);
  await expect(links.first()).toHaveAttribute('href', /^\/\?topic=10-/);
  await expect(links.last()).toHaveAttribute('href', /^\/\?topic=11-/);
});

test('/trimestres redireciona de vez para /etapas', async ({
  page,
  request,
}) => {
  const response = await request.get('/trimestres', { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe('/etapas');
  await page.goto('/trimestres');
  await expect(page).toHaveURL(/\/etapas$/);
});

// Com cacheComponents, a rota anterior fica no DOM em <Activity hidden>: os
// asserts contam só o que está visível. Vindo do Roadmap, ele volta com o
// estado preservado e os efeitos recriados, e precisa abrir o tópico também.
for (const start of ['/etapas', '/']) {
  test(`chip de parte abre o tópico certo no Roadmap (início em ${start})`, async ({
    page,
  }) => {
    await page.goto(start);
    if (start === '/') {
      // Chega pela aba: o Roadmap fica escondido, montado, no DOM.
      await tabs(page).etapas.click();
      await expect(page).toHaveURL(/\/etapas$/);
    }
    const trigger = stageTrigger(page, 2);
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const content = page.locator(
      `[id="${await trigger.getAttribute('aria-controls')}"]`,
    );
    const chip = content.getByRole('link', { name: /^05 / });
    const href = (await chip.getAttribute('href'))!;
    const topicId = new URLSearchParams(href.split('?')[1]).get('topic')!;
    expect(topicId).toMatch(/^05-/);

    await chip.click();
    await expect(page).toHaveURL(new RegExp(`/\\?topic=${topicId}$`));
    await expect(tabs(page).roadmap).toHaveAttribute('aria-current', 'page');

    const card = page.locator(`#topico-${topicId}`);
    await expect(card.locator('h3 button')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(card).toBeInViewport();
    // É o primeiro tópico da parte 05 e o único aberto na página visível.
    await expect(
      page.locator('section[aria-labelledby="no-parte-05"] article').first(),
    ).toHaveAttribute('id', `topico-${topicId}`);
    await expect(
      page.locator('article button[aria-expanded="true"]:visible'),
    ).toHaveCount(1);
  });
}

test('o status de um curso persiste após recarregar', async ({ page }) => {
  await page.goto('/alura');
  const group = page.getByRole('group', { name: /^Status de / }).first();
  const name = await group.getAttribute('aria-label');
  const doing = group.getByRole('button', { name: 'Em andamento' });

  await expect(group.getByRole('button', { name: 'A fazer' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await doing.click();
  await expect(doing).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  const same = page.getByRole('group', { name: name! });
  await expect(
    same.getByRole('button', { name: 'Em andamento' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(same.getByRole('button', { name: 'A fazer' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

test.describe('screenshots', () => {
  test.use({ reducedMotion: 'reduce' });

  test('Roadmap', async ({ page }) => {
    await page.goto('/?topic=03-fastapi');
    await expect(page.locator('#topico-03-fastapi h3 button')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await page.evaluate(() => document.fonts.ready);
    await hideDevIndicator(page);
    await page.screenshot({
      path: 'docs/screens/v3-roadmap.png',
      fullPage: true,
    });
  });

  test('Estude na Alura', async ({ page }) => {
    await page.goto('/alura');
    await page.evaluate(() => document.fonts.ready);
    await hideDevIndicator(page);
    await page.screenshot({ path: 'docs/screens/etapa-6-alura.png' });
  });

  test('Etapas', async ({ page }) => {
    await page.goto('/etapas');
    await page.evaluate(() => document.fonts.ready);
    await stageTrigger(page, 1).click();
    await expect(stageTrigger(page, 1)).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await hideDevIndicator(page);
    await page.screenshot({
      path: 'docs/screens/etapa-6-etapas.png',
      fullPage: true,
    });
  });
});
