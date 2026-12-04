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

  it('labels only the selected phrase in a multilingual paragraph', async () => {
    const editor = document.querySelector<FormatSelect>('clippy-language-select')!.editor!;
    editor.commands.setContent('<p lang="nl">Een English phrase hier.</p>');
    editor.commands.setTextSelection({ from: 5, to: 19 });

    const combobox = page.getByRole('combobox', { name: 'Taal' });
    await userEvent.fill(combobox, 'English');
    await userEvent.click(page.getByRole('option', { name: 'English' }));

    const paragraph = document.querySelector('.editor p')!;
    expect(paragraph.getAttribute('lang')).toBe('nl');
    expect(paragraph.querySelector('span[lang="en"]')?.textContent).toBe('English phrase');
    expect(paragraph.firstChild?.textContent).toBe('Een ');
    expect(paragraph.lastChild?.textContent).toBe(' hier.');

    editor.commands.setContent(editor.getHTML());
    expect(document.querySelector('.editor p > span[lang="en"]')?.textContent).toBe('English phrase');
  });

  it('marks the selected language name with its own language', async () => {
    const combobox = page.getByRole('combobox', { name: 'Taal' });

    await userEvent.fill(combobox, 'čeština');
    await userEvent.click(page.getByRole('option', { name: 'čeština' }));

    await expect.element(combobox).toHaveValue('čeština');
    await expect.element(combobox).toHaveAttribute('lang', 'cs');
    expect(document.querySelector('.editor p')?.getAttribute('lang')).toBe('cs');
  });
});
