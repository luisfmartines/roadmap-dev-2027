import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

const nextButton = (page: Page) => page.getByTestId('next-course');
const careerBar = (page: Page, slug: string) =>
  page.getByTestId(`career-${slug}`).getByRole('progressbar');
const sectionToggle = (page: Page, part: string) =>
  page.locator(`#parte-${part}-titulo`);

test('marcar um curso como Feito atualiza a barra da carreira e o "Próximo curso"', async ({
  page,
}) => {
  await page.goto('/alura');
  await expect(page.getByText('43 cursos principais · 379h')).toBeVisible();

  // Só a seção do próximo item (parte 00) abre sozinha.
  await expect(sectionToggle(page, '00')).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await expect(sectionToggle(page, '01')).toHaveAttribute(
    'aria-expanded',
    'false',
  );

  const first = page.getByRole('group', {
    name: 'Status de Sistema Operacional Linux: fundamentos e administração prática',
  });
  await expect(nextButton(page)).toContainText('1. Git Colaborativo');
  await expect(careerBar(page, 'devops-engineering')).toHaveAttribute(
    'aria-valuenow',
    '0',
  );

  await first.getByRole('button', { name: 'Feito' }).click();

  await expect(careerBar(page, 'devops-engineering')).toHaveAttribute(
    'aria-valuenow',
    '1',
  );
  await expect(page.getByTestId('career-devops-engineering')).toContainText(
    '1 de 2 principais',
  );
  await expect(page.getByTestId('alura-progress')).toHaveText('1 de 43 feitos');
  await expect(sectionToggle(page, '00')).toContainText('1 de 3 feitos · 34h');
  await page
    .getByRole('group', { name: /^Status de Git Colaborativo/ })
    .getByRole('button', { name: 'Feito' })
    .click();
  await expect(nextButton(page)).toContainText('3. Engenharia de software');

  // O botão leva ao item seguinte e o foca.
  await nextButton(page).click();
  const row = page.locator(
    '#curso-engenharia-software-ia-no-fluxo-real-de-desenvolvimento',
  );
  await expect(row).toHaveAttribute('data-next');
  await expect(row.getByRole('link')).toBeFocused();
  await expect(row).toBeInViewport();

  // Persiste após recarregar.
  await page.reload();
  await expect(careerBar(page, 'devops-engineering')).toHaveAttribute(
    'aria-valuenow',
    '1',
  );
  await expect(nextButton(page)).toContainText('3. Engenharia de software');
});

test('curso de apoio fica recolhido, pode ser marcado e não entra na conta', async ({
  page,
}) => {
  await page.goto('/alura');
  const support = page.locator('#parte-00').getByTestId('support-courses');
  const toggle = support.getByRole('button', {
    name: 'Só se travar no tópico',
  });
  const row = page.locator('#curso-http-entendendo-web-por-baixo-dos-panos');
  await expect(sectionToggle(page, '00')).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(await row.evaluate((el) => el.checkVisibility())).toBe(false);

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await row.getByRole('button', { name: 'Feito' }).click();
  await expect(row).toHaveAttribute('data-status', 'done');
  await expect(page.getByTestId('alura-progress')).toHaveText('0 de 43 feitos');

  await page.reload();
  await expect(row).toHaveAttribute('data-status', 'done');
  await expect(page.getByTestId('alura-progress')).toHaveText('0 de 43 feitos');
});

test('tópico mostra "Onde estudar" com cursos e materiais gratuitos', async ({
  page,
}) => {
  await page.goto('/?topic=03-fastapi');
  const study = page.locator('#topico-03-fastapi').getByTestId('study');
  await expect(study).toContainText('Onde estudar');
  await expect(study).toContainText('Alura · 8h · português');
  await expect(
    study.getByRole('link', { name: /^FastAPI do Zero/ }),
  ).toHaveAttribute('href', 'https://fastapidozero.dunossauro.com/estavel/');
});

test('"Ver cursos" no nó da parte abre a seção da parte em /alura', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('#no-parte-03').click();
  const alura = page
    .locator('section[aria-labelledby="no-parte-03"]')
    .getByTestId('part-alura');
  await expect(alura).toContainText('4 cursos da Alura · 35h');

  await alura.getByRole('link', { name: 'Ver cursos da parte 03' }).click();
  await expect(page).toHaveURL(/\/alura#parte-03$/);
  await expect(sectionToggle(page, '03')).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  // O id é único mesmo com a rota anterior guardada (escondida) no DOM.
  await expect(page.locator('#parte-03')).toHaveCount(1);
  await expect(page.locator('#parte-03')).toBeInViewport();
});

test('seção fechada não é desenhada; ao fechar, some só depois da animação', async ({
  page,
}) => {
  await page.goto('/alura');
  const toggle = sectionToggle(page, '02');
  const row = page.locator('#parte-02 li').first();
  const rendered = () => row.evaluate((el) => el.checkVisibility());

  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(await rendered()).toBe(false);
  // Nem a pílula do status é medida: seria uma leitura de layout por curso na hidratação.
  const measured = page.locator('#parte-02 [data-measured]');
  await expect(sectionToggle(page, '00')).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await expect(page.locator('#parte-00 [data-measured]')).not.toHaveCount(0);
  await expect(measured).toHaveCount(0);

  await toggle.click();
  await expect.poll(rendered).toBe(true);
  await expect(measured).not.toHaveCount(0);

  // Logo após o clique, a saída ainda está em andamento.
  const during = await toggle.evaluate(async (button: HTMLElement) => {
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 60));
    return document.querySelector('#parte-02 li')!.checkVisibility();
  });
  expect(during).toBe(true);
  await expect.poll(rendered).toBe(false);
});

test('mostra a trilha contínua e os gratuitos por parte, com os links', async ({
  page,
}) => {
  await page.goto('/alura');
  const track = page.locator('section[aria-labelledby="alura-trilha"]');
  await expect(track).toContainText('Trilha contínua de algoritmos');
  await expect(
    track.getByRole('link', { name: /Lista de problemas no NeetCode/ }),
  ).toHaveAttribute('href', 'https://neetcode.io/practice');
  await expect(
    track.getByRole('link', { name: 'Ver tópicos da parte 10' }),
  ).toHaveAttribute('href', /^\/\?topic=10-/);

  const free = page.locator('section[aria-labelledby="alura-gratuitos"]');
  await expect(free.getByRole('heading', { level: 2 })).toHaveText(
    'Grátis, fora da Alura',
  );
  await expect(free.getByRole('heading', { level: 3 }).first()).toHaveText(
    /^00 /,
  );
  await expect(free.getByRole('link')).toHaveCount(23);
  await expect(free.getByRole('link', { name: /^CS50 SQL/ })).toHaveAttribute(
    'href',
    'https://cs50.harvard.edu/sql',
  );
  // O EF SET fica só na tabela de certificações.
  await expect(free).not.toContainText('EF SET');
  await expect(
    page.getByTestId('certification').filter({ hasText: 'EF SET' }),
  ).toHaveCount(1);
});
