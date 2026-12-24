import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import './index';
import type { Drawer } from './index';
import { BODY_SCROLL } from './page-styles';

const createDrawer = (children = '<h3 slot="header">Titel</h3><p>Inhoud</p>'): Drawer => {
  const drawer = document.createElement('clippy-sidebar');
  drawer.label = 'Lade';
  drawer.innerHTML = children;
  return drawer;
};

const openDrawer = async (children?: string): Promise<Drawer> => {
  const drawer = createDrawer(children);
  drawer.open = true;
  document.body.append(drawer);
  await drawer.updateComplete;
  return drawer;
};

const dialogOf = (drawer: Drawer) => drawer.shadowRoot!.querySelector('dialog')!;

const isModal = (drawer: Drawer) => dialogOf(drawer).matches(':modal');

const part = (drawer: Drawer, name: string) =>
  drawer.shadowRoot!.querySelector<HTMLElement>(`.clippy-drawer__${name}`)!;

describe('<clippy-sidebar>', () => {
  beforeEach(() => {
    document.documentElement.lang = 'nl';
  });

  afterEach(() => {
    document.body.replaceChildren();
    document.documentElement.removeAttribute('style');
  });

  it('has the dialog role, named by its label, and is hidden while closed', async () => {
    const drawer = await openDrawer();

    await expect.element(page.getByRole('dialog', { name: 'Lade' })).toBeVisible();

    drawer.open = false;
    await drawer.updateComplete;

    await expect.element(page.getByRole('dialog', { name: 'Lade' })).not.toBeInTheDocument();
  });

  it('shows the header slot on one line with the close button', async () => {
    const drawer = await openDrawer();
    const heading = drawer.querySelector('h3')!;
    const close = page.getByRole('button', { name: 'Sluiten' });
    await expect.element(close).toBeVisible();

    expect(heading.assignedSlot?.name).toBe('header');
    const headingBox = heading.getBoundingClientRect();
    const closeBox = close.element().getBoundingClientRect();
    expect(closeBox.left).toBeGreaterThanOrEqual(headingBox.right);
    expect(closeBox.top).toBeLessThan(headingBox.bottom);
    expect(closeBox.bottom).toBeGreaterThan(headingBox.top);
  });

  it('shows its label as a heading that focus() focuses, while nothing is slotted into the header', async () => {
    const drawer = await openDrawer('<p>Inhoud</p>');

    await expect.element(page.getByRole('heading', { name: 'Lade', level: 3 })).toBeVisible();

    drawer.focus();

    expect(drawer.shadowRoot!.activeElement).toBe(drawer.shadowRoot!.querySelector('h3'));
  });

  it('puts unslotted content in the body', async () => {
    const drawer = await openDrawer();

    expect(drawer.querySelector('p')!.assignedSlot?.closest('.clippy-drawer__body')).toBe(part(drawer, 'body'));
  });

  it('hides the footer until something is slotted into it', async () => {
    const drawer = await openDrawer();
    expect(part(drawer, 'footer')).not.toBeVisible();

    drawer.append(Object.assign(document.createElement('p'), { slot: 'footer', textContent: 'Voettekst' }));

    await expect.element(page.getByText('Voettekst')).toBeVisible();
    expect(part(drawer, 'footer')).toBeVisible();
  });

  it('docks at the end side of the screen', async () => {
    const drawer = await openDrawer();
    const { right, top } = drawer.getBoundingClientRect();

    expect(right).toBe(document.documentElement.clientWidth);
    expect(top).toBe(0);
  });

  it('narrows the page while it is open', async () => {
    const drawer = await openDrawer();
    const { width } = drawer.getBoundingClientRect();

    expect(document.documentElement.style.marginInlineEnd).toBe(`${width}px`);

    drawer.open = false;
    await drawer.updateComplete;

    expect(document.documentElement.style.marginInlineEnd).toBe('');
  });

  it('is Docked while the page keeps room beside it', async () => {
    const drawer = await openDrawer();

    expect(drawer.mode).toBe('docked');
  });

  it('covers the full width of the page instead of narrowing it while the page would get too narrow, as at 400% zoom', async () => {
    await page.viewport(600, 800);
    try {
      const drawer = await openDrawer();

      await expect.poll(() => drawer.mode).toBe('modal');
      expect(dialogOf(drawer).getBoundingClientRect().width).toBeGreaterThanOrEqual(
        document.documentElement.clientWidth,
      );
      expect(document.documentElement.style.marginInlineEnd).toBe('');
    } finally {
      await page.viewport(1024, 1280);
    }
  });

  it('is Docked again once the screen gets wide enough, as when zooming out', async () => {
    await page.viewport(600, 800);
    const drawer = await openDrawer();
    await expect.poll(() => drawer.mode).toBe('modal');

    await page.viewport(1024, 1280);

    await expect.poll(() => drawer.mode).toBe('docked');
    const { width } = drawer.getBoundingClientRect();
    expect(document.documentElement.style.marginInlineEnd).toBe(`${width}px`);
  });

  it('is no longer modal once it closes', async () => {
    await page.viewport(600, 800);
    try {
      const drawer = await openDrawer();
      await expect.poll(() => drawer.mode).toBe('modal');

      drawer.open = false;
      await drawer.updateComplete;

      expect(drawer.mode).toBe('docked');
    } finally {
      await page.viewport(1024, 1280);
    }
  });

  describe('beside a button on the page', () => {
    let pageButton: HTMLButtonElement;

    const openModalDrawer = async () => {
      await page.viewport(600, 800);
      const drawer = await openDrawer();
      await expect.poll(() => isModal(drawer)).toBe(true);
      return drawer;
    };

    beforeEach(() => {
      pageButton = document.body.appendChild(document.createElement('button'));
    });

    afterEach(async () => {
      await page.viewport(1024, 1280);
    });

    it('leaves the page reachable while it is Docked', async () => {
      const drawer = await openDrawer();

      pageButton.focus();

      expect(document.activeElement).toBe(pageButton);
      expect(isModal(drawer)).toBe(false);
    });

    it('keeps the page out of reach while it is modal', async () => {
      await openModalDrawer();

      pageButton.focus();

      expect(document.activeElement).not.toBe(pageButton);
    });

    it('keeps focus where it is when it becomes modal, as when zooming in', async () => {
      const drawer = await openDrawer();
      const closeButton = drawer.shadowRoot!.querySelector('clippy-button')!;
      closeButton.shadowRoot!.querySelector('button')!.focus();

      await page.viewport(600, 800);
      await expect.poll(() => isModal(drawer)).toBe(true);

      expect(closeButton.shadowRoot!.activeElement).toBe(closeButton.shadowRoot!.querySelector('button'));
    });

    it('stays modal when it moves', async () => {
      const drawer = await openModalDrawer();

      document.body.prepend(drawer);

      await expect.poll(() => isModal(drawer)).toBe(true);
    });

    it('returns focus to the element that opened it when Escape is pressed on slotted content', async () => {
      const drawer = createDrawer('<button>Inhoud</button>');
      document.body.append(drawer);
      pageButton.focus();
      drawer.open = true;
      await drawer.updateComplete;
      drawer.querySelector('button')!.focus();

      await userEvent.keyboard('{Escape}');

      expect(document.activeElement).toBe(pageButton);
    });

    it('leaves the page reachable as soon as it closes while it is modal', async () => {
      const drawer = await openModalDrawer();

      drawer.open = false;
      pageButton.focus();

      expect(document.activeElement).toBe(pageButton);
    });
  });

  it('shows a thin scrollbar in the brand colours of the drawer', async () => {
    const drawer = createDrawer();
    drawer.style.setProperty('--basis-color-action-1-border-default', 'rgb(128, 61, 149)');
    drawer.style.setProperty('--basis-color-action-1-bg-default', 'rgb(246, 238, 249)');
    drawer.open = true;
    document.body.replaceChildren(drawer);
    await drawer.updateComplete;

    const { scrollbarColor, scrollbarWidth } = getComputedStyle(part(drawer, 'body'));
    expect(scrollbarColor).toBe('rgb(128, 61, 149) rgb(246, 238, 249)');
    expect(scrollbarWidth).toBe('thin');
  });

  describe('on a long page scrolled to the middle', () => {
    const sentence = 'Een lange zin die bij een smallere pagina over meer regels wordt verdeeld. ';

    const pageScroller = () =>
      document.documentElement.hasAttribute(BODY_SCROLL) ? document.body : document.documentElement;

    const scrollParagraphToCentre = (): HTMLParagraphElement => {
      const paragraphs = Array.from({ length: 60 }, () =>
        Object.assign(document.createElement('p'), { textContent: sentence.repeat(12) }),
      );
      document.body.append(...paragraphs);
      const paragraph = paragraphs[30];
      const firstCharacter = document.createRange();
      firstCharacter.setStart(paragraph.firstChild!, 0);
      firstCharacter.setEnd(paragraph.firstChild!, 1);
      const { height, top } = firstCharacter.getBoundingClientRect();
      pageScroller().scrollBy({ behavior: 'instant', top: top - globalThis.innerHeight / 2 + height / 2 });
      expect(pageScroller().scrollTop).toBeGreaterThan(0);
      return paragraph;
    };

    afterEach(() => {
      document.body.scrollTo({ behavior: 'instant', top: 0 });
      globalThis.scrollTo({ behavior: 'instant', top: 0 });
    });

    it('scrolls the page in the body beside it while it is open', async () => {
      const drawer = createDrawer();
      document.body.replaceChildren(drawer);
      scrollParagraphToCentre();
      const root = document.documentElement;

      drawer.open = true;
      await drawer.updateComplete;

      expect(root.hasAttribute(BODY_SCROLL)).toBe(true);
      expect(globalThis.scrollY).toBe(0);
      expect(root.scrollHeight).toBeLessThanOrEqual(root.clientHeight);
      expect(document.body.scrollTop).toBeGreaterThan(0);
      expect(document.body.getBoundingClientRect().right).toBeLessThanOrEqual(drawer.getBoundingClientRect().left);
      const { bottom } = document.body.getBoundingClientRect();
      const marginBottom = Number.parseFloat(getComputedStyle(document.body).marginBlockEnd);
      expect(Math.abs(bottom + marginBottom - globalThis.innerHeight)).toBeLessThanOrEqual(1);

      drawer.open = false;
      await drawer.updateComplete;

      expect(root.hasAttribute(BODY_SCROLL)).toBe(false);
      expect(globalThis.scrollY).toBeGreaterThan(0);
    });

    it('keeps scrolling the page in the viewport while it covers the whole screen', async () => {
      const drawer = createDrawer();
      drawer.style.setProperty('--clippy-drawer-inline-size', '100vw');
      document.body.replaceChildren(drawer);
      scrollParagraphToCentre();

      drawer.open = true;
      await drawer.updateComplete;

      expect(document.documentElement.hasAttribute(BODY_SCROLL)).toBe(false);
      expect(globalThis.scrollY).toBeGreaterThan(0);
    });

    it('scrolls absolutely positioned page content along with the body', async () => {
      const marker = Object.assign(document.createElement('div'), { textContent: 'Markering' });
      Object.assign(marker.style, { insetBlockStart: '100px', position: 'absolute' });
      await openDrawer();
      document.body.append(marker);
      scrollParagraphToCentre();

      const { scrollTop } = document.body;
      expect(scrollTop).toBeGreaterThan(0);
      expect(marker.getBoundingClientRect().top).toBeCloseTo(
        document.body.getBoundingClientRect().top + 100 - scrollTop,
        0,
      );
    });

    it('keeps the scrollbar style of the page while the body scrolls it', async () => {
      Object.assign(document.documentElement.style, { scrollbarColor: 'red blue', scrollbarWidth: 'thin' });
      await openDrawer();

      const { scrollbarColor, scrollbarWidth } = getComputedStyle(document.body);
      expect(scrollbarColor).toBe('rgb(255, 0, 0) rgb(0, 0, 255)');
      expect(scrollbarWidth).toBe('thin');
    });

    it('keeps the scroll padding of the page while the body scrolls it', async () => {
      document.documentElement.style.scrollPaddingBlockStart = '50px';
      await openDrawer();

      expect(getComputedStyle(document.body).scrollPaddingBlockStart).toBe('50px');
    });

    it('keeps the text at the centre of the viewport in place when it opens', async () => {
      const drawer = createDrawer();
      document.body.replaceChildren(drawer);
      const paragraph = scrollParagraphToCentre();
      const before = paragraph.getBoundingClientRect().top;

      drawer.open = true;
      await drawer.updateComplete;

      expect(document.documentElement.style.marginInlineEnd).not.toBe('');
      expect(Math.abs(paragraph.getBoundingClientRect().top - before)).toBeLessThanOrEqual(1);
    });

    it('keeps the text at the centre of the viewport in place when it closes', async () => {
      const drawer = await openDrawer();
      const paragraph = scrollParagraphToCentre();
      const before = paragraph.getBoundingClientRect().top;

      drawer.open = false;
      await drawer.updateComplete;

      expect(document.documentElement.style.marginInlineEnd).toBe('');
      expect(Math.abs(paragraph.getBoundingClientRect().top - before)).toBeLessThanOrEqual(1);
    });
  });

  it('closes and fires close when the close button is clicked', async () => {
    const drawer = await openDrawer();
    let closes = 0;
    drawer.addEventListener('close', () => closes++);

    await userEvent.click(page.getByRole('button', { name: 'Sluiten' }));

    expect(closes).toBe(1);
    expect(drawer.open).toBe(false);
  });

  it('closes and fires close when Escape is pressed inside it', async () => {
    const drawer = await openDrawer('<button slot="header">Knop</button>');
    let closes = 0;
    drawer.addEventListener('close', () => closes++);
    drawer.querySelector('button')!.focus();

    await userEvent.keyboard('{Escape}');

    expect(closes).toBe(1);
    expect(drawer.open).toBe(false);
  });

  it('fires toggle once it shows that it opened or closed', async () => {
    const drawer = createDrawer();
    document.body.replaceChildren(drawer);
    const toggles: unknown[] = [];
    drawer.addEventListener('toggle', (event) => toggles.push(event.newState));

    drawer.open = true;
    await vi.waitFor(() => expect(toggles).toEqual(['open']));
    drawer.open = false;

    await vi.waitFor(() => expect(toggles).toEqual(['open', 'closed']));
  });

  it('closes another open drawer when it opens', async () => {
    const first = await openDrawer();
    const second = createDrawer();
    document.body.append(second);

    second.open = true;
    await second.updateComplete;

    expect(first.open).toBe(false);
  });
});
