import './index';
import { createTestEditor } from '@test/createTestEditor';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { initializeLocale } from '@/localization';
import type { ToolbarImageUpload } from './index';

describe('<clippy-toolbar-image>', () => {
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(async () => {
    user = userEvent.setup();
    document.documentElement.lang = 'nl';
    await initializeLocale();
    document.body.innerHTML = '<div class="editor"></div><clippy-toolbar-image></clippy-toolbar-image>';
    const editor = await createTestEditor('<p></p>');
    editor.mount(document.querySelector('.editor')!);
    document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!.editor = editor;

    await user.click(page.getByRole('button', { name: 'Afbeelding', exact: true }));
    await vi.waitFor(() => {
      expect(page.getByRole('dialog')).toHaveAttribute('open');
    });
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('keeps the aspect ratio lock button name fixed and toggles its pressed state', async () => {
    const lockButton = page.getByRole('button', { name: 'Beeldverhouding vergrendelen' });
    expect(lockButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(lockButton);

    await vi.waitFor(() => {
      expect(page.getByRole('button', { name: 'Beeldverhouding vergrendelen' })).toHaveAttribute(
        'aria-pressed',
        'false',
      );
    });
  });
});
