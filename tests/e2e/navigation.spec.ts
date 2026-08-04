import { expect, test } from '@playwright/test';
test('opens the canon and a deity by keyboard-accessible links', async ({ page }) => {
  await page.goto('/aesthesia/');
  await expect(page.getByRole('heading', { name: 'Aesthesia', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Read The Aesthesiad' }).click();
  await expect(page.getByRole('heading', { name: 'The Aesthesiad', level: 1 })).toBeVisible();
  await page.goto('/aesthesia/pantheon/');
  await page.getByRole('link', { name: 'Enter the shrine →' }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
test('mobile navigation and Portuguese localization render', async ({ page }) => {
  await page.goto('/aesthesia/pt-BR/');
  await expect(page.getByRole('heading', { name: 'Estésia', level: 1 })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.getByRole('link', { name: 'Panteão', exact: true }).click();
  await expect(page).toHaveURL(/\/aesthesia\/pt-BR\/pantheon\/$/);
  await expect(page.getByRole('heading', { name: 'O Panteão Estésico', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Entrar no santuário →' }).first().click();
  await expect(page.getByRole('heading', { name: 'Presença e temperamento' })).toBeVisible();
});

test('language selector preserves the equivalent section', async ({ page }) => {
  await page.goto('/aesthesia/pantheon/aesthesia/');
  await page.getByRole('link', { name: 'Português brasileiro' }).click();
  await expect(page).toHaveURL(/\/aesthesia\/pt-BR\/pantheon\/aesthesia\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByText('Pronúncia:', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/aesthesia\/pantheon\/aesthesia\/$/);
});
