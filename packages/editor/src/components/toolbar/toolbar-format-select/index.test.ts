import './index';
import { createTestEditor } from '@test/createTestEditor';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { page } from 'vitest/browser';
import { initializeLocale } from '@/localization';
import type { FormatSelect } from './index';

describe('<clippy-format-select>', () => {
  beforeEach(async () => {
    document.documentElement.lang = 'nl';
    await initializeLocale();
    document.body.innerHTML = '<div class="editor"></div><clippy-format-select></clippy-format-select>';
    const editor = await createTestEditor('<p>Hallo</p>');
    editor.mount(document.querySelector('.editor')!);
    document.querySelector<FormatSelect>('clippy-format-select')!.editor = editor;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('names the combobox "Tekststijl" without showing the label', async () => {
    await expect.element(page.getByRole('combobox', { name: 'Tekststijl' })).toBeInTheDocument();
    await expect.element(page.getByText('Tekststijl', { exact: true })).toHaveClass('sr-only');
  });
});
