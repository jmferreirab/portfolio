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

test('capture the first project in desktop and mobile themes', async ({
  browser,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Captures are generated in Chromium.');
  const outputDirectory = createOutputDirectory();

  for (const theme of ['dark', 'light'] as const) {
    for (const size of [
      { name: 'desktop', width: 1440, height: 1100 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        colorScheme: theme,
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
      const projectImage = page
        .locator('[data-project-slide]')
        .first()
        .locator('img');
      await projectImage.waitFor({ state: 'visible' });
      await projectImage.evaluate((image: HTMLImageElement) => image.decode());
      await page.screenshot({
        path: join(outputDirectory, `${theme}-${size.name}-closed.png`),
      });

      await page
        .locator('[data-project-slide]')
        .first()
        .locator('[data-open-project]')
        .click();
      await page.locator('[data-project-dialog][open]').waitFor();
      const dialogImage = page.locator('[data-dialog-image]');
      await dialogImage.evaluate((image: HTMLImageElement) => image.decode());
      await page.screenshot({
        path: join(outputDirectory, `${theme}-${size.name}-open.png`),
      });
      await context.close();
    }
  }
});
