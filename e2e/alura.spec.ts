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
  await expect(page.getByText('106 itens · 1038h')).toBeVisible();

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
  await expect(nextButton(page)).toContainText('1. Sistema Operacional Linux');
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
    '1 de 10 cursos',
  );
  await expect(page.getByTestId('alura-progress')).toHaveText(
    '1 de 106 feitos',
  );
  await expect(nextButton(page)).toContainText('2. Engenharia de software');
  await expect(sectionToggle(page, '00')).toContainText('1 de 6 feitos · 56h');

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
  await expect(nextButton(page)).toContainText('2. Engenharia de software');
});

test('"Ver cursos" no nó da parte abre a seção da parte em /alura', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('#no-parte-03').click();
  const alura = page
    .locator('section[aria-labelledby="no-parte-03"]')
    .getByTestId('part-alura');
  await expect(alura).toContainText('7 cursos da Alura · 52h');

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
  // Nem a pílula do status é medida: são 106 leituras de layout na hidratação.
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

test('mostra a trilha contínua e o que a Alura não cobre, com os links', async ({
  page,
}) => {
  await page.goto('/alura');
  const track = page.locator('section[aria-labelledby="alura-trilha"]');
  await expect(track).toContainText('Trilha contínua de algoritmos');
  await expect(
    track.getByRole('link', { name: /Lista de problemas no NeetCode/ }),
  ).toHaveAttribute('href', 'https://neetcode.io/practice');
  await expect(
    track.getByRole('link', { name: 'Ver tópicos da parte 12' }),
  ).toHaveAttribute('href', /^\/\?topic=12-/);

  const gaps = page.locator('section[aria-labelledby="alura-nao-cobre"]');
  for (const name of [
    /^NeetCode/,
    /^System Design Primer/,
    /^Designing Data-Intensive Applications/,
    /^KafkaJS/,
    /^pgvector/,
    /^Testcontainers for Node\.js/,
    /^k6/,
  ]) {
    await expect(gaps.getByRole('link', { name })).toBeVisible();
  }
  await expect(gaps).toContainText('Cobre só em parte');
  await expect(gaps).toContainText(
    'só dentro do curso de Prometheus e Grafana',
  );
});
