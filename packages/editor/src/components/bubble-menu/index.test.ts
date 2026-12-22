import './index';
import type { ClippyButton } from '@nl-design-system-community/clippy-components/clippy-button';
import type { Editor } from '@tiptap/core';
import { createTestEditor } from '@test/createTestEditor';
import { waitFor } from '@testing-library/dom';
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
  const expectPressed = async (pressed: string[]) => {
    const buttons = [
      ...document.querySelector(tag)!.shadowRoot!.querySelectorAll<ClippyButton>('[role="group"] clippy-button'),
    ];
    await waitFor(() =>
      expect(buttons.filter((button) => button.pressed).map((button) => button.textContent?.trim())).toEqual(pressed),
    );
  };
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

  it('groups the options into text wrapping and alignment', async () => {
    const names = (group: string) =>
      [
        ...document
          .querySelector(tag)!
          .shadowRoot!.querySelectorAll(`[role="group"][aria-label="${group}"] clippy-button`),
      ].map((button) => button.textContent?.trim());

    await expect.element(toolbar().getByRole('group', { name: 'Tekstomloop' })).toBeInTheDocument();
    expect(names('Tekstomloop')).toEqual([
      'Tekst onderbreken',
      'Tekst laten omlopen, afbeelding links',
      'Tekst laten omlopen, afbeelding rechts',
    ]);
    expect(names('Uitlijning')).toEqual(['Links uitlijnen', 'Centreren', 'Rechts uitlijnen']);
  });

  it('marks break text and left alignment as pressed when the image has no alignment', async () => {
    await expectPressed(['Tekst onderbreken', 'Links uitlijnen']);
  });

  it('stores the chosen alignment on the image and keeps break text pressed', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Centreren' }));

    expect(editor.getHTML()).toContain('data-alignment="center"');
    await expectPressed(['Tekst onderbreken', 'Centreren']);
  });

  it('presses only the wrap button while the text wraps around the image', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding links' }));

    await expectPressed(['Tekst laten omlopen, afbeelding links']);
  });

  it('disables the alignment buttons while the text wraps around the image', async () => {
    const alignmentButton = (name: string) =>
      toolbar().getByRole('group', { name: 'Uitlijning' }).getByRole('button', { name });

    await expect.element(alignmentButton('Centreren')).not.toHaveAttribute('aria-disabled');

    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding links' }));
    for (const name of ['Links uitlijnen', 'Centreren', 'Rechts uitlijnen']) {
      await expect.element(alignmentButton(name)).toHaveAttribute('aria-disabled', 'true');
    }

    (alignmentButton('Centreren').element() as HTMLElement).click();
    expect(editor.getHTML()).toContain('data-alignment="float-start"');

    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));
    await expect.element(alignmentButton('Centreren')).not.toHaveAttribute('aria-disabled');
  });

  it('breaks the text with left alignment when the text wrapped around the image', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding rechts' }));
    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));

    expect(editor.getHTML()).not.toContain('data-alignment');
    await expectPressed(['Tekst onderbreken', 'Links uitlijnen']);
  });

  it('keeps the alignment when break text is chosen again', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Rechts uitlijnen' }));
    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));

    expect(editor.getHTML()).toContain('data-alignment="end"');
    await expectPressed(['Tekst onderbreken', 'Rechts uitlijnen']);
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

  describe.each([
    { name: 'with focusgroup', focusgroup: true },
    { name: 'without focusgroup', focusgroup: false },
  ])('keyboard, $name', ({ focusgroup }) => {
    const focusGroup = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'focusGroup');

    beforeEach(() => {
      if (!focusgroup) Reflect.deleteProperty(HTMLElement.prototype, 'focusGroup');
      globalThis.dispatchEvent(new CustomEvent(CustomEvents.FOCUS_BUBBLE_MENU));
    });

    afterEach(() => {
      if (focusGroup) Object.defineProperty(HTMLElement.prototype, 'focusGroup', focusGroup);
    });

    it('makes each group a focusgroup', async () => {
      await expect
        .element(toolbar().getByRole('group', { name: 'Tekstomloop' }))
        .toHaveAttribute('focusgroup', 'toolbar inline wrap');
      await expect
        .element(toolbar().getByRole('group', { name: 'Uitlijning' }))
        .toHaveAttribute('focusgroup', 'toolbar inline wrap');
    });

    it('moves focus within a group with the arrow keys, wrapping at the ends', async () => {
      expect(focusedLabel()).toBe('Tekst onderbreken');

      await user.keyboard('{ArrowRight}');
      expect(focusedLabel()).toBe('Tekst laten omlopen, afbeelding links');

      await user.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(focusedLabel()).toBe('Tekst laten omlopen, afbeelding rechts');

      await user.keyboard('{ArrowRight}');
      expect(focusedLabel()).toBe('Tekst onderbreken');
    });

    it('moves focus to the first and last button of a group with Home and End', async () => {
      await user.keyboard('{End}');
      expect(focusedLabel()).toBe('Tekst laten omlopen, afbeelding rechts');

      await user.keyboard('{Home}');
      expect(focusedLabel()).toBe('Tekst onderbreken');
    });

    it.runIf(focusgroup && focusGroup)('makes each group a single Tab stop', async () => {
      await user.keyboard('{ArrowRight}');
      await user.keyboard('{Tab}');
      expect(focusedLabel()).toBe('Links uitlijnen');

      await user.keyboard('{Tab}');
      expect(focusedLabel()).toBe('Afbeelding bewerken');

      await user.keyboard('{Shift>}{Tab}{/Shift}{Shift>}{Tab}{/Shift}');
      expect(focusedLabel()).toBe('Tekst laten omlopen, afbeelding links');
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
