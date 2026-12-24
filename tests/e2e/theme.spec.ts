import { test, expect } from '@playwright/test';

test.describe('Theme Management', () => {
  test('cycles through all three color themes', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('');

    const themeToggle = page.locator('#theme-toggle-btn');
    await expect(themeToggle).toBeVisible();

    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');

    await themeToggle.click();
    await expect(html).toHaveAttribute('data-theme', 'blue-dark');
    await themeToggle.click();
    await expect(html).toHaveAttribute('data-theme', 'carbon-dark');
    await themeToggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });

  test('persists selected theme after reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('');
    const themeToggle = page.locator('#theme-toggle-btn');
    await themeToggle.click();
    await themeToggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'carbon-dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'carbon-dark');
  });

  test('uses system preference when there is no saved selection', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'blue-dark');
  });

  test('migrates the previous dark preference to blue-dark', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('');
    await page.evaluate(() => {
      localStorage.setItem(
        'portfolio-theme-preference',
        JSON.stringify({ mode: 'dark' })
      );
    });
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'blue-dark');
  });

  test('provides a localized theme control on Spanish route', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('./es');
    const themeToggle = page.locator('#theme-toggle-btn');
    await expect(themeToggle).toBeVisible();
    await expect(themeToggle).toHaveAttribute('aria-label', /Cambiar tema de color/);
    await themeToggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'blue-dark');
  });
});
