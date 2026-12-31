import { coreValidationRules } from '@nl-design-system-community/clippy-a11y-validator';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CustomEvents } from '@/events';
import { getElementRange } from '@/utils/ranges';
import { editorCorrections } from './corrections';

let root: HTMLElement;

const rangeOf = (markup: string, selector: string): { element: HTMLElement; range: Range | undefined } => {
  root.innerHTML = markup;
  const element = root.querySelector<HTMLElement>(selector)!;
  return { element, range: getElementRange(element) };
};

beforeEach(() => {
  root = document.createElement('div');
  document.body.replaceChildren(root);
  globalThis.getSelection()?.removeAllRanges();
});

describe('editorCorrections', () => {
  /**
   * Only the rules whose fix is a real editor interaction. A rule whose only remedy is "go there
   * and write something" gets no correction: the Focus action already takes the author there.
   */
  it('covers only the rules the editor can actually fix', () => {
    expect(Object.keys(editorCorrections)).toEqual([coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]);
  });

  it('carries the current src and alt into the image dialog', () => {
    const opened = vi.fn();
    globalThis.addEventListener(CustomEvents.OPEN_IMAGE_DIALOG, opened);

    const { element, range } = rangeOf('<img src="paspoort.png" alt="">', 'img');
    editorCorrections[coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]!(element, range).execute();

    globalThis.removeEventListener(CustomEvents.OPEN_IMAGE_DIALOG, opened);

    const { detail } = opened.mock.calls[0]![0] as CustomEvent;
    expect(detail.replace).toBe(true);
    expect(detail.files[0].alt).toBe('');
    expect(detail.files[0].url).toContain('paspoort.png');
  });

  it('labels the alt-text action with what it does', () => {
    const { element, range } = rangeOf('<img src="paspoort.png" alt="">', 'img');

    expect(editorCorrections[coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]!(element, range).label).toBe('Add alt text');
  });

  it('moves focus to the contenteditable host and selects the image', () => {
    root.setAttribute('contenteditable', 'true');
    const { element, range } = rangeOf('<p><img src="paspoort.png" alt=""></p>', 'img');

    editorCorrections[coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]!(element, range).execute();

    expect(document.activeElement).toBe(root);
    expect(globalThis.getSelection()?.getRangeAt(0)).toEqual(range);
  });

  it('falls back to the nearest focusable ancestor outside a contenteditable', () => {
    root.setAttribute('tabindex', '-1');
    const { element, range } = rangeOf('<p><img src="paspoort.png" alt=""></p>', 'img');

    editorCorrections[coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]!(element, range).execute();

    expect(document.activeElement).toBe(root);
  });

  it('leaves the selection alone when the violation has no range', () => {
    const { element } = rangeOf('<p><img src="paspoort.png" alt=""></p>', 'img');

    editorCorrections[coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]!(element, undefined).execute();

    expect(globalThis.getSelection()?.rangeCount).toBe(0);
  });
});
