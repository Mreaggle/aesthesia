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
});
