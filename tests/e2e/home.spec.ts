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
    await expect(
      page.getByRole('button', { name: 'Switch to dark mode' })
    ).toBeVisible();
  });

  test('should navigate projects with carousel controls', async ({ page }) => {
    await page.goto('');

    const carousel = page.locator('[data-project-carousel]');
    const cards = carousel.locator('[data-project-card]');
    const next = carousel.locator('[data-project-next]');
    const previous = carousel.locator('[data-project-previous]');

    await expect(cards.nth(0)).toHaveAttribute('data-position', 'active');
    await expect(cards.nth(1)).toHaveAttribute('data-position', 'next');
    await next.click();
    await expect(cards.nth(1)).toHaveAttribute('data-position', 'active');
    await expect(cards.nth(0)).toHaveAttribute('data-position', 'previous');
    await previous.click();
    await expect(cards.nth(0)).toHaveAttribute('data-position', 'active');

    await carousel.getByRole('button', { name: 'Go to project 3' }).click();
    await expect(cards.nth(2)).toHaveAttribute('data-position', 'active');

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(cards.nth(2)).toBeVisible();
    await expect(cards.nth(0)).toBeHidden();
    await expect(cards.nth(1)).toBeHidden();
  });
});
