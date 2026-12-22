import './index';
import type { Editor } from '@tiptap/core';
import { createTestEditor } from '@test/createTestEditor';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { CustomEvents } from '@/events';
import { initializeLocale } from '@/localization';
import baseStyles from '@/styles';
import type { ImageBubbleMenu } from './index';

const tag = 'clippy-bubble-menu';
const imageHtml = '<img src="https://example.com/kat.png" alt="Een kat" width="100" height="100">';

describe('<clippy-bubble-menu>', () => {
  let user: ReturnType<typeof userEvent.setup>;
  let editor: Editor;

  const toolbar = () => page.getByRole('toolbar', { name: 'Opties voor uitlijning van afbeelding' });
  const focusedLabel = () => document.querySelector(tag)!.shadowRoot?.activeElement?.textContent?.trim();
  const imagePosition = () => {
    let position = -1;
    editor.state.doc.descendants((node, pos) => {
      if (node.type.name === 'image') position = pos;
    });
    return position;
  };

  beforeEach(async () => {
    user = userEvent.setup();
    document.documentElement.lang = 'nl';
    await initializeLocale();
    document.adoptedStyleSheets = [baseStyles.styleSheet!];
    document.body.innerHTML = `<div class="editor" style="inline-size: 600px"></div><${tag}></${tag}>`;
    editor = await createTestEditor(`<p>Tekst</p>${imageHtml}<p>Meer tekst</p>`);
    editor.mount(document.querySelector('.editor')!);
    document.querySelector<ImageBubbleMenu>(tag)!.editor = editor;
    editor.commands.setNodeSelection(imagePosition());

    await expect.element(toolbar()).toBeInTheDocument();
  });

  afterEach(() => {
    editor.destroy();
    document.adoptedStyleSheets = [];
    document.body.innerHTML = '';
  });

  it('marks left alignment as pressed when the image has no alignment', async () => {
    await expect
      .element(toolbar().getByRole('button', { name: 'Links uitlijnen' }))
      .toHaveAttribute('aria-pressed', 'true');
    await expect.element(toolbar().getByRole('button', { name: 'Centreren' })).toHaveAttribute('aria-pressed', 'false');
    await expect
      .element(toolbar().getByRole('button', { name: 'Rechts uitlijnen' }))
      .toHaveAttribute('aria-pressed', 'false');
  });

  it('stores the chosen alignment on the image', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Centreren' }));

    expect(editor.getHTML()).toContain('data-alignment="center"');
    await expect.element(toolbar().getByRole('button', { name: 'Centreren' })).toHaveAttribute('aria-pressed', 'true');
    await expect
      .element(toolbar().getByRole('button', { name: 'Links uitlijnen' }))
      .toHaveAttribute('aria-pressed', 'false');
  });

  it('keeps the image class when the alignment changes', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Rechts uitlijnen' }));

    const image = document.querySelector('.editor img')!;
    expect(image).toHaveClass('utrecht-image');
    expect(image).toHaveAttribute('data-alignment', 'end');
  });

  it('places the image on the chosen side of the editor', async () => {
    const editorBox = () => document.querySelector('.ProseMirror')!.getBoundingClientRect();
    const imageBox = () => document.querySelector('.editor img')!.getBoundingClientRect();

    await user.click(toolbar().getByRole('button', { name: 'Rechts uitlijnen' }));
    expect(Math.round(imageBox().right)).toBe(Math.round(editorBox().right));

    await user.click(toolbar().getByRole('button', { name: 'Centreren' }));
    const center = (box: DOMRect) => box.left + box.width / 2;
    expect(Math.abs(center(imageBox()) - center(editorBox()))).toBeLessThan(1);
  });

  it('lets the following text wrap around the image', async () => {
    const imageBox = () => document.querySelector('.editor img')!.getBoundingClientRect();
    const textBox = () => {
      const range = document.createRange();
      range.selectNodeContents([...document.querySelectorAll('.editor p')].at(-1)!.firstChild!);
      return range.getBoundingClientRect();
    };

    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding links' }));
    expect(editor.getHTML()).toContain('data-alignment="float-start"');
    expect(textBox().left).toBeGreaterThanOrEqual(imageBox().right);
    expect(textBox().top).toBeLessThan(imageBox().bottom);

    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding rechts' }));
    expect(editor.getHTML()).toContain('data-alignment="float-end"');
    expect(textBox().right).toBeLessThanOrEqual(imageBox().left);
    expect(textBox().top).toBeLessThan(imageBox().bottom);
  });

  describe('shortcut', () => {
    const liveRegion = () => document.querySelector(tag)!.shadowRoot!.querySelector('[aria-live="polite"]')!;

    it('announces the shortcut to the image options when an image is selected', () => {
      expect(liveRegion().textContent?.trim()).toMatch(
        /^Afbeelding geselecteerd\. Druk op (Control|Command) \+ F9 voor de afbeeldingsopties\.$/,
      );
    });

    it('keeps the live region in place and empties it when the image is deselected', async () => {
      const region = liveRegion();
      editor.commands.setTextSelection(1);

      await expect.element(toolbar()).not.toBeInTheDocument();
      expect(liveRegion()).toBe(region);
      expect(region.textContent?.trim()).toBe('');
    });

    it('exposes the shortcut on the toolbar', async () => {
      await expect
        .element(toolbar())
        .toHaveAttribute('aria-keyshortcuts', expect.stringMatching(/^(Control|Meta)\+F9$/));
    });
  });

  describe('keyboard', () => {
    beforeEach(() => {
      globalThis.dispatchEvent(new CustomEvent(CustomEvents.FOCUS_BUBBLE_MENU));
    });

    it('moves focus between the buttons with the arrow keys, wrapping at the ends', async () => {
      expect(focusedLabel()).toBe('Links uitlijnen');

      await user.keyboard('{ArrowRight}');
      expect(focusedLabel()).toBe('Centreren');

      await user.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(focusedLabel()).toBe('Afbeelding bewerken');

      await user.keyboard('{ArrowDown}');
      expect(focusedLabel()).toBe('Links uitlijnen');
    });

    it('moves focus to the first and last button with Home and End', async () => {
      await user.keyboard('{End}');
      expect(focusedLabel()).toBe('Afbeelding bewerken');

      await user.keyboard('{Home}');
      expect(focusedLabel()).toBe('Links uitlijnen');
    });

    it('returns focus to the selected image on Escape', async () => {
      await user.keyboard('{Escape}');

      expect(editor.isFocused).toBe(true);
      expect(editor.isActive('image')).toBe(true);
    });
  });
});

describe('Image alignment in HTML', () => {
  let editor: Editor;

  afterEach(() => {
    editor?.destroy();
  });

  it('reads the alignment from the data-alignment attribute', async () => {
    editor = await createTestEditor('<img src="https://example.com/kat.png" data-alignment="end">');
    expect(editor.getHTML()).toContain('data-alignment="end"');
  });

  it('drops an unknown alignment', async () => {
    editor = await createTestEditor('<img src="https://example.com/kat.png" data-alignment="diagonal">');
    expect(editor.getHTML()).not.toContain('data-alignment');
  });
});
