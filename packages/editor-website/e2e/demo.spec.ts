import type { Locator, Page } from '@playwright/test';
import { expect, test } from './fixtures/axe.ts';

const typeInNewParagraph = async (page: Page, editor: Locator, text: string) => {
  // A click lands on a coordinate, which wrapping and layout shifts move, so the caret is put at the end directly.
  await editor
    .getByRole('paragraph')
    .filter({ hasText: /^Weer terug naar document taal/ })
    .evaluate((paragraph) => {
      paragraph.closest<HTMLElement>('[contenteditable="true"]')?.focus();
      const range = document.createRange();
      range.selectNodeContents(paragraph);
      range.collapse(false);
      const selection = getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    });
  await page.keyboard.press('Enter');
  await page.keyboard.type(text);
  await expect(editor.getByRole('paragraph').filter({ hasText: new RegExp(`^${text}$`) })).toBeVisible();
};

const validationsDrawer = (page: Page) => page.locator('clippy-sidebar[open]').getByRole('dialog');

const focusButton = (page: Page) =>
  page.locator('clippy-validation-item .clippy-validation-item-actions > clippy-button:last-child').first();

const openValidationsDrawer = async (page: Page) => {
  const clippyEditor = page.locator('#clippy-editor-localhost');
  await clippyEditor.getByRole('button', { name: /^Toon (\d+ )?toegankelijkheidsmelding/ }).click();
  await clippyEditor.getByRole('button', { name: 'Fouten, waarschuwingen en tips' }).click();
  await expect(validationsDrawer(page)).toBeVisible();
};

test.beforeEach(async ({ page }) => {
  await page.goto('/demo');
  const clippyEditor = page.locator('#clippy-editor-localhost');
  await expect(clippyEditor.getByRole('button', { name: 'Vetgedrukt', exact: true })).toBeVisible();
});

test.describe('Page basics', () => {
  test('has no detectable WCAG 2.2 AA violations', async ({ page }) => {
    await expect(page).not.toHaveAutoDetectableA11yIssues();
  });

  test('page has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Demo - Clippy Editor - NL Design System');
  });

  test('page has document language', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
  });
});

test.describe('Toolbar visibility', () => {
  const buttons = [
    'Vetgedrukt',
    'Cursief',
    'Onderstrepen',
    'Code',
    'Markeren',
    'Superscript',
    'Subscript',
    'Ongedaan maken',
    'Opnieuw',
    'Genummerde lijst',
    'Ongeordende lijst',
    'Definitielijst',
    'Tabel invoegen',
    'Horizontale lijn',
    'Sneltoetsen',
  ];

  buttons.forEach((button) => {
    test(`toolbar button "${button}" is visible`, async ({ page }) => {
      const clippyEditor = page.locator('#clippy-editor-localhost');
      await expect(clippyEditor.getByRole('button', { name: button, exact: true })).toBeVisible();
    });
  });

  test('accessibility notifications button has the number of messages in its name', async ({ page }) => {
    const notifications = page.locator('#clippy-editor-localhost clippy-accessibility-notifications');
    await expect(notifications.getByRole('button', { name: /\d+/ })).toBeVisible();
  });

  test('all toolbar comboboxes are visible', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    await expect(clippyEditor.getByRole('combobox').first()).toBeVisible();
    await expect(clippyEditor.getByRole('combobox').nth(1)).toBeVisible();
  });
});

test.describe('Text formatting', () => {
  test('toggle bold on selected text', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await editor
      .getByRole('paragraph')
      .filter({ hasText: /^Onder die steden/ })
      .first()
      .click();
    await page.keyboard.type('testbold');

    const textNode = editor.getByText('testbold');
    await textNode.click({ clickCount: 3 });

    await clippyEditor.getByRole('button', { name: 'Vetgedrukt', exact: true }).click();

    await expect(clippyEditor.getByRole('button', { name: 'Vetgedrukt', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  test('toggle italic on selected text', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await editor
      .getByRole('paragraph')
      .filter({ hasText: /^Onder die steden/ })
      .first()
      .click();
    await page.keyboard.type('testitalic');

    const textNode = editor.getByText('testitalic');
    await textNode.click({ clickCount: 3 });

    const italicButton = clippyEditor.getByRole('button', { name: 'Cursief' });
    await italicButton.click();

    await expect(italicButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('change text format to heading via combobox', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await editor
      .getByRole('paragraph')
      .filter({ hasText: /^Onder die steden/ })
      .first()
      .click();
    await page.keyboard.type('test heading');

    const formatCombobox = clippyEditor.getByRole('combobox').first();
    await formatCombobox.clear();
    await formatCombobox.pressSequentially('Kopniveau 3');
    await formatCombobox.press('ArrowDown');
    await formatCombobox.press('Enter');

    await expect(editor.getByRole('heading', { name: 'test heading', level: 3 })).toBeVisible();
  });
});

test.describe('Lists', () => {
  test('insert ordered list', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await typeInNewParagraph(page, editor, 'ordered item');

    await clippyEditor.getByRole('button', { name: 'Genummerde lijst' }).click();

    await expect(editor.getByRole('listitem').filter({ hasText: 'ordered item' })).toBeVisible();
  });

  test('insert unordered list', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await typeInNewParagraph(page, editor, 'unordered item');

    await clippyEditor.getByRole('button', { name: 'Ongeordende lijst' }).click();

    await expect(editor.getByRole('listitem').filter({ hasText: 'unordered item' })).toBeVisible();
  });
});

test.describe('Undo / Redo', () => {
  test('undo and redo text input', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await editor
      .getByRole('paragraph')
      .filter({ hasText: /^Onder die steden/ })
      .first()
      .click();
    await page.keyboard.type('undoredo');

    await expect(editor.getByText('undoredo')).toBeVisible();

    await clippyEditor.getByRole('button', { name: 'Ongedaan maken' }).click();
    await expect(editor.getByText('undoredo')).not.toBeVisible();

    await clippyEditor.getByRole('button', { name: 'Opnieuw' }).click();
    await expect(editor.getByText('undoredo')).toBeVisible();
  });

  test('undo button only enabled after action', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');
    const undoButton = clippyEditor.getByRole('button', { name: 'Ongedaan maken' });

    await expect(undoButton).toBeDisabled();

    await editor
      .getByRole('paragraph')
      .filter({ hasText: /^Onder die steden/ })
      .first()
      .click();
    await page.keyboard.type('test');

    await expect(undoButton).toBeEnabled();
  });

  test('redo button only enabled after undoing an action', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');
    const redoButton = clippyEditor.getByRole('button', { name: 'Opnieuw' });

    await expect(redoButton).toBeDisabled();

    await editor
      .getByRole('paragraph')
      .filter({ hasText: /^Onder die steden/ })
      .first()
      .click();
    await page.keyboard.type('test');
    await expect(redoButton).toBeDisabled();

    await clippyEditor.getByRole('button', { name: 'Ongedaan maken' }).click();

    await expect(redoButton).toBeEnabled();
  });
});

test.describe('Table', () => {
  test('insert a table', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    const initialTableCount = await editor.getByRole('table').count();

    await clippyEditor.getByRole('button', { name: 'Tabel invoegen' }).click();
    await expect(editor.getByRole('table')).toHaveCount(initialTableCount + 1);
  });
});

test.describe('Keyboard shortcuts dialog', () => {
  test('open and close shortcuts dialog', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    await clippyEditor.getByRole('button', { name: 'Sneltoetsen' }).click();

    const dialog = clippyEditor.getByTestId('clippy-shortcuts-dialog').first();
    await expect(dialog).toBeVisible();

    await clippyEditor.getByRole('button', { name: 'Sneltoetsen dialoog sluiten' }).click();
    await expect(dialog).not.toBeVisible();
  });
});

test.describe('Link dialog', () => {
  test('Link button is visible', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    await expect(clippyEditor.getByRole('button', { name: 'Link', exact: true })).toBeVisible();
  });

  test('opens and closes the link dialog', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    await clippyEditor.getByRole('button', { name: 'Link', exact: true }).click();

    const dialog = clippyEditor.getByRole('dialog', { name: 'Link invoegen/bewerken' });
    await expect(dialog).toBeVisible();

    await clippyEditor.getByRole('button', { name: 'Sluiten' }).nth(1).click();
    await expect(dialog).not.toBeVisible();
  });

  test('adds a link to selected text', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await typeInNewParagraph(page, editor, 'anchortext');
    await editor.getByText('anchortext').click({ clickCount: 3 });

    await clippyEditor.getByRole('button', { name: 'Link', exact: true }).click();
    await clippyEditor.getByRole('textbox', { name: 'URL (verplicht)', exact: true }).fill('https://test.com');
    await clippyEditor.getByRole('button', { name: 'Link toevoegen' }).click();

    await expect(editor.getByRole('link', { name: 'anchortext' })).toBeVisible();
  });

  test('shows link properties when editing an existing link', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await typeInNewParagraph(page, editor, 'editanchor');
    await editor.getByText('editanchor').click({ clickCount: 3 });
    await clippyEditor.getByRole('button', { name: 'Link', exact: true }).click();
    await clippyEditor.getByRole('textbox', { name: 'URL (verplicht)', exact: true }).fill('https://example.com');
    await clippyEditor.getByRole('button', { name: 'Link toevoegen' }).click();

    await editor.getByRole('link', { name: 'editanchor' }).click();

    await clippyEditor.getByRole('button', { name: 'Link', exact: true }).click();
    const dialog = clippyEditor.getByRole('dialog', { name: 'Link invoegen/bewerken' });
    await expect(dialog).toBeVisible();

    await expect(clippyEditor.getByRole('textbox', { name: 'URL (verplicht)', exact: true })).toHaveValue(
      'https://example.com',
    );
    await expect(clippyEditor.getByLabel('Voorbeeld linktekst')).toHaveText('editanchor');
    await expect(clippyEditor.getByRole('button', { name: 'Bijwerken' })).toBeVisible();
    await expect(clippyEditor.getByRole('button', { name: 'Link verwijderen' })).toBeVisible();
  });

  test('removes a link while preserving its text', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    const editor = clippyEditor.getByRole('textbox');

    await typeInNewParagraph(page, editor, 'removelink');
    await editor.getByText('removelink').click({ clickCount: 3 });
    await clippyEditor.getByRole('button', { name: 'Link', exact: true }).click();
    await expect(clippyEditor.getByRole('dialog', { name: 'Link invoegen/bewerken' })).toBeVisible();
    await clippyEditor.getByRole('textbox', { name: 'URL (verplicht)', exact: true }).fill('https://example.com');
    await clippyEditor.getByRole('button', { name: 'Link toevoegen' }).click();
    await expect(editor.getByRole('link', { name: 'removelink' })).toBeVisible();

    await editor.getByRole('link', { name: 'removelink' }).click();
    await clippyEditor.getByRole('button', { name: 'Link', exact: true }).click();
    await clippyEditor.getByRole('button', { name: 'Link verwijderen' }).click();

    await expect(clippyEditor.getByRole('dialog', { name: 'Link invoegen/bewerken' })).not.toBeVisible();
    await expect(editor.getByRole('link', { name: 'removelink' })).not.toBeVisible();
    await expect(editor.getByText('removelink')).toBeVisible();
  });
});

test.describe('Accessibility notifications', () => {
  test('shows notification count badge', async ({ page }) => {
    const clippyEditor = page.locator('#clippy-editor-localhost');
    await expect(clippyEditor.getByRole('button', { name: 'Vetgedrukt', exact: true })).toBeVisible();
  });

  test('open the validations drawer and list notifications', async ({ page }) => {
    await openValidationsDrawer(page);

    await expect(page.locator('clippy-sidebar[open] clippy-validation-item').first()).toBeVisible();
  });

  test('opening a drawer narrows the page, so the drawer covers no content', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'chromium-400-zoom', 'The drawer takes the full width there');
    const clippyEditor = page.locator('#clippy-editor-localhost');
    await openValidationsDrawer(page);

    const drawerBox = (await page.locator('body > clippy-sidebar[open]').boundingBox())!;
    const editorBox = (await clippyEditor.boundingBox())!;
    expect(editorBox.x + editorBox.width).toBeLessThanOrEqual(drawerBox.x);
    expect(await page.evaluate(() => document.documentElement.style.marginInlineEnd)).toBe(`${drawerBox.width}px`);
  });

  test('a drawer as wide as the screen lies over the page instead of narrowing it', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-400-zoom', 'Only the narrow viewport has no room beside the drawer');
    const scrollWidth = () => page.evaluate(() => document.documentElement.scrollWidth);
    const scrollWidthBefore = await scrollWidth();
    await openValidationsDrawer(page);

    const drawerBox = (await page.locator('body > clippy-sidebar[open]').boundingBox())!;
    expect(drawerBox.x).toBe(0);
    expect(await page.evaluate(() => document.documentElement.style.marginInlineEnd)).toBe('');
    expect(await scrollWidth()).toBe(scrollWidthBefore);
  });

  test('navigate to node via Focus button, keeping a docked drawer open', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'chromium-400-zoom', 'The drawer covers the page there');
    await openValidationsDrawer(page);

    await focusButton(page).click();
    await expect(validationsDrawer(page)).toBeVisible();
  });

  test('navigate to node via Focus button, closing a drawer that covers the page', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-400-zoom', 'Only the narrow viewport has no room beside the drawer');
    await openValidationsDrawer(page);

    await focusButton(page).click();
    await expect(validationsDrawer(page)).toBeHidden();
    await expect(page.locator('#clippy-editor-localhost').getByRole('textbox')).toBeFocused();
  });

  test('closing the drawer returns focus to the gutter button that opened it', async ({ page }) => {
    const toggle = page.locator('#clippy-editor-localhost clippy-validations-gutter').getByRole('button').nth(1);
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(validationsDrawer(page)).toBeVisible();

    await validationsDrawer(page).getByRole('button', { name: 'Sluiten' }).click();

    await expect(validationsDrawer(page)).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('Escape on a message returns focus to the gutter button that opened the drawer', async ({ page }) => {
    const toggle = page.locator('#clippy-editor-localhost clippy-validations-gutter').getByRole('button').nth(1);
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(validationsDrawer(page)).toBeVisible();

    await focusButton(page).getByRole('button').focus();
    await page.keyboard.press('Escape');

    await expect(validationsDrawer(page)).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('a correction keeps the drawer open and focuses its result, and closing that focuses the next message', async ({
    page,
  }) => {
    await openValidationsDrawer(page);
    const firstItem = page.locator('clippy-sidebar[open] clippy-validation-item').first();
    const corrected = (await firstItem.getByRole('heading').textContent())!;

    await firstItem.locator('clippy-button[purpose="primary"]').first().click();

    await expect(firstItem.getByRole('heading')).not.toHaveText(corrected);
    const result = page.locator('clippy-sidebar[open] clippy-correction-result');
    await expect(result.getByRole('group')).toBeFocused();

    await result.getByRole('button').click();
    await expect(result).toBeHidden();
    await expect(firstItem.getByRole('group')).toBeFocused();
  });
});
