import { coreValidationRules, coreValidations } from '@nl-design-system-community/clippy-a11y-validator';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ViolationsMap } from '@/types/validation';
import '@/components/toolbar/toolbar-accessibility-notifications';
import '@/components/validations/gutter';
import '@/components/validations/list';
import { CustomEvents, type DocumentOverviewMode } from '@/events';
import { setLocale } from '@/localization';
import { DARK_COLOR_SCHEME_CLASS, THEME_CLASS } from '@/utils/colorScheme';
import { VALIDATION_HOVER_HIGHLIGHT_NAMES } from '@/utils/highlights';
import { ClippyHub } from './index';

const IDENTIFIER = 'clippy-hub-test';

let target: HTMLElement;
let hub: ClippyHub | undefined;

const rulesIn = (map: ViolationsMap | undefined): string[] => [...(map?.values() ?? [])].map(({ rule }) => rule);

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

const createTrigger = () => document.body.appendChild(document.createElement('clippy-accessibility-notifications'));

beforeEach(() => {
  document.documentElement.lang = 'nl';
  target = document.createElement('div');
  document.body.replaceChildren(target);
});

afterEach(() => {
  vi.useRealTimers();
  hub?.destroy();
  hub = undefined;
  document.body.replaceChildren();
});

describe('ClippyHub', () => {
  it('validates only the target element and pushes the violations to the connected trigger', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    document.body.append(document.createElement('h3'));
    const trigger = createTrigger();

    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    expect(trigger.identifier).toBe(IDENTIFIER);
    expect(rulesIn(trigger.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
  });

  it('feeds its drawer views and the gutter the same violations, target and identifier', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const gutter = document.body.appendChild(document.createElement('clippy-validations-gutter'));

    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const validationsView = hub.drawer!.querySelector('clippy-validations-view')!;
    const contentViews = hub.drawer!.querySelector('clippy-content-views')!;
    hub.connect({ gutter });
    await hub.validate();

    expect(validationsView.identifier).toBe(IDENTIFIER);
    expect(contentViews.identifier).toBe(IDENTIFIER);
    expect(gutter.identifier).toBe(IDENTIFIER);
    expect(contentViews.htmlDocument).toBe(target);
    expect(rulesIn(validationsView.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
    expect(gutter.violationsMap).toBe(validationsView.violationsMap);
    expect(contentViews.violationsMap).toBe(validationsView.violationsMap);
  });

  it('leaves violations inside an ignored element out and passes the ignores selector to the Content views', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p><div class="cms-ui"><p></p></div>';
    const trigger = createTrigger();

    hub = new ClippyHub({ identifier: IDENTIFIER, ignores: '.cms-ui', target });
    hub.connect({ trigger });
    await hub.validate();

    expect(rulesIn(trigger.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
    expect(hub.drawer!.querySelector('clippy-content-views')!.ignores).toBe('[data-clippy-ignore~="true"], .cms-ui');
  });

  it('leaves an ignored element out of the rules about the whole document', async () => {
    target.innerHTML = '<div class="cms-ui"><h1>Beheer</h1></div><h1>Titel</h1><p></p>';
    const trigger = createTrigger();

    hub = new ClippyHub({ identifier: IDENTIFIER, ignores: '.cms-ui', target });
    hub.connect({ trigger });
    await hub.validate();

    expect(rulesIn(trigger.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
  });

  it('leaves elements marked with data-clippy-ignore="true" out by default', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p><div data-clippy-ignore="true"><p></p></div>';
    const trigger = createTrigger();

    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    expect(rulesIn(trigger.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
    expect(hub.drawer!.querySelector('clippy-content-views')!.ignores).toBe('[data-clippy-ignore~="true"]');
  });

  it('feeds a connected validations list the violations and identifier', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const list = document.body.appendChild(document.createElement('clippy-validations-list'));

    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ list });
    await hub.validate();

    expect(list.identifier).toBe(IDENTIFIER);
    expect(rulesIn(list.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
  });

  it('gives a view connected after a validation the latest violations', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    await hub.validate();

    const trigger = createTrigger();
    hub.connect({ trigger });

    expect(rulesIn(trigger.violationsMap)).toEqual([coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY]);
  });

  it('lets the host adapt the violations before they reach the views', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();

    hub = new ClippyHub({ adaptViolations: () => new Map(), identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    expect(trigger.violationsMap?.size).toBe(0);
  });

  it('waits for media inside the target to settle before validating', async () => {
    target.innerHTML = '<h1>Titel</h1><video></video><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });

    const validated = hub.validate();
    await nextFrame();
    expect(trigger.violationsMap).toBeUndefined();

    target.querySelector('video')?.dispatchEvent(new Event('loadedmetadata'));
    await validated;
    expect(rulesIn(trigger.violationsMap)).toContain(coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY);
  });

  it('stops waiting for media that never settles', async () => {
    vi.useFakeTimers();
    target.innerHTML = '<h1>Titel</h1><video></video><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });

    const validated = hub.validate();
    await vi.advanceTimersByTimeAsync(10_000);
    await validated;

    expect(rulesIn(trigger.violationsMap)).toContain(coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY);
  });

  it('labels corrections in the document language even when it validates before the locale has loaded', async () => {
    // Back to the source locale, as before the Dutch copy has loaded; the hub must load it for the document language.
    await setLocale('en');
    target.innerHTML = '<h1>Titel</h1><img>';
    const trigger = createTrigger();

    hub = new ClippyHub({ createDrawer: false, identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    const [violation] = trigger.violationsMap?.values() ?? [];
    expect(violation?.corrections?.[0]?.label).toBe('Alternatieve tekst toevoegen');
  });

  it('stops pushing results once destroyed', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });

    hub.destroy();
    await hub.validate();

    expect(trigger.violationsMap).toBeUndefined();
  });

  it('validates with a set of validations assigned after it was created', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p><h3>Sub</h3>';
    const trigger = createTrigger();
    hub = new ClippyHub({
      identifier: IDENTIFIER,
      target,
      validations: [coreValidations.PARAGRAPH_SHOULD_NOT_BE_EMPTY],
    });
    hub.connect({ trigger });
    await hub.validate();

    hub.validations = [coreValidations.HEADING_LEVEL_MUST_NOT_SKIP];
    await hub.validate();

    expect(rulesIn(trigger.violationsMap)).toEqual([coreValidationRules.HEADING_LEVEL_MUST_NOT_SKIP]);
  });

  it('re-validates the target after a correction is applied to it', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();
    expect(trigger.violationsMap?.size).toBe(1);

    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.CORRECT_VALIDATION_ISSUE, { detail: { identifier: IDENTIFIER } }),
    );
    target.querySelector('p')?.remove();

    await expect.poll(() => trigger.violationsMap?.size).toBe(0);
  });

  it('rejects a second hub with an identifier that is already in use', () => {
    hub = new ClippyHub({ identifier: IDENTIFIER, target });

    expect(() => new ClippyHub({ identifier: IDENTIFIER, target })).toThrow(IDENTIFIER);
  });

  it('frees its identifier once destroyed', () => {
    new ClippyHub({ identifier: IDENTIFIER, target }).destroy();

    expect(() => (hub = new ClippyHub({ identifier: IDENTIFIER, target }))).not.toThrow();
  });
});

describe('ClippyHub drawer', () => {
  const openValidations = () =>
    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, { detail: { identifier: IDENTIFIER, mode: 'validations' } }),
    );

  const themeScope = ({ dark }: { dark: boolean }) => {
    const scope = document.body.appendChild(document.createElement('div'));
    scope.classList.add(THEME_CLASS);
    scope.classList.toggle(DARK_COLOR_SCHEME_CLASS, dark);
    return scope;
  };

  it('docks a themed drawer with the validations view and Content views in <body>, and removes it once destroyed', () => {
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const { drawer } = hub;
    const views = [...(drawer?.children ?? [])] as (HTMLElement & { identifier?: string })[];

    expect(drawer?.parentElement).toBe(document.body);
    expect(drawer?.classList.contains(THEME_CLASS)).toBe(true);
    expect(views.map(({ localName }) => localName)).toEqual(['clippy-validations-view', 'clippy-content-views']);
    for (const view of views) {
      expect(view.identifier).toBe(IDENTIFIER);
      expect(view.hidden).toBe(true);
    }

    hub.destroy();

    expect(drawer?.isConnected).toBe(false);
  });

  it('gives the page width back when destroyed while its drawer is open', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    await hub.validate();
    openValidations();
    await expect.poll(() => document.documentElement.style.marginInlineEnd).not.toBe('');

    hub.destroy();

    expect(document.documentElement.style.marginInlineEnd).toBe('');
  });

  it('follows the color scheme around the target, and switches with it', async () => {
    const scope = themeScope({ dark: true });
    scope.append(target);
    hub = new ClippyHub({ identifier: IDENTIFIER, target });

    expect(hub.drawer?.classList.contains(DARK_COLOR_SCHEME_CLASS)).toBe(true);

    scope.classList.remove(DARK_COLOR_SCHEME_CLASS);

    await expect.poll(() => hub?.drawer?.classList.contains(DARK_COLOR_SCHEME_CLASS)).toBe(false);
  });

  it('follows the color scheme around colorSchemeElement when one is given', () => {
    themeScope({ dark: false }).append(target);
    const colorSchemeElement = themeScope({ dark: true }).appendChild(document.createElement('div'));

    hub = new ClippyHub({ colorSchemeElement, identifier: IDENTIFIER, target });

    expect(hub.drawer?.classList.contains(DARK_COLOR_SCHEME_CLASS)).toBe(true);
  });

  it('docks no drawer when createDrawer is false', () => {
    hub = new ClippyHub({ createDrawer: false, identifier: IDENTIFIER, target });

    expect(hub.drawer).toBeNull();
    expect(document.querySelector('clippy-sidebar')).toBeNull();
  });
});

describe('Multiple ClippyHub drawers on one page', () => {
  const OTHER_IDENTIFIER = 'clippy-hub-test-other';
  let otherHub: ClippyHub | undefined;

  afterEach(() => {
    otherHub?.destroy();
    otherHub = undefined;
  });

  const openValidationsOf = (identifier: string) =>
    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, { detail: { identifier, mode: 'validations' } }),
    );

  it('closes the open drawer of another hub when its own drawer opens, reserving the width of one drawer', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const otherTarget = document.body.appendChild(document.createElement('div'));
    otherTarget.innerHTML = '<h1>Titel</h1><p></p>';
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    otherHub = new ClippyHub({ identifier: OTHER_IDENTIFIER, target: otherTarget });
    const drawer = hub.drawer!;
    const otherDrawer = otherHub.drawer!;
    await Promise.all([hub.validate(), otherHub.validate()]);

    openValidationsOf(IDENTIFIER);
    await expect.poll(() => drawer.hasAttribute('open')).toBe(true);

    openValidationsOf(OTHER_IDENTIFIER);
    await expect.poll(() => otherDrawer.hasAttribute('open')).toBe(true);
    await expect.poll(() => drawer.hasAttribute('open')).toBe(false);

    const { width } = otherDrawer.getBoundingClientRect();
    expect(width).toBeGreaterThan(0);
    expect(document.documentElement.style.marginInlineEnd).toBe(`${width}px`);
  });
});

describe('ClippyHub drawer session', () => {
  const openValidations = () =>
    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, { detail: { identifier: IDENTIFIER, mode: 'validations' } }),
    );

  const closeDrawer = () =>
    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.CLOSE_VALIDATIONS_DRAWER, { detail: { identifier: IDENTIFIER } }),
    );

  const focusButtons = (view: Element) =>
    [
      ...(view.shadowRoot
        ?.querySelector('clippy-validations-list')
        ?.shadowRoot?.querySelectorAll('clippy-validation-item') ?? []),
    ].map((item) =>
      item.shadowRoot?.querySelector('clippy-button[purpose="secondary"]')?.shadowRoot?.querySelector('button'),
    );

  const heading = () => hub!.drawer!.shadowRoot!.querySelector('h3')!;

  const highlightedText = () =>
    Object.values(VALIDATION_HOVER_HIGHLIGHT_NAMES).flatMap((name) =>
      [...(CSS.highlights.get(name)?.keys() ?? [])].map((range) => range.toString()),
    );

  it('re-validates the target when the drawer opens', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();
    expect(trigger.violationsMap?.size).toBe(1);

    target.append(document.createElement('p'));
    openValidations();

    await expect.poll(() => trigger.violationsMap?.size).toBe(2);
  });

  it('moves focus to the heading of the drawer when it opens, and back to the trigger when it closes', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    openValidations();
    await expect.poll(() => hub?.drawer?.shadowRoot?.activeElement).toBe(heading());

    closeDrawer();
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('shows another view under its own heading in the open drawer, and focuses that heading', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const validationsView = hub.drawer!.querySelector('clippy-validations-view')!;
    const contentViews = hub.drawer!.querySelector('clippy-content-views')!;
    hub.connect({ trigger: createTrigger() });
    await hub.validate();
    openValidations();
    await expect.poll(() => hub?.drawer?.shadowRoot?.activeElement).toBe(heading());

    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, { detail: { identifier: IDENTIFIER, mode: 'link-list' } }),
    );

    await expect.poll(() => hub?.drawer?.shadowRoot?.activeElement).toBe(heading());
    expect(heading()).toHaveTextContent('Documentoverzichten');
    expect(hub.drawer!.label).toBe('Documentoverzichten');
    expect(contentViews.hidden).toBe(false);
    expect(validationsView.hidden).toBe(true);
  });

  it('moves focus back to the trigger when Escape closes the drawer', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    openValidations();
    await expect.poll(() => hub?.drawer?.shadowRoot?.activeElement).toBe(heading());
    heading().dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, composed: true, key: 'Escape' }));

    await expect.poll(() => hub?.drawer?.open).toBe(false);
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('moves focus back to the trigger when the close button closes the drawer', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    hub.connect({ trigger });
    await hub.validate();

    openValidations();
    await expect.poll(() => hub?.drawer?.shadowRoot?.activeElement).toBe(heading());
    hub.drawer?.shadowRoot?.querySelector('.clippy-drawer__close-button')?.shadowRoot?.querySelector('button')?.click();

    await expect.poll(() => hub?.drawer?.open).toBe(false);
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('keeps the validations view open and leaves the element of a picked item, selection included, to focusContent', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p>';
    const focused: HTMLElement[] = [];
    hub = new ClippyHub({ focusContent: (element) => focused.push(element), identifier: IDENTIFIER, target });
    const validationsView = hub.drawer!.querySelector('clippy-validations-view')!;
    await hub.validate();
    globalThis.getSelection()?.removeAllRanges();

    openValidations();
    await expect.poll(() => focusButtons(validationsView).length).toBe(1);
    focusButtons(validationsView)[0]?.click();
    await validationsView.updateComplete;

    expect(focused).toEqual([target.querySelector('p')]);
    expect(globalThis.getSelection()?.rangeCount).toBe(0);
    expect(hub.drawer!.open).toBe(true);
    expect(validationsView.hidden).toBe(false);
  });

  it('closes a modal drawer when an item in it is picked, and leaves focus on the content instead of the trigger', async () => {
    target.innerHTML = '<h1>Titel</h1><h2>Kop</h2>';
    const trigger = createTrigger();
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    // Too wide to leave 320px of the page beside it, so it covers the page without changing the viewport.
    hub.drawer!.style.setProperty('--clippy-drawer-inline-size', '800px');
    const contentViews = hub.drawer!.querySelector('clippy-content-views')!;
    const headingButtons = () => [
      ...(contentViews.shadowRoot
        ?.querySelector('clippy-heading-structure')
        ?.shadowRoot?.querySelectorAll<HTMLButtonElement>('li > button') ?? []),
    ];
    hub.connect({ trigger });

    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, {
        detail: { identifier: IDENTIFIER, mode: 'heading-structure' },
      }),
    );
    await expect.poll(() => hub?.drawer?.mode).toBe('modal');
    await expect.poll(() => headingButtons().length).toBe(2);
    headingButtons()[1]!.click();

    await expect.poll(() => hub?.drawer?.open).toBe(false);
    await nextFrame();
    expect(document.activeElement).toBe(target.querySelector('h2'));
  });

  it('shows only the validation group it is asked to open', async () => {
    target.innerHTML = '<h1>Titel</h1><p></p><p></p>';
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const validationsView = hub.drawer!.querySelector('clippy-validations-view')!;
    await hub.validate();
    const [range] = validationsView.violationsMap!.keys();

    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_VALIDATION_GROUP, { detail: { identifier: IDENTIFIER, ranges: [range] } }),
    );

    await expect.poll(() => hub?.drawer?.open).toBe(true);
    expect(validationsView.hidden).toBe(false);
    expect(validationsView.focusedValidationGroup).toEqual([range]);
    expect(heading()).toHaveTextContent('Fouten, waarschuwingen of tips');
  });

  it('announces on globalThis when its drawer opens and closes', async () => {
    const toggles: unknown[] = [];
    const record = (event: Event) => toggles.push((event as CustomEvent).detail);
    globalThis.addEventListener(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, record);
    hub = new ClippyHub({ identifier: IDENTIFIER, target });

    openValidations();
    await vi.waitFor(() => expect(toggles).toHaveLength(1));
    closeDrawer();
    await vi.waitFor(() => expect(toggles).toHaveLength(2));
    globalThis.removeEventListener(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, record);

    expect(toggles).toEqual([
      { identifier: IDENTIFIER, open: true },
      { identifier: IDENTIFIER, open: false },
    ]);
  });

  it('keeps its drawer open when a validation issue is corrected', async () => {
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    openValidations();
    await expect.poll(() => hub?.drawer?.open).toBe(true);

    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.CORRECT_VALIDATION_ISSUE, { detail: { identifier: IDENTIFIER } }),
    );

    expect(hub.drawer!.open).toBe(true);
  });

  it('scrolls a focused violation into view by default, without highlighting it', async () => {
    target.innerHTML = '<h1>Titel</h1><div style="block-size: 300vh"></div><h3>Overgeslagen</h3>';
    const heading = target.querySelector('h3')!;
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const validationsView = hub.drawer!.querySelector('clippy-validations-view')!;
    await hub.validate();

    openValidations();
    await expect.poll(() => focusButtons(validationsView).length).toBe(1);
    focusButtons(validationsView)[0]?.click();

    await expect.poll(() => heading.getBoundingClientRect().bottom <= window.innerHeight).toBe(true);
    expect(highlightedText()).toEqual([]);
  });

  it('puts the caret inside a focused violation in editable content by default, not before it', async () => {
    target.contentEditable = 'true';
    target.innerHTML = '<h1>Titel</h1><p>Tekst</p><p></p>';
    const empty = target.querySelectorAll('p')[1]!;
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const validationsView = hub.drawer!.querySelector('clippy-validations-view')!;
    await hub.validate();

    openValidations();
    await expect.poll(() => focusButtons(validationsView).length).toBe(1);
    focusButtons(validationsView)[0]?.click();

    const selection = globalThis.getSelection();
    expect(document.activeElement).toBe(target);
    expect(selection?.anchorNode).toBe(empty);
    expect(selection?.anchorOffset).toBe(0);
  });
});

describe('ClippyHub views without a context provider', () => {
  const openOverview = (mode: DocumentOverviewMode) =>
    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_DOCUMENT_OVERVIEW, { detail: { identifier: IDENTIFIER, mode } }),
    );

  const inContentViews = <K extends keyof HTMLElementTagNameMap>(contentViews: Element, tag: K) =>
    contentViews.shadowRoot!.querySelector(tag)!;

  const textsOf = (element: Element, selector: string) =>
    [...(element.shadowRoot?.querySelectorAll(selector) ?? [])].map(({ textContent }) => textContent?.trim());

  it('shows the heading structure, links and language changes of the validated element', async () => {
    target.innerHTML = '<h1>Titel</h1><h2>Sectie</h2><p><a href="/contact">Contact</a></p><p lang="en">Hello</p>';
    document.body.append(Object.assign(document.createElement('h3'), { textContent: 'Buiten' }));
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const contentViews = hub.drawer!.querySelector('clippy-content-views')!;
    await hub.validate();

    openOverview('heading-structure');
    await expect
      .poll(() => textsOf(inContentViews(contentViews, 'clippy-heading-structure'), '.clippy-heading-structure__text'))
      .toEqual(['Titel', 'Sectie']);

    openOverview('link-list');
    await expect
      .poll(() => textsOf(inContentViews(contentViews, 'clippy-link-list'), '.clippy-link-list__item a'))
      .toEqual(['Contact']);

    openOverview('language-changes');
    await expect.poll(() => textsOf(inContentViews(contentViews, 'clippy-language-changes'), 'a')).toContain('Hello');
  });

  it('scrolls the element picked in a Content view into view inside the validated element', async () => {
    target.innerHTML = '<h1>Titel</h1><div style="block-size: 300vh"></div><h2>Verderop</h2>';
    const heading = target.querySelector('h2')!;
    hub = new ClippyHub({ identifier: IDENTIFIER, target });
    const contentViews = hub.drawer!.querySelector('clippy-content-views')!;
    await hub.validate();

    openOverview('heading-structure');
    const headingStructure = inContentViews(contentViews, 'clippy-heading-structure');
    await expect.poll(() => headingStructure.shadowRoot?.querySelectorAll('button').length).toBe(2);
    headingStructure.shadowRoot!.querySelectorAll('button')[1].click();

    await expect.poll(() => heading.getBoundingClientRect().top < window.innerHeight).toBe(true);
  });
});
