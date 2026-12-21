import type { Page } from '@playwright/test';
import { expect, test } from './fixtures/axe.ts';

const trigger = (page: Page) => page.locator('clippy-accessibility-notifications');

const issueCount = (page: Page) => trigger(page).locator('[aria-live]');

const drawer = (page: Page) => page.getByRole('region', { name: 'Fouten, waarschuwingen of tips' });

const items = (page: Page) => page.locator('clippy-validations-view').locator('clippy-validation-item');

const openOverview = async (page: Page, name: RegExp | string) => {
  await page.getByRole('button', { name: /^Toon (\d+ )?toegankelijkheidsmelding/ }).click();
  await page.getByRole('button', { name, exact: true }).click();
};

test.describe('Page review on the preview page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/preview');
    await expect(page.locator('.preview-header__review clippy-accessibility-notifications')).toBeVisible();
  });

  test('has no detectable WCAG 2.2 AA violations', async ({ page }) => {
    await expect(page).not.toHaveAutoDetectableA11yIssues();
  });

  test('the trigger counts the known issues in the demo content', async ({ page }) => {
    // The preview runs every core validation. The demo content triggers:
    //   - heading-level-must-not-skip: h1 → h3 (skipped h2)
    //   - heading-should-not-contain-bold-or-italic: <h3><strong>Koopvaardij</strong></h3>
    //   - paragraph-should-not-resemble-list: "1 - Eerste item …"
    //   - heading-must-not-be-empty: empty <h2>
    //   - table-must-have-headings: a table without a header row
    //   - table-must-have-multiple-rows: a table with a single row
    //   - link-should-not-be-too-generic: "Lees meer"
    await expect(issueCount(page)).toHaveText('Totaal 7 toegankelijkheidsmeldingen gevonden.');
  });

  test('the gutter shows an indicator for each known issue without opening the drawer', async ({ page }) => {
    const indicators = page.locator('main clippy-validations-gutter .clippy-validations-gutter__indicator');
    await expect(issueCount(page)).toHaveText('Totaal 7 toegankelijkheidsmeldingen gevonden.');
    await expect(indicators).toHaveCount(7);

    await openOverview(page, /^Fouten, waarschuwingen en tips/);
    await page.keyboard.press('Escape');
    await expect(indicators).toHaveCount(7);
  });

  test('the validations drawer lists the issues', async ({ page }) => {
    await openOverview(page, /^Fouten, waarschuwingen en tips/);

    await expect(drawer(page)).toBeVisible();
    await expect(items(page)).toHaveCount(7);
    await expect(items(page).locator('.clippy-validation-item-actions').getByRole('button')).toHaveCount(7);
  });

  test('reopening the validations drawer includes content added to main after load', async ({ page }) => {
    await expect(issueCount(page)).toHaveText('Totaal 7 toegankelijkheidsmeldingen gevonden.');

    await page.locator('main').evaluate((main) => main.insertAdjacentHTML('beforeend', '<h2></h2>'));
    await openOverview(page, /^Fouten, waarschuwingen en tips/);

    await expect(items(page)).toHaveCount(8);
    await expect(issueCount(page)).toHaveText('Totaal 8 toegankelijkheidsmeldingen gevonden.');
  });
});

test('Page review falls back to the body when the page has no main', async ({ page }) => {
  await page.route('**/preview', async (route) => {
    const response = await route.fetch();
    const body = (await response.text())
      .replace('<main', '<div')
      .replace('</main>', '</div>')
      .replace('</header>', '</header><p></p>');
    await route.fulfill({ body, response });
  });

  await page.goto('/preview');

  await expect(issueCount(page)).toHaveText('Totaal 8 toegankelijkheidsmeldingen gevonden.');
});

test.describe('Back link on the preview page', () => {
  test('the Dutch preview links back to the Dutch demo', async ({ page }) => {
    await page.goto('/preview');
    await page.getByRole('link', { name: 'Terug naar editor' }).click();
    await expect(page).toHaveURL(/\/demo$/);
  });

  test('the English demo opens the English preview, which links back to the English demo', async ({ page }) => {
    await page.goto('/en/demo');
    await page.getByRole('link', { name: 'Preview' }).click();
    await expect(page).toHaveURL(/\/en\/preview$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('link', { name: 'Back to editor' }).click();
    await expect(page).toHaveURL(/\/en\/demo$/);
  });

  test('the English preview has no detectable WCAG 2.2 AA violations', async ({ page }) => {
    await page.goto('/en/preview');
    await expect(page.locator('.preview-header__review clippy-accessibility-notifications')).toBeVisible();
    await expect(page).not.toHaveAutoDetectableA11yIssues();
  });
});
