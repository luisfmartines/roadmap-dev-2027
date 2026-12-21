import { expect, test, type Locator, type Page } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

function tabs(page: Page) {
  const nav = page.getByRole('navigation', { name: 'Seções do roadmap' });
  return {
    roadmap: nav.getByRole('link', { name: 'Roadmap' }),
    alura: nav.getByRole('link', { name: 'Estude na Alura' }),
    trimestres: nav.getByRole('link', { name: 'Trimestres 2027' }),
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

/** Botão que abre o cartão do trimestre ("Q1 jan–mar…"). */
function quarterTrigger(page: Page, id: string) {
  return page.getByRole('button', { name: new RegExp(`^${id} `) });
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

  await tab.trimestres.click();
  await expect(page).toHaveURL(/\/trimestres$/);
  await expect(page).toHaveTitle('Trimestres 2027 · Roadmap Dev 2027');
  await expect(tab.trimestres).toHaveAttribute('aria-current', 'page');
  await expect.poll(() => pillMatches(tab.trimestres)).toBe(true);
  await expect(
    page.getByText('~15h/semana · 70% construindo, 30% curso'),
  ).toBeVisible();
  await expect(page.getByTestId('quarter-node')).toHaveCount(4);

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
  await page.goto('/trimestres');
  await page.evaluate(() => document.fonts.ready);
  const rows = page.locator('li:has([data-testid="quarter-node"])');
  await expect(rows).toHaveCount(4);

  // Q1 a Q3: curva até o cartão e até o próximo nó. Q4: só até o cartão.
  for (const [index, row] of (await rows.all()).entries()) {
    await expect(row.locator('path[data-link="card"]')).toHaveCount(1);
    await expect(row.locator('path[data-link="next"]')).toHaveCount(
      index < 3 ? 1 : 0,
    );
  }

  // A curva do Q1 até o Q2 termina no topo do nó do Q2.
  const { end, top } = await rows.first().evaluate((row) => {
    const box = row.getBoundingClientRect();
    const path = row.querySelector<SVGPathElement>('path[data-link="next"]')!;
    const point = path.getPointAtLength(path.getTotalLength());
    const next = row.nextElementSibling!.querySelector(
      '[data-testid="quarter-node"]',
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

test('destaca o trimestre atual pela data', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2027, 7, 10));
  await page.goto('/trimestres');
  await expect(page.getByTestId('quarter-now')).toHaveCount(1);
  await expect(quarterTrigger(page, 'Q3')).toContainText('Agora');
  await expect(page.locator('#trimestre-q3')).toHaveAttribute('data-current');
});

test('antes de 2027, o Q1 fica em destaque', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 19));
  await page.goto('/trimestres');
  await expect(quarterTrigger(page, 'Q1')).toContainText('Agora');
  await expect(page.getByTestId('quarter-now')).toHaveCount(1);
});

// Com cacheComponents, a rota anterior fica no DOM em <Activity hidden>: os
// asserts contam só o que está visível. Vindo do Roadmap, ele volta com o
// estado preservado e os efeitos recriados, e precisa abrir o tópico também.
for (const start of ['/trimestres', '/']) {
  test(`chip de parte abre o tópico certo no Roadmap (início em ${start})`, async ({
    page,
  }) => {
    await page.goto(start);
    if (start === '/') {
      // Chega pela aba: o Roadmap fica escondido, montado, no DOM.
      await tabs(page).trimestres.click();
      await expect(page).toHaveURL(/\/trimestres$/);
    }
    const trigger = quarterTrigger(page, 'Q2');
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

  test('Estude na Alura', async ({ page }) => {
    await page.goto('/alura');
    await page.evaluate(() => document.fonts.ready);
    await hideDevIndicator(page);
    await page.screenshot({ path: 'docs/screens/etapa-6-alura.png' });
  });

  test('Trimestres 2027', async ({ page }) => {
    await page.clock.setFixedTime(new Date(2026, 11, 19));
    await page.goto('/trimestres');
    await page.evaluate(() => document.fonts.ready);
    await quarterTrigger(page, 'Q1').click();
    await expect(quarterTrigger(page, 'Q1')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await hideDevIndicator(page);
    await page.screenshot({
      path: 'docs/screens/etapa-6-trimestres.png',
      fullPage: true,
    });
  });
});
