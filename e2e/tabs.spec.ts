import { expect, test, type Locator, type Page } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

function tabs(page: Page) {
  const nav = page.getByRole('navigation', { name: 'Seções do roadmap' });
  return {
    roadmap: nav.getByRole('link', { name: 'Roadmap' }),
    alura: nav.getByRole('link', { name: 'Cursos' }),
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

/** Botão que abre o cartão da etapa ("Etapa 01 PYTHON…"). */
function stageTrigger(page: Page, number: string) {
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
  await expect(page).toHaveTitle('Cursos · Roadmap Dev 2027');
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
  await expect(page.getByTestId('stage-node')).toHaveCount(8);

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
  await expect(rows).toHaveCount(8);

  // Etapas 01 a 07: curva até o cartão e até o próximo nó. 08: só até o cartão.
  for (const [index, row] of (await rows.all()).entries()) {
    await expect(row.locator('path[data-link="card"]')).toHaveCount(1);
    await expect(row.locator('path[data-link="next"]')).toHaveCount(
      index < 7 ? 1 : 0,
    );
  }

  // A curva da etapa 01 até a 02 termina no topo do nó da 02.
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
  await expect(stageTrigger(page, '01')).toContainText('Agora');
  await expect(page.locator('#etapa-01')).toHaveAttribute('data-current');

  // Conclui a etapa 01 no Roadmap: o destaque passa para a 02.
  await tabs(page).roadmap.click();
  for (const part of ['01']) {
    const section = page.locator(`section[aria-labelledby="no-parte-${part}"]`);
    // all() não espera: garante antes que a página já apareceu.
    await expect(section).toBeVisible();
    for (const box of await section.getByRole('checkbox').all()) {
      await box.click();
      await expect(box).toHaveAttribute('aria-checked', 'true');
    }
  }
  await tabs(page).etapas.click();
  await expect(stageTrigger(page, '02')).toContainText('Agora');
  await expect(page.getByTestId('stage-now')).toHaveCount(1);
});

test('em janela baixa, a etapa 01 aparece sem precisar rolar', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 600 });
  await page.goto('/etapas');
  const row = page.locator('li:has(#etapa-01)');
  await expect(row).toBeInViewport();
  await expect(row).toHaveCSS('opacity', '1');
});

test('marco das candidaturas aparece entre as etapas 05 e 06', async ({
  page,
}) => {
  await page.goto('/etapas');
  const milestone = page.getByTestId('stage-milestone');
  await expect(milestone).toHaveText('Comece a se candidatar toda semana');
  const top = async (locator: Locator) => (await locator.boundingBox())!.y;
  expect(await top(milestone)).toBeGreaterThan(
    await top(page.locator('#etapa-05')),
  );
  expect(await top(milestone)).toBeLessThan(
    await top(page.locator('#etapa-06')),
  );
});

test('fase 2 e contínuas: faixas com link para o Roadmap, e a regra', async ({
  page,
}) => {
  await page.goto('/etapas');
  for (const { name, text, numbers } of [
    {
      name: 'Fase 2 · Crescer até pleno',
      text: 'Escolha pelo que o seu emprego ou a próxima vaga pedir.',
      numbers: ['09', '10', '11', '12', '13', '14'],
    },
    {
      name: 'Contínuas',
      text: 'Algoritmos da etapa 02 em diante e candidaturas a partir da 05.',
      numbers: ['15', '16'],
    },
  ]) {
    const band = page.getByRole('region', { name });
    await expect(band).toContainText(text);
    const links = band.getByRole('link');
    await expect(links).toHaveCount(numbers.length);
    for (const [index, number] of numbers.entries()) {
      await expect(links.nth(index)).toHaveAttribute(
        'href',
        new RegExp(`^/\\?topic=${number}-`),
      );
    }
  }
  await expect(
    page
      .getByRole('region', { name: 'Regra para avançar' })
      .getByRole('listitem'),
  ).toHaveCount(4);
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
    const trigger = stageTrigger(page, '05');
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
  // O seletor do card na lista; o "Próximo curso" tem um igual.
  const list = page.locator('#parte-01');
  const group = list.getByRole('group', { name: /^Status de / }).first();
  const name = await group.getAttribute('aria-label');
  const doing = group.getByRole('button', { name: 'Em andamento' });

  await expect(group.getByRole('button', { name: 'A fazer' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await doing.click();
  await expect(doing).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  const same = list.getByRole('group', { name: name! });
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
    await page.goto('/?topic=02-fastapi');
    await expect(page.locator('#topico-02-fastapi h3 button')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await page.evaluate(() => document.fonts.ready);
    await hideDevIndicator(page);
    await page.screenshot({
      path: 'docs/screens/v4-roadmap.png',
      fullPage: true,
    });
  });

  test('Cursos', async ({ page }) => {
    await page.goto('/alura');
    await page.evaluate(() => document.fonts.ready);
    await hideDevIndicator(page);
    await page.screenshot({
      path: 'docs/screens/v4-cursos.png',
      fullPage: true,
    });
  });

  for (const [name, width] of [
    ['v4-gratuitos', 1280],
    ['v4-gratuitos-celular', 375],
  ] as const) {
    test(`Gratuitos em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/alura?origem=gratuitos');
      await expect(page.getByTestId('free-card')).toHaveCount(31);
      await page.evaluate(() => document.fonts.ready);
      await hideDevIndicator(page);
      await page.screenshot({
        path: `docs/screens/${name}.png`,
        fullPage: true,
      });
    });
  }

  test('Etapas', async ({ page }) => {
    await page.goto('/etapas');
    await page.evaluate(() => document.fonts.ready);
    await stageTrigger(page, '01').click();
    await expect(stageTrigger(page, '01')).toHaveAttribute(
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
