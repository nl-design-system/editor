import './index';
import { createRef } from 'lit/directives/ref.js';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { page } from 'vitest/browser';
import type { ShortcutsDialog } from './index';

describe('<clippy-shortcuts>', () => {
  beforeEach(async () => {
    document.documentElement.lang = 'nl';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  // WCAG 1.4.10: 1280px zoomed to 400% leaves a 320 by 256 CSS pixel viewport.
  it('fits the dialog and its contents in a 320px wide viewport', async () => {
    await page.viewport(320, 256);
    const dialogRef = createRef<HTMLDialogElement>();
    const element = document.createElement('clippy-shortcuts') as ShortcutsDialog;
    element.dialogRef = dialogRef;
    document.body.append(element);
    await element.updateComplete;
    dialogRef.value!.showModal();

    const dialog = dialogRef.value!;
    const { left, right } = dialog.getBoundingClientRect();
    expect(left).toBeGreaterThanOrEqual(0);
    expect(right).toBeLessThanOrEqual(document.documentElement.clientWidth);
    expect(dialog.scrollWidth).toBeLessThanOrEqual(dialog.clientWidth);
  });
});
