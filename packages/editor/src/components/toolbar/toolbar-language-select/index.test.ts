import './index';
import { createTestEditor } from '@test/createTestEditor';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { initializeLocale } from '@/localization';
import type { FormatSelect } from './index';

describe('<clippy-language-select>', () => {
  beforeEach(async () => {
    document.documentElement.lang = 'nl';
    await initializeLocale();
    document.body.innerHTML = '<div class="editor"></div><clippy-language-select></clippy-language-select>';
    const editor = await createTestEditor('<p>Dobrý den</p>');
    editor.mount(document.querySelector('.editor')!);
    document.querySelector<FormatSelect>('clippy-language-select')!.editor = editor;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('names the combobox "Taal" without showing the label', async () => {
    await expect.element(page.getByRole('combobox', { name: 'Taal' })).toBeInTheDocument();
    await expect.element(page.getByText('Taal', { exact: true })).toHaveClass('sr-only');
  });

  it('marks the selected language name with its own language', async () => {
    const combobox = page.getByRole('combobox', { name: 'Taal' });

    await userEvent.fill(combobox, 'čeština');
    await userEvent.click(page.getByRole('option', { name: 'čeština' }));

    await expect.element(combobox).toHaveValue('čeština');
    await expect.element(combobox).toHaveAttribute('lang', 'cs');
  });
});
