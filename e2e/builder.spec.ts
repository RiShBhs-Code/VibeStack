import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('defaults, feature suggestions, result generation, stale notice and reset', async ({ page }) => {
  await expect(page.getByRole('radio', { name: 'Landing page' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'New to coding' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Free only' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'A few hours' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Saved data' })).not.toBeChecked();

  await page.getByRole('radio', { name: 'Online store' }).check();
  await expect(page.getByRole('checkbox', { name: 'Saved data' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Payments' })).toBeChecked();

  await page.getByRole('button', { name: 'Get my stack' }).first().click();
  await expect(page.getByRole('status')).toHaveText('Your pathway is ready.');
  await expect(page.locator('#stale-notice')).toBeHidden();

  await page.getByRole('checkbox', { name: 'AI features' }).check();
  await expect(page.locator('#stale-notice')).toBeVisible();
  await expect(page.getByRole('status')).toHaveText(/Answers changed/);

  await page.getByRole('button', { name: 'Reset answers' }).click();
  await expect(page.getByRole('radio', { name: 'Landing page' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Payments' })).not.toBeChecked();
  await expect(page.locator('#stale-notice')).toBeVisible();

  await page.getByRole('button', { name: 'Get my stack' }).first().click();
  await expect(page.locator('#stale-notice')).toBeHidden();
});

test('navigation changes the view and theme', async ({ page }) => {
  await expect(page).toHaveTitle('Stack builder | VibeStack');
  const navigation = page.getByRole('navigation');
  await expect(navigation.getByRole('link', { name: 'Stack builder' })).toHaveAttribute('aria-current', 'page');

  await navigation.getByRole('link', { name: 'Tool guide' }).click();
  await expect(page).toHaveTitle('Tool guide | VibeStack');
  await expect(page.getByRole('heading', { name: 'Tool guide', level: 1 })).toBeVisible();

  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await navigation.getByRole('link', { name: 'How it works' }).click();
  await expect(page.getByRole('heading', { name: 'How it works', level: 1 })).toBeVisible();
  await navigation.getByRole('link', { name: 'Stack builder' }).click();
  await expect(page.getByRole('button', { name: 'Light mode' })).toBeVisible();
});

test('clipboard success copies the folder text', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          document.documentElement.dataset.copiedText = text;
        },
      },
    });
  });
  await page.reload();
  await page.getByRole('button', { name: 'Get my stack' }).first().click();
  await page.locator('#result-panel .result-sections > details').nth(4).locator('summary').click();
  await page.getByRole('button', { name: 'Copy folder' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-copied-text', /AGENTS\.md/);
  await expect(page.getByRole('status')).toHaveText('Copied to clipboard.');
});

test('clipboard failure selects the text and gives manual-copy guidance', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw new Error('Clipboard unavailable'); } },
    });
  });
  await page.reload();
  await page.getByRole('button', { name: 'Get my stack' }).first().click();
  await page.locator('#result-panel .result-sections > details').nth(4).locator('summary').click();
  await page.getByRole('button', { name: 'Copy folder' }).click();
  await expect(page.getByRole('button', { name: 'Text selected — copy manually' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText(/Press Ctrl\+C or Command\+C/);
  await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toContain('AGENTS.md');
});

test('print expands every result section and restores its previous state', async ({ page }) => {
  await page.getByRole('button', { name: 'Get my stack' }).first().click();
  const sections = page.locator('#result-panel .result-sections > details');
  await expect(sections).toHaveCount(6);
  await expect(sections.nth(0)).toHaveAttribute('open', '');
  await expect(sections.nth(1)).not.toHaveAttribute('open', '');

  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  for (const section of await sections.all()) await expect(section).toHaveAttribute('open', '');

  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await expect(sections.nth(0)).toHaveAttribute('open', '');
  await expect(sections.nth(1)).not.toHaveAttribute('open', '');
});

test('mobile navigation is keyboard-dismissible and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const menu = page.getByRole('button', { name: 'Open navigation' });
  const sidebar = page.locator('#sidebar');
  await expect(sidebar).toHaveJSProperty('inert', true);

  await menu.click();
  await expect(page.getByRole('button', { name: 'Close navigation' }).last()).toHaveAttribute('aria-expanded', 'true');
  await expect(sidebar).toHaveJSProperty('inert', false);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
  await expect(sidebar).toHaveJSProperty('inert', true);

  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('complementary', { name: 'Main navigation' }).getByRole('link', { name: 'Tool guide' }).click();
  await expect(page).toHaveTitle('Tool guide | VibeStack');
  await expect(sidebar).toHaveJSProperty('inert', true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('builder and generated pathway pass axe in both themes at desktop and mobile widths', async ({ page }) => {
  const check = async () => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations.map(({ id, nodes }) => ({
      id,
      findings: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    }))).toEqual([]);
  };

  await check();
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(page.getByRole('button', { name: 'Get my stack' }).first()).toHaveCSS('background-color', 'rgb(140, 168, 255)');
  await check();
  await page.setViewportSize({ width: 375, height: 812 });
  await check();
  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(page.getByRole('button', { name: 'Get my stack' }).first()).toHaveCSS('background-color', 'rgb(29, 78, 216)');
  await check();

  await page.getByRole('button', { name: 'Get my stack' }).first().click();
  await check();
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(page.getByRole('button', { name: 'Get my stack' }).first()).toHaveCSS('background-color', 'rgb(140, 168, 255)');
  await check();
});
