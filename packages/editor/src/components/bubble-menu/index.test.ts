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
import { isMacOS } from '@/utils/isMacOS';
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

    expect(editor.getHTML()).toContain('style="display: block; margin-inline: auto;"');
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
    expect(editor.getHTML()).toContain('style="float: left;');

    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));
    await expect.element(alignmentButton('Centreren')).not.toHaveAttribute('aria-disabled');
  });

  it('breaks the text with left alignment when the text wrapped around the image', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding rechts' }));
    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));

    expect(editor.getHTML()).not.toContain('style=');
    await expectPressed(['Tekst onderbreken', 'Links uitlijnen']);
  });

  it('keeps the alignment when break text is chosen again', async () => {
    await user.click(toolbar().getByRole('button', { name: 'Rechts uitlijnen' }));
    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));

    expect(editor.getHTML()).toContain('style="display: block; margin-inline-start: auto;"');
    await expectPressed(['Tekst onderbreken', 'Rechts uitlijnen']);
  });

  it('keeps the image class and size when the alignment changes', async () => {
    const image = document.querySelector<HTMLImageElement>('.editor img')!;

    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding links' }));
    expect(image).toHaveClass('utrecht-image');
    expect(image.style.width).toBe('100px');

    await user.click(toolbar().getByRole('button', { name: 'Tekst onderbreken' }));
    expect(image.style.width).toBe('100px');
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
    expect(editor.getHTML()).toContain('style="float: left;');
    expect(textBox().left).toBeGreaterThanOrEqual(imageBox().right);
    expect(textBox().top).toBeLessThan(imageBox().bottom);

    await user.click(toolbar().getByRole('button', { name: 'Tekst laten omlopen, afbeelding rechts' }));
    expect(editor.getHTML()).toContain('style="float: right;');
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

  it('shows focus on the first button when the shortcut follows a mouse click', async () => {
    await user.click(document.querySelector('.editor p')!);
    editor.commands.setNodeSelection(imagePosition());
    await user.keyboard(isMacOS() ? '{Meta>}{F9}{/Meta}' : '{Control>}{F9}{/Control}');

    expect(focusedLabel()).toBe('Tekst onderbreken');
    const button = document.querySelector(tag)!.shadowRoot!.activeElement!.shadowRoot!.activeElement!;
    expect(button.matches(':focus-visible')).toBe(true);
  });

  it('shows the name of a hovered button in a tooltip', async () => {
    await user.hover(toolbar().getByRole('button', { name: 'Afbeelding bewerken' }));

    await waitFor(() => expect(page.getByRole('tooltip')).toBeVisible());
    const content = page
      .getByRole('tooltip')
      .element()
      .querySelector<HTMLSlotElement>('slot[name="content"]')!
      .assignedElements();
    expect(content.map((element) => element.textContent?.trim())).toEqual(['Afbeelding bewerken']);
  });

  describe('keyboard', () => {
    beforeEach(() => {
      globalThis.dispatchEvent(new CustomEvent(CustomEvents.FOCUS_BUBBLE_MENU));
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

    it('makes each group a single Tab stop', async () => {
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

  it.each([
    ['float: left', 'style="float: left;'],
    ['float: right', 'style="float: right;'],
    ['display: block; margin-inline: auto', 'style="display: block; margin-inline: auto;"'],
    ['display: block; margin-inline-start: auto', 'style="display: block; margin-inline-start: auto;"'],
  ])('reads the alignment from style="%s"', async (style, expected) => {
    editor = await createTestEditor(`<img src="https://example.com/kat.png" style="${style}">`);
    expect(editor.getHTML()).toContain(expected);
  });

  it('aligns the image in the HTML without editor styles', async () => {
    editor = await createTestEditor(
      '<img src="https://example.com/kat.png" width="100" height="100" style="float: right"><p>Tekst</p>',
    );
    document.body.innerHTML = `<div style="inline-size: 600px">${editor.getHTML()}</div>`;
    const container = document.body.firstElementChild!.getBoundingClientRect();
    const image = document.querySelector('img')!.getBoundingClientRect();
    const text = document.querySelector('p')!.getBoundingClientRect();

    expect(Math.round(image.right)).toBe(Math.round(container.right));
    expect(text.top).toBeLessThan(image.bottom);
    document.body.innerHTML = '';
  });

  it('drops styles that do not align the image', async () => {
    editor = await createTestEditor(
      '<img src="https://example.com/kat.png" style="float: none; border: 1px solid red; margin-inline-end: auto">',
    );
    expect(editor.getHTML()).not.toContain('style=');
  });
});
