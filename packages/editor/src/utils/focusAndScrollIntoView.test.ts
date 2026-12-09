import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { focusAndScrollIntoView } from './focusAndScrollIntoView';

const inView = (element: Element) => {
  const { bottom, top } = element.getBoundingClientRect();
  return top >= 0 && bottom <= globalThis.innerHeight;
};

describe('focusAndScrollIntoView', () => {
  let root: HTMLElement;

  beforeEach(() => {
    root = document.createElement('div');
    document.body.replaceChildren(root);
  });

  afterEach(() => {
    document.body.replaceChildren();
  });

  it('focuses an element that can take focus, as is', () => {
    root.innerHTML = '<a href="https://example.com">Link</a>';
    const link = root.querySelector('a')!;

    focusAndScrollIntoView(link);

    expect(document.activeElement).toBe(link);
    expect(link).not.toHaveAttribute('tabindex');
  });

  it('focuses an element that cannot take focus until it loses focus again', () => {
    root.innerHTML = '<h2>Kop</h2><button>Verder</button>';
    const heading = root.querySelector('h2')!;

    focusAndScrollIntoView(heading);

    expect(document.activeElement).toBe(heading);
    root.querySelector('button')!.focus();
    expect(heading).not.toHaveAttribute('tabindex');
  });

  it('focuses the editing host of editable content and puts the caret in the element', () => {
    root.innerHTML = '<div contenteditable="true"><p>Eerste</p><h2>Kop</h2></div>';
    const heading = root.querySelector('h2')!;

    focusAndScrollIntoView(heading);

    expect(document.activeElement).toBe(root.firstElementChild);
    expect(globalThis.getSelection()?.anchorNode).toBe(heading);
    expect(heading).not.toHaveAttribute('tabindex');
  });

  it('scrolls the element into view', async () => {
    root.innerHTML = '<div style="block-size: 300vh"></div><h2>Kop</h2>';
    const heading = root.querySelector('h2')!;

    focusAndScrollIntoView(heading);

    await expect.poll(() => inView(heading)).toBe(true);
  });
});
