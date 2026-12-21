import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

const summary = (page: import('@playwright/test').Page) =>
  page.getByTestId('progress-summary');

test('marca um tópico, recarrega e continua marcado; zerar remove', async ({
  page,
}) => {
  await page.goto('/');
  const card = page.locator('article').first();
  const title = (await card.locator('h3 button').textContent())!.trim();
  const checkbox = card.getByRole('checkbox', {
    name: `Marcar ${title} como feito`,
  });

  await expect(checkbox).toHaveAttribute('aria-checked', 'false');
  await expect(summary(page)).toHaveText(
    /^0 de \d+ tópicos · 0 de 14 projetos$/,
  );

  await checkbox.click();
  await expect(checkbox).toHaveAttribute('aria-checked', 'true');
  // Clicar no checkbox não abre o cartão.
  await expect(card.locator('h3 button')).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(summary(page)).toHaveText(/^1 de \d+ tópicos/);

  await page.reload();
  await expect(checkbox).toHaveAttribute('aria-checked', 'true');
  await expect(summary(page)).toHaveText(/^1 de \d+ tópicos/);

  await page.getByRole('button', { name: 'Zerar progresso' }).click();
  const dialog = page.getByRole('dialog', { name: 'Zerar todo o progresso?' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Zerar', exact: true }).click();

  await expect(dialog).toBeHidden();
  await expect(page.getByRole('status')).toHaveText('Progresso zerado.');
  await expect(checkbox).toHaveAttribute('aria-checked', 'false');
  await expect(summary(page)).toHaveText(/^0 de \d+ tópicos/);
  // O aviso some sozinho depois de 3 s.
  await expect(page.getByRole('status')).toHaveText('', { timeout: 5000 });

  await page.reload();
  await expect(checkbox).toHaveAttribute('aria-checked', 'false');
});

test('cancelar o diálogo não zera', async ({ page }) => {
  await page.goto('/');
  const checkbox = page.locator('article').first().getByRole('checkbox');
  await checkbox.click();

  await page.getByRole('button', { name: 'Zerar progresso' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(checkbox).toHaveAttribute('aria-checked', 'true');
});

test('parte concluída mostra check e barra cheia', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('section').first();
  const node = section.getByTestId('part-node');

  for (const box of await section.getByRole('checkbox').all()) {
    await box.click();
  }

  await expect(node).toHaveAttribute('data-complete');
  await expect(node).toHaveAttribute('data-celebrate');
  await expect(node).toContainText('parte concluída');
});

test('filtro de nível esmaece sem mexer no layout e fica salvo', async ({
  page,
}) => {
  await page.goto('/');
  const group = page.getByRole('group', { name: 'Filtrar tópicos por nível' });
  const first = page.locator('article').first();
  const before = await first.boundingBox();
  const senior = await page
    .locator('article:has([data-level="senior"])')
    .count();

  await group.getByRole('button', { name: 'Sênior' }).click();
  await expect(group.getByRole('button', { name: 'Sênior' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('article[data-dimmed]').first()).toBeVisible();
  await expect(page.locator('article:not([data-dimmed])')).toHaveCount(senior);
  expect(await first.boundingBox()).toEqual(before);

  await page.reload();
  await expect(group.getByRole('button', { name: 'Sênior' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('article:not([data-dimmed])')).toHaveCount(senior);
});
