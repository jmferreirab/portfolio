import { test, expect } from '@playwright/test';
import { site } from '../../src/data/site';

test.describe('Home Page', () => {
  test('should load the home page and show critical sections', async ({
    page,
  }) => {
    await page.goto('');

    // Check if the page title or a main heading is present
    await expect(page).toHaveTitle(`${site.name} - ${site.title}`);

    // Check for core sections
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#projects')).toBeVisible();
    await expect(page.locator('#skills')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
    const themeToggle = page.locator('#theme-toggle-btn');
    await expect(themeToggle).toBeVisible();
    await expect(themeToggle).toHaveAttribute(
      'aria-label',
      /^Switch color theme to /
    );
  });
});
