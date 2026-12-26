import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from '@playwright/test';

const capturesDirectory = join(
  process.cwd(),
  'artifacts',
  'project-carousel-captures'
);

const createOutputDirectory = () => {
  mkdirSync(capturesDirectory, { recursive: true });

  let version = 1;
  while (true) {
    const outputDirectory = join(
      capturesDirectory,
      String(version).padStart(2, '0')
    );

    try {
      mkdirSync(outputDirectory);
      return outputDirectory;
    } catch (error) {
      if (!existsSync(outputDirectory)) throw error;
      version += 1;
    }
  }
};

const pageUrl =
  process.env.CAPTURE_BASE_URL ?? 'http://localhost:4321/portfolio/en/';

test('capture the first project across all themes and viewport sizes', async ({
  browser,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Captures are generated in Chromium.');
  const outputDirectory = createOutputDirectory();

  for (const theme of ['light', 'blue-dark', 'carbon-dark'] as const) {
    for (const size of [
      { name: 'desktop', width: 1440, height: 1100 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        colorScheme: theme === 'light' ? 'light' : 'dark',
      });
      await context.addInitScript((mode) => {
        localStorage.setItem(
          'portfolio-theme-preference',
          JSON.stringify({ mode })
        );
      }, theme);

      const page = await context.newPage();
      await page.goto(pageUrl);
      const projects = page.locator('#projects');
      await projects.scrollIntoViewIfNeeded();
      await page.locator('[data-project-view-button="showcase"]').click();
      const showcase = page.locator('[data-project-view="showcase"]');
      await showcase.locator('[data-project-showcase]').hover();
      const firstSlide = showcase.locator('[data-project-slide]').first();
      const projectImage = firstSlide.locator('img');
      await projectImage.waitFor({ state: 'visible' });
      await projectImage.evaluate((image: HTMLImageElement) => image.decode());
      await page.screenshot({
        path: join(outputDirectory, `${theme}-${size.name}-closed.png`),
      });

      await firstSlide.locator('[data-open-project-lightbox]').click();
      await page.locator('[data-project-lightbox][open]').waitFor();
      const dialogImage = page.locator('[data-project-lightbox-image]');
      await dialogImage.evaluate((image: HTMLImageElement) => image.decode());
      await page.screenshot({
        path: join(outputDirectory, `${theme}-${size.name}-open.png`),
      });
      await context.close();
    }
  }
});
