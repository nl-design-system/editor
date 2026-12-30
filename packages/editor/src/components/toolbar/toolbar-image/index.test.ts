import './index';
import { createTestEditor } from '@test/createTestEditor';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import type { ImageUpload } from '@/types/image';
import { CustomEvents } from '@/events';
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

  it('removes the alt text of an existing image when the field is cleared', async () => {
    const toolbar = document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!;
    toolbar.editor!.commands.setContent('<img src="https://example.com/a.png" alt="Een kat">');
    toolbar.editor!.commands.setNodeSelection(0);
    await user.keyboard('{Escape}');
    await user.click(page.getByRole('button', { name: 'Afbeelding', exact: true }));

    const altInput = page.getByLabelText('Alt-tekst:');
    await vi.waitFor(() => {
      expect(altInput).toHaveValue('Een kat');
    });
    await user.clear(altInput);
    await user.click(page.getByRole('button', { name: 'Bijwerken' }));

    expect(toolbar.editor!.getHTML()).not.toContain('alt=');
  });

  it('leaves the alt text of a pasted or dropped image empty', async () => {
    const toolbar = document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!;
    const files: ImageUpload[] = [{ type: 'image/png', url: 'https://example.com/kat.png' }];

    globalThis.dispatchEvent(new CustomEvent(CustomEvents.OPEN_IMAGE_DIALOG, { detail: { files, position: 0 } }));

    await vi.waitFor(() => expect(page.getByLabelText('Bron (verplicht)')).toHaveValue('https://example.com/kat.png'));
    expect(page.getByLabelText('Alt-tekst:')).toHaveValue('');

    await user.click(page.getByRole('button', { name: 'Afbeelding invoegen' }));
    const html = toolbar.editor!.getHTML();
    expect(html).toContain('src="https://example.com/kat.png"');
    expect(html).not.toContain('alt=');
  });

  it('inserts every image without alt text when several are added at once', () => {
    const toolbar = document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!;
    const files: ImageUpload[] = [
      { type: 'image/png', url: 'https://example.com/kat.png' },
      { type: 'image/png', url: 'https://example.com/hond.png' },
    ];

    globalThis.dispatchEvent(new CustomEvent(CustomEvents.OPEN_IMAGE_DIALOG, { detail: { files, position: 0 } }));

    const html = toolbar.editor!.getHTML();
    expect(html).toContain('src="https://example.com/kat.png"');
    expect(html).toContain('src="https://example.com/hond.png"');
    expect(html).not.toContain('alt=');
  });

  const decorativeSwitch = () => page.getByRole('switch', { name: 'Decoratieve afbeelding' });
  const toggleDecorative = () => user.click(page.getByText('Decoratieve afbeelding'));

  it('inserts an image marked as decorative with role="none" and an empty alt text', async () => {
    const toolbar = document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!;
    const files: ImageUpload[] = [{ type: 'image/png', url: 'https://example.com/lijn.png' }];
    globalThis.dispatchEvent(new CustomEvent(CustomEvents.OPEN_IMAGE_DIALOG, { detail: { files, position: 0 } }));
    await vi.waitFor(() => expect(page.getByLabelText('Bron (verplicht)')).toHaveValue('https://example.com/lijn.png'));
    await expect.element(decorativeSwitch()).not.toBeChecked();
    await user.fill(page.getByLabelText('Alt-tekst:'), 'Een lijn');

    await toggleDecorative();

    await expect.element(page.getByLabelText('Alt-tekst:')).not.toBeInTheDocument();
    await user.click(page.getByRole('button', { name: 'Afbeelding invoegen' }));
    const html = toolbar.editor!.getHTML();
    expect(html).toContain('role="none"');
    expect(html).toContain('alt=""');
  });

  it('shows an existing decorative image as such, and removes the role when it is switched off', async () => {
    const toolbar = document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!;
    toolbar.editor!.commands.setContent('<img src="https://example.com/a.png" alt="" role="none">');
    toolbar.editor!.commands.setNodeSelection(0);
    await user.keyboard('{Escape}');
    await user.click(page.getByRole('button', { name: 'Afbeelding', exact: true }));
    await expect.element(decorativeSwitch()).toBeChecked();

    await toggleDecorative();
    await user.fill(page.getByLabelText('Alt-tekst:'), 'Een kat');
    await user.click(page.getByRole('button', { name: 'Bijwerken' }));

    const html = toolbar.editor!.getHTML();
    expect(html).toContain('alt="Een kat"');
    expect(html).not.toContain('role=');
  });

  it('resizes an existing image when its dimensions are changed, and restores it on undo', async () => {
    const toolbar = document.querySelector<ToolbarImageUpload>('clippy-toolbar-image')!;
    toolbar
      .editor!.chain()
      // tiptap merges steps within 500ms of each other, so keep the setup out of the undo history
      .setMeta('addToHistory', false)
      .setContent('<img src="https://example.com/a.png" alt="Een kat" width="200" height="100">')
      .run();
    toolbar.editor!.commands.setNodeSelection(0);
    const image = toolbar.editor!.view.dom.querySelector('img')!;
    await user.keyboard('{Escape}');
    await user.click(page.getByRole('button', { name: 'Afbeelding', exact: true }));

    const widthInput = page.getByLabelText('Breedte (px)');
    await vi.waitFor(() => {
      expect(widthInput).toHaveValue(200);
    });
    await user.fill(widthInput, '320');
    await user.fill(page.getByLabelText('Hoogte (px)'), '160');
    await user.keyboard('{Enter}');

    await vi.waitFor(() => {
      expect(image.style.width).toBe('320px');
      expect(image.style.height).toBe('160px');
    });

    toolbar.editor!.commands.undo();

    expect(image.style.width).toBe('200px');
    expect(image.style.height).toBe('100px');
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
