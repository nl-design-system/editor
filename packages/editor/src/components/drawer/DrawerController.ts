import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { BODY_SCROLL, pageStyles } from './page-styles';

type DrawerHost = ReactiveControllerHost & HTMLElement & { open: boolean; updateComplete: Promise<boolean> };

const openHosts = new Set<DrawerHost>();

export const COVERING = 'covering';

const MIN_PAGE_INLINE_SIZE = 320;

const canScroll = (element: Element, deltaY: number): boolean => {
  const { overflowY } = getComputedStyle(element);
  if (overflowY !== 'auto' && overflowY !== 'scroll') return false;
  const { clientHeight, scrollHeight, scrollTop } = element;
  return deltaY < 0 ? scrollTop > 0 : deltaY > 0 && scrollTop + clientHeight < scrollHeight - 1;
};

const elementAtCentre = (): Element | null => {
  const { left, right } = document.documentElement.getBoundingClientRect();
  const x = (Math.max(left, 0) + Math.min(right, globalThis.innerWidth)) / 2;
  const element = document.elementFromPoint(x, globalThis.innerHeight / 2);
  return element && ![...openHosts].some((host) => host.contains(element)) ? element : null;
};

const pageScroller = (): Element =>
  document.documentElement.hasAttribute(BODY_SCROLL) ? document.body : document.documentElement;

const adoptPageStyles = () => {
  if (!document.adoptedStyleSheets.includes(pageStyles)) {
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, pageStyles];
  }
};

const updatePageWidth = () => {
  const [openHost] = openHosts;
  const root = document.documentElement;
  const { style } = root;
  const wasCovering = openHost?.hasAttribute(COVERING);
  openHost?.removeAttribute(COVERING);
  const width = openHost?.getBoundingClientRect().width ?? 0;
  const covering = Boolean(openHost) && width > root.clientWidth - MIN_PAGE_INLINE_SIZE;
  openHost?.toggleAttribute(COVERING, covering);
  if (openHost && covering !== wasCovering) openHost.requestUpdate();
  const margin = !width || covering ? '' : `${width}px`;
  if (style.marginInlineEnd === margin) return;
  const anchor = elementAtCentre();
  const before = anchor?.getBoundingClientRect().top ?? 0;
  const { scrollTop: previousScrollTop } = pageScroller();
  if (margin) {
    adoptPageStyles();
    style.marginInlineEnd = margin;
    style.maxInlineSize = `calc(100% - ${margin})`;
    root.setAttribute(BODY_SCROLL, '');
  } else {
    style.removeProperty('margin-inline-end');
    style.removeProperty('max-inline-size');
    root.removeAttribute(BODY_SCROLL);
  }
  const scroller = pageScroller();
  const top = anchor ? scroller.scrollTop + anchor.getBoundingClientRect().top - before : previousScrollTop;
  scroller.scrollTo({ behavior: 'instant', top });
};

/**
 * Docking of a `clippy-sidebar`: narrows the page by the width of the open drawer and scrolls it in
 * `<body>` while keeping the text at the centre of the viewport in place, or marks the drawer `covering`
 * when the page would get narrower than 320px beside it, keeps scrolling over it
 * away from the page, and keeps one drawer open per page. Fires a `toggle` event (a `ToggleEvent`)
 * on the host once it shows a change of its open state.
 */
export class DrawerController implements ReactiveController {
  readonly #host: DrawerHost;
  readonly #resizeObserver = new ResizeObserver(() => updatePageWidth());
  #announced = false;

  constructor(host: DrawerHost) {
    this.#host = host;
  }

  hostConnected(): void {
    this.#resizeObserver.observe(this.#host);
    this.#resizeObserver.observe(document.documentElement);
    this.#host.addEventListener('wheel', this.#keepWheelInDrawer, { passive: false });
    if (this.#host.open) {
      openHosts.add(this.#host);
      updatePageWidth();
    }
  }

  hostDisconnected(): void {
    this.#resizeObserver.disconnect();
    this.#host.removeEventListener('wheel', this.#keepWheelInDrawer);
    openHosts.delete(this.#host);
    this.#host.removeAttribute(COVERING);
    updatePageWidth();
  }

  hostUpdated(): void {
    const { open } = this.#host;
    if (this.#announced === open) return;
    this.#announced = open;
    if (open) {
      for (const other of openHosts) {
        if (other !== this.#host) other.open = false;
      }
      openHosts.add(this.#host);
    } else {
      openHosts.delete(this.#host);
      this.#host.removeAttribute(COVERING);
    }
    updatePageWidth();
    this.#host.dispatchEvent(
      new ToggleEvent('toggle', { newState: open ? 'open' : 'closed', oldState: open ? 'closed' : 'open' }),
    );
  }

  readonly #keepWheelInDrawer = (event: WheelEvent) => {
    const path = event.composedPath();
    const inDrawer = path.slice(0, path.indexOf(this.#host)).filter((target) => target instanceof Element);
    if (!inDrawer.some((element) => canScroll(element, event.deltaY))) {
      event.preventDefault();
    }
  };
}
