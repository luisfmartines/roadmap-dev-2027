import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

test('abre e fecha tópicos sincronizando ?topic= e o Esc', async ({ page }) => {
  await page.goto('/');

  const first = page.locator('article').first();
  const trigger = first.locator('h3 button');
  const id = (await first.getAttribute('id'))!.replace(/^topico-/, '');

  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page).toHaveURL(new RegExp(`\\?topic=${id}$`));
  // A navegação do router.replace não pode remontar a página e fechar o tópico.
  await page.waitForTimeout(500);
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(first.getByRole('link').first()).toBeVisible();

  // Curva do tópico aberto em destaque.
  const section = page.locator('section').first();
  await expect(section.locator('path[data-active]')).toHaveCount(1);

  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/\/$/);
});

test('abre o tópico de ?topic= e rola até ele', async ({ page }) => {
  const id = '05-docker-compose';
  await page.goto(`/?topic=${id}`);
  const card = page.locator(`#topico-${id}`);
  await expect(card.getByRole('button').first()).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await expect(card).toBeInViewport();
});

test('nó da parte e projeto expandem', async ({ page }) => {
  await page.goto('/');
  const node = page.getByTestId('part-node').first();
  await node.click();
  await expect(node).toHaveAttribute('aria-expanded', 'true');

  const project = page.getByTestId('project-block').first();
  await project.focus();
  await page.keyboard.press('Enter');
  await expect(project).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(project).toHaveAttribute('aria-expanded', 'false');
});
