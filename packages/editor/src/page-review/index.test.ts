import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FLOATING_POSITIONS } from '@/components/toolbar/toolbar-accessibility-notifications';
import { CustomEvents } from '@/events';
import { PageReview, type PageReviewOptions } from './index';

let review: PageReview | undefined;

const trigger = () => document.querySelector('clippy-accessibility-notifications');

const validationsView = () => document.querySelector('clippy-validations-view');

const contentViews = () => document.querySelector('clippy-content-views');

const violationCount = () => trigger()?.violationsMap?.size;

const gutterIndicators = () => [
  ...(document
    .querySelector('clippy-validations-gutter')
    ?.shadowRoot?.querySelectorAll<HTMLElement>('.clippy-validations-gutter__indicator') ?? []),
];

const createPageReview = (options: Partial<PageReviewOptions> = {}) => {
  const mount = 'mount' in options ? options.mount : document.body.appendChild(document.createElement('header'));
  return PageReview.mount({ ...options, mount });
};

const openValidations = () =>
  globalThis.dispatchEvent(
    new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, {
      detail: { identifier: 'clippy-page-review', mode: 'validations' },
    }),
  );

const closeDrawer = () =>
  globalThis.dispatchEvent(
    new CustomEvent(CustomEvents.CLOSE_VALIDATIONS_DRAWER, { detail: { identifier: 'clippy-page-review' } }),
  );

const validationItems = () => [
  ...(validationsView()
    ?.shadowRoot?.querySelector('clippy-validations-list')
    ?.shadowRoot?.querySelectorAll('clippy-validation-item') ?? []),
];

const focusButtons = () =>
  validationItems().map((item) => item.shadowRoot?.querySelector('clippy-button')?.shadowRoot?.querySelector('button'));

beforeEach(() => {
  document.documentElement.lang = 'nl';
});

afterEach(() => {
  review?.destroy();
  review = undefined;
  document.body.replaceChildren();
  document.body.removeAttribute('style');
});

describe('PageReview', () => {
  it('validates the main content region by default', async () => {
    document.body.innerHTML = '<h2></h2><main><h1>Titel</h1><h2></h2></main>';

    review = createPageReview();

    await expect.poll(violationCount).toBe(1);
  });

  it('marks its trigger, drawer views and gutter as Dutch in a page in another language', () => {
    document.documentElement.lang = 'en';
    document.body.innerHTML = '<main><h1>Title</h1></main>';

    review = createPageReview();

    expect([trigger(), validationsView(), contentViews(), document.querySelector('clippy-validations-gutter')]).toEqual(
      [
        expect.objectContaining({ lang: 'nl' }),
        expect.objectContaining({ lang: 'nl' }),
        expect.objectContaining({ lang: 'nl' }),
        expect.objectContaining({ lang: 'nl' }),
      ],
    );
  });

  it('validates the element matching the Review root selector', async () => {
    document.body.innerHTML =
      '<main><h1>Titel</h1><h2></h2></main><div id="content"><h1>Titel</h1><h2></h2><p></p></div>';

    review = createPageReview({ reviewRoot: '#content' });

    await expect.poll(violationCount).toBe(2);
  });

  it('leaves elements matching the Review ignores selector out', async () => {
    document.body.innerHTML = '<main><h1>Titel</h1><h2></h2><div class="cms-ui"><p></p></div></main>';

    review = createPageReview({ reviewIgnores: '.cms-ui' });

    await expect.poll(violationCount).toBe(1);
    expect(contentViews()?.ignores).toBe('[data-clippy-ignore], .cms-ui');
  });

  it('validates with the given config', async () => {
    document.body.innerHTML = '<main><h2>Titel</h2></main>';

    review = createPageReview({ config: { topHeadingLevel: 1 } });

    await expect.poll(violationCount).toBe(1);
  });

  it('falls back to the main content region when the Review root selector matches nothing', async () => {
    document.body.innerHTML = '<div role="main"><h1>Titel</h1><h2></h2></div><p></p>';

    review = createPageReview({ reviewRoot: '#missing' });

    await expect.poll(violationCount).toBe(1);
  });

  it('falls back to the body when the page has no main content region', async () => {
    document.body.innerHTML = '<h1>Titel</h1><h2></h2><div><p></p></div>';

    review = createPageReview();

    await expect.poll(violationCount).toBe(2);
  });

  it('offers no corrections, only the action that shows the element on the page', async () => {
    document.body.innerHTML =
      '<main><h1>Titel</h1><h3>Overgeslagen</h3><p>1 - Eerste item<br>2 - Tweede item</p></main>';
    review = createPageReview();
    await expect.poll(violationCount).toBe(2);

    openValidations();
    await expect.poll(() => focusButtons().length).toBe(2);
    const buttonsPerItem = validationItems().map(
      (item) => item.shadowRoot?.querySelectorAll('.clippy-validation-item-actions clippy-button').length,
    );
    expect(buttonsPerItem).toEqual([1, 1]);
  });

  it('removes everything it added to the page when destroyed', async () => {
    document.body.innerHTML = '<header></header><main><h1>Titel</h1><h3>Overgeslagen</h3></main>';
    const before = document.body.innerHTML;
    review = createPageReview({ mount: document.querySelector('header')! });
    openValidations();
    await expect.poll(() => gutterIndicators().length).toBe(1);

    review.destroy();
    review = undefined;

    expect(document.body.innerHTML).toBe(before);
  });

  describe('gutter', () => {
    const indicatorFor = (element: Element) =>
      gutterIndicators().find(
        (indicator) => Math.abs(indicator.getBoundingClientRect().top - element.getBoundingClientRect().top) < 1,
      );

    const reviewWithValidationsOpen = async (count: number) => {
      review = createPageReview();
      await expect.poll(violationCount).toBe(count);
      openValidations();
      await expect.poll(() => gutterIndicators().length).toBe(count);
    };

    it('shows markers without opening the drawer by default', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1><h3>Overgeslagen</h3></main>';

      review = createPageReview();

      await expect.poll(() => gutterIndicators().length).toBe(1);
      openValidations();
      await expect.poll(() => validationItems().length).toBe(1);
      closeDrawer();
      await new Promise(requestAnimationFrame);
      expect(gutterIndicators()).toHaveLength(1);
    });

    it('shows markers only while the drawer is open when set to the drawer', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1><h3>Overgeslagen</h3></main>';
      review = createPageReview({ gutter: 'drawer' });
      await expect.poll(violationCount).toBe(1);
      expect(document.querySelector('clippy-validations-gutter')).toBeNull();

      openValidations();
      await expect.poll(() => gutterIndicators().length).toBe(1);

      closeDrawer();
      await expect.poll(() => document.querySelector('clippy-validations-gutter')).toBeNull();
    });

    it('keeps showing markers when it switches to the Content views', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1><h3>Overgeslagen</h3></main>';
      review = createPageReview({ gutter: 'drawer' });
      await expect.poll(violationCount).toBe(1);
      openValidations();
      await expect.poll(() => gutterIndicators().length).toBe(1);

      globalThis.dispatchEvent(
        new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, {
          detail: { identifier: 'clippy-page-review', mode: 'heading-structure' },
        }),
      );
      await new Promise(requestAnimationFrame);

      expect(gutterIndicators()).toHaveLength(1);
    });

    it('lets keyboard users reach its markers', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1><h3>Overgeslagen</h3></main>';

      await reviewWithValidationsOpen(1);

      const buttons = [...document.querySelector('clippy-validations-gutter')!.shadowRoot!.querySelectorAll('button')];
      expect(buttons.length).toBeGreaterThan(0);
      expect(buttons.some(({ tabIndex }) => tabIndex === 0)).toBe(true);
    });

    it('opens the matching drawer item when an indicator is clicked', async () => {
      document.body.innerHTML =
        '<main><h1>Titel</h1><h3>Overgeslagen</h3><p>1 - Eerste item<br>2 - Tweede item</p></main>';
      await reviewWithValidationsOpen(2);

      const heading = document.querySelector('h3')!;
      indicatorFor(heading)!.querySelector('button')!.click();

      await expect.poll(() => validationItems().length).toBe(1);
      expect(validationItems()[0].range?.intersectsNode(heading)).toBe(true);
    });
  });

  describe('without a mount element', () => {
    it('floats the trigger over the page, outside the Review root', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1><h3>Overgeslagen</h3></main>';

      review = createPageReview({ mount: undefined });

      await expect.poll(violationCount).toBe(1);
      expect(trigger()!.parentElement).toBe(document.body);
      expect(getComputedStyle(trigger()!).position).toBe('fixed');
    });

    const cornerOf = (element: Element) => {
      if (getComputedStyle(element).position !== 'fixed') return 'not floating';
      const { bottom, left, right, top } = element.getBoundingClientRect();
      const vertical = top < globalThis.innerHeight - bottom ? 'top' : 'bottom';
      const horizontal = left < globalThis.innerWidth - right ? 'left' : 'right';
      return `${vertical}-${horizontal}`;
    };

    it.each(FLOATING_POSITIONS)('floats the trigger in the %s corner', async (floatingPosition) => {
      document.body.innerHTML = '<main><h1>Titel</h1></main>';

      review = createPageReview({ floatingPosition, mount: undefined });

      await expect.poll(() => cornerOf(trigger()!)).toBe(floatingPosition);
    });

    it('floats the trigger in the bottom right corner by default', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1></main>';

      review = createPageReview({ mount: undefined });

      await expect.poll(() => cornerOf(trigger()!)).toBe('bottom-right');
    });

    it('floats the trigger in the bottom right corner for an unsupported position', async () => {
      document.body.innerHTML = '<main><h1>Titel</h1></main>';

      review = createPageReview({ floatingPosition: 'bottom-left' as never, mount: undefined });

      await expect.poll(() => cornerOf(trigger()!)).toBe('bottom-right');
    });

    it('applies the theme classes to its own elements, not to the page', () => {
      document.body.innerHTML = '<main><h1>Titel</h1></main>';

      review = createPageReview({ mount: undefined });

      for (const element of [
        document.querySelector('clippy-sidebar')!,
        trigger()!,
        document.querySelector('clippy-validations-gutter')!,
      ]) {
        expect([...element.classList]).toEqual(['ma-theme', 'clippy-theme', 'utrecht-theme']);
      }
      expect(document.documentElement.classList).toHaveLength(0);
      expect(document.body.classList).toHaveLength(0);
    });

    it('removes the floating trigger when destroyed', () => {
      document.body.innerHTML = '<main><h1>Titel</h1></main>';
      const before = document.body.innerHTML;
      review = createPageReview({ mount: undefined });

      review.destroy();
      review = undefined;

      expect(document.body.innerHTML).toBe(before);
    });
  });
});
