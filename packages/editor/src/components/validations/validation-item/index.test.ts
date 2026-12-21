import './index';
import type { ClippyButton } from '@nl-design-system-community/clippy-components/clippy-button';
import { waitFor } from '@testing-library/dom';
import { describe, it, expect, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { CustomEvents } from '@/events';
import type { ValidationItem } from './index';

/** Mounts an item with its properties set directly — `corrections` has no attribute form. */
const renderItem = async (
  properties: Partial<Pick<ValidationItem, 'corrections' | 'explanation' | 'heading' | 'href' | 'solutions'>> = {},
): Promise<ValidationItem> => {
  document.body.innerHTML = `<clippy-validation-item pos="1" severity="error" heading="Fout"></clippy-validation-item>`;
  const item = document.querySelector('clippy-validation-item') as ValidationItem;
  Object.assign(item, properties);
  await item.updateComplete;
  return item;
};

const correctButton = (item: ValidationItem): HTMLElement | null | undefined =>
  item.shadowRoot?.querySelector('clippy-button[purpose="primary"]');

const menuToggle = (item: ValidationItem): ClippyButton | null | undefined =>
  item.shadowRoot?.querySelector('clippy-split-button clippy-button[slot="end"]');

const menu = (item: ValidationItem): HTMLUListElement | null | undefined =>
  item.shadowRoot?.querySelector('clippy-split-button > ul[slot="menu"][popover]');

const menuIsOpen = (item: ValidationItem): boolean => menu(item)?.matches(':popover-open') ?? false;

const menuItems = (item: ValidationItem): HTMLButtonElement[] => [
  ...(menu(item)?.querySelectorAll<HTMLButtonElement>('li > button') ?? []),
];

/** Copy as a violation carries it: the heading plain text, explanation and solutions as HTML. */
const ENTIRELY_BOLD = {
  explanation: '<p>De hele alinea is dikgedrukt.</p>',
  heading: 'Hele alinea is dikgedrukt',
  solutions: ['<p>Gebruik dikgedrukt alleen voor de woorden of zinnen die extra aandacht nodig hebben.</p>'],
};

const messageText = (item: ValidationItem): string =>
  item.shadowRoot?.querySelector('.clippy-validation-item__message')?.textContent ?? '';

/** A `clippy-button` focuses a button in its own shadow root, which this shadow root reports as the host. */
const focusedButtonLabel = (item: ValidationItem): string => item.shadowRoot?.activeElement?.textContent?.trim() ?? '';

describe('<validation-item>', () => {
  it('renders correctly', async () => {
    document.body.innerHTML = `<clippy-validation-item pos="2" severity="error">
        <div slot="solution-html">This is a <strong>great</strong> tip!</div>
        </clippy-validation-item>`;

    const item = document.querySelector('clippy-validation-item');
    Object.assign(item as ValidationItem, {
      heading: 'Beware of the great error!',
      href: 'https://example.com',
    });
    await item?.updateComplete;
    const slotContent = await page.getByText('This is a great tip!');
    await expect.element(slotContent).toBeInTheDocument();

    const heading = await page.getByRole('heading', { name: 'Error: Beware of the great error!' });
    await expect.element(heading).toBeInTheDocument();
  });

  it.each([
    ['error', 'Error: Fout'],
    ['warning', 'Warning: Fout'],
    ['info', 'Tip: Fout'],
  ])('names the %s severity in its heading', async (severity, name) => {
    const item = await renderItem();
    item.severity = severity as ValidationItem['severity'];
    await item.updateComplete;

    await expect.element(page.getByRole('heading', { name })).toBeInTheDocument();
  });

  it('shows an element name the heading mentions instead of opening a tag', async () => {
    const item = await renderItem({ heading: 'Het <em>-element is leeg.' });

    const heading = item.shadowRoot?.querySelector('h4');
    expect(heading?.textContent?.trim()).toBe('Error: Het <em>-element is leeg.');
    expect(heading?.querySelector('em')).toBeNull();
  });
});

describe('<validation-item> documentation', () => {
  it('explains the rule under the heading, and nothing more', async () => {
    const item = await renderItem({ ...ENTIRELY_BOLD });

    const paragraphs = [...(item.shadowRoot?.querySelectorAll('.clippy-validation-item__message p') ?? [])];
    expect(paragraphs.filter((p) => p.checkVisibility()).map(({ textContent }) => textContent)).toEqual([
      expect.stringContaining('De hele alinea is dikgedrukt.'),
    ]);
  });

  it('falls back to the solutions for a violation with nothing explained', async () => {
    await renderItem({ solutions: ['<p>Verwijder de lege tabelcel.</p>'] });

    await expect.element(page.getByText('Verwijder de lege tabelcel.')).toBeInTheDocument();
  });

  it('lets the host override both through the slot', async () => {
    document.body.innerHTML = `<clippy-validation-item severity="warning">
        <p slot="solution-html">Eigen uitleg.</p>
        </clippy-validation-item>`;
    const item = document.querySelector('clippy-validation-item') as ValidationItem;
    Object.assign(item, ENTIRELY_BOLD);
    await item.updateComplete;

    // The documentation stays in the shadow tree as the slot's fallback, so what counts is the assignment.
    const slot = item.shadowRoot?.querySelector('slot[name="solution-html"]') as HTMLSlotElement;
    expect(slot.assignedNodes({ flatten: true }).map(({ textContent }) => textContent)).toEqual(['Eigen uitleg.']);
  });
});

describe('<validation-item> solution', () => {
  const solutionToggle = () => page.getByRole('button', { name: 'Solution' });
  const solutionText = () =>
    page.getByText('Gebruik dikgedrukt alleen voor de woorden of zinnen die extra aandacht nodig hebben.');

  it('offers no way in for a violation with nothing explained', async () => {
    await renderItem({ solutions: ['<p>Verwijder de lege tabelcel.</p>'] });

    await expect.element(solutionToggle()).not.toBeInTheDocument();
  });

  it('starts collapsed', async () => {
    await renderItem({ ...ENTIRELY_BOLD });

    await expect.element(solutionToggle()).toHaveAttribute('aria-expanded', 'false');
    await expect.element(solutionText()).not.toBeVisible();
  });

  it('expands the solution below the explanation once the toggle is activated', async () => {
    const item = await renderItem({ ...ENTIRELY_BOLD });

    await userEvent.click(solutionToggle());

    await expect.element(solutionToggle()).toHaveAttribute('aria-expanded', 'true');
    await expect.element(solutionText()).toBeVisible();
    expect(messageText(item)).toContain('De hele alinea is dikgedrukt.');
  });

  it('collapses the solution again', async () => {
    await renderItem({ ...ENTIRELY_BOLD });

    await userEvent.click(solutionToggle());
    await userEvent.click(solutionToggle());

    await expect.element(solutionToggle()).toHaveAttribute('aria-expanded', 'false');
    await expect.element(solutionText()).not.toBeVisible();
  });

  it('renders a single solution as it is', async () => {
    const item = await renderItem({ ...ENTIRELY_BOLD });

    const region = item.shadowRoot?.getElementById('validation-item-solution');
    expect(region?.querySelector('ul')).toBeNull();
    expect(region?.querySelector('p')?.textContent).toContain('alleen voor de woorden of zinnen');
  });

  it('lists multiple solutions', async () => {
    const item = await renderItem({
      ...ENTIRELY_BOLD,
      solutions: ['<p>Verander in een kop.</p>', '<p>Verwijder de vette opmaak.</p>'],
    });

    const items = item.shadowRoot?.querySelectorAll('#validation-item-solution ul.ams-unordered-list > li');
    expect([...(items ?? [])].map(({ textContent }) => textContent)).toEqual([
      'Verander in een kop.',
      'Verwijder de vette opmaak.',
    ]);
  });

  it('points the toggle at the region it expands', async () => {
    const item = await renderItem({ ...ENTIRELY_BOLD });

    const toggle = item.shadowRoot?.querySelector('.clippy-validation-item__solution-toggle');
    const region = item.shadowRoot?.getElementById(toggle?.getAttribute('aria-controls') ?? '');
    expect(region?.textContent).toContain('alleen voor de woorden of zinnen');
  });

  it('toggles from the keyboard and keeps focus on the toggle', async () => {
    const item = await renderItem({ ...ENTIRELY_BOLD });

    item.shadowRoot?.querySelector<HTMLButtonElement>('.clippy-validation-item__solution-toggle')?.focus();
    await userEvent.keyboard('{Enter}');
    await expect.element(solutionToggle()).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard(' ');
    await expect.element(solutionToggle()).toHaveAttribute('aria-expanded', 'false');

    expect(focusedButtonLabel(item)).toBe('Solution');
  });

  it('leaves focus alone when the card first renders', async () => {
    document.body.innerHTML = '<button id="elsewhere">Elders</button>';
    document.querySelector<HTMLButtonElement>('#elsewhere')?.focus();

    const item = document.createElement('clippy-validation-item');
    Object.assign(item, { ...ENTIRELY_BOLD, severity: 'error' });
    document.body.append(item);
    await item.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(document.activeElement?.id).toBe('elsewhere');
  });

  it('keeps the actions reachable while the solution shows', async () => {
    await renderItem({ corrections: [{ execute: () => {} }], ...ENTIRELY_BOLD });

    await userEvent.click(solutionToggle());

    await expect.element(page.getByRole('button', { name: 'Focus' })).toBeInTheDocument();
  });

  it.each(['Focus', 'Omzetten naar kopniveau 3'])('describes the %s button by the message heading', async (name) => {
    const item = await renderItem({ corrections: [{ execute: () => {}, label: 'Omzetten naar kopniveau 3' }] });
    const heading = item.shadowRoot?.querySelector('h4');

    await vi.waitFor(() => {
      const button = page.getByRole('button', { name }).element() as HTMLButtonElement;
      expect(button.ariaDescribedByElements).toEqual([heading]);
    });
  });

  it('places the link to the criterion between the explanation and the solution', async () => {
    const item = await renderItem({ ...ENTIRELY_BOLD, href: 'https://example.com' });

    const text = messageText(item).replace(/\s+/g, ' ');
    const explanation = text.indexOf('De hele alinea is dikgedrukt.');
    const link = text.indexOf('Extensive explanation');
    const toggle = text.indexOf('Solution');
    expect(explanation).toBeGreaterThanOrEqual(0);
    expect(link).toBeGreaterThan(explanation);
    expect(toggle).toBeGreaterThan(link);
  });

  it('marks the link to the criterion as leaving the editor', async () => {
    const item = await renderItem({ href: 'https://example.com' });

    const link = item.shadowRoot?.querySelector('a[href="https://example.com"]');
    expect(link?.querySelector('clippy-icon')).not.toBeNull();
  });
});

describe('<validation-item> correction', () => {
  it('offers no fix button when there is no correction', async () => {
    const item = await renderItem();

    expect(correctButton(item)).toBeNull();
  });

  it('labels the button "Correct" when the correction does not name one', async () => {
    const item = await renderItem({ corrections: [{ execute: () => {} }] });

    expect(correctButton(item)?.textContent?.trim()).toBe('Correct');
  });

  it('uses the label the correction carries', async () => {
    const item = await renderItem({ corrections: [{ execute: () => {}, label: 'Bewerken' }] });

    expect(correctButton(item)?.textContent?.trim()).toBe('Bewerken');
  });

  it('runs the correction and announces it when the button is clicked', async () => {
    const execute = vi.fn();
    const announced = vi.fn();
    const item = await renderItem({ corrections: [{ execute }] });
    item.addEventListener(CustomEvents.CORRECT_VALIDATION_ISSUE, announced);

    correctButton(item)?.click();

    expect(execute).toHaveBeenCalledOnce();
    expect(announced).toHaveBeenCalledOnce();
  });
});

describe('<validation-item> alternative corrections', () => {
  const renderWithAlternatives = async () => {
    const executes = [vi.fn(), vi.fn(), vi.fn()];
    const item = await renderItem({
      corrections: [
        { execute: executes[0]!, label: 'Cursief verwijderen' },
        { execute: executes[1]!, label: 'Omzetten naar citaat' },
        { execute: executes[2]!, label: 'Omzetten naar intro' },
      ],
    });
    return { executes, item };
  };

  it('offers no menu for a single correction', async () => {
    const item = await renderItem({ corrections: [{ execute: () => {} }] });

    expect(menuToggle(item)).toBeNull();
  });

  it('runs the first correction from the main button', async () => {
    const { executes, item } = await renderWithAlternatives();

    correctButton(item)?.click();

    expect(correctButton(item)?.textContent?.trim()).toBe('Cursief verwijderen');
    expect(executes[0]).toHaveBeenCalledOnce();
    expect(executes[1]).not.toHaveBeenCalled();
  });

  it('groups the main button with an icon-only menu button', async () => {
    const { item } = await renderWithAlternatives();
    const group = item.shadowRoot?.querySelector('clippy-split-button');

    expect(group?.querySelector('clippy-button[slot="start"]')).toBe(correctButton(item));
    expect(menuToggle(item)?.iconOnly).toBe(true);
  });

  it('names the menu button and keeps its menu closed at first', async () => {
    const { item } = await renderWithAlternatives();

    expect(menuToggle(item)?.textContent?.trim()).toBe('More corrections');
    expect(menuToggle(item)?.expanded).toBe(false);
    expect(menuIsOpen(item)).toBe(false);
  });

  it('lists the other corrections as full-width subtle buttons in a popover list', async () => {
    const { item } = await renderWithAlternatives();

    await userEvent.click(menuToggle(item)!);
    const [first] = menuItems(item);

    expect(menuIsOpen(item)).toBe(true);
    expect([...menu(item)!.children].every((child) => child.tagName === 'LI')).toBe(true);
    expect(first?.classList).toContain('nl-button--subtle');
    expect(first?.getBoundingClientRect().width).toBe(menu(item)!.querySelector('li')!.getBoundingClientRect().width);
    expect(getComputedStyle(first!).borderStartStartRadius).toBe('0px');
  });

  it('closes the menu when its button is activated again', async () => {
    const { item } = await renderWithAlternatives();

    await userEvent.click(menuToggle(item)!);
    await userEvent.click(menuToggle(item)!);

    expect(menuIsOpen(item)).toBe(false);
    await waitFor(() => expect(menuToggle(item)?.expanded).toBe(false));
  });

  it('lists the other corrections and focuses the first once opened', async () => {
    const { item } = await renderWithAlternatives();

    await userEvent.click(menuToggle(item)!);

    expect(menuToggle(item)?.expanded).toBe(true);
    expect(menuItems(item).map((menuItem) => menuItem.textContent?.trim())).toEqual([
      'Omzetten naar citaat',
      'Omzetten naar intro',
    ]);
    expect(item.shadowRoot?.activeElement).toBe(menuItems(item)[0]);
  });

  it('moves between the corrections with the arrow keys, wrapping around', async () => {
    const { item } = await renderWithAlternatives();
    await userEvent.click(menuToggle(item)!);

    await userEvent.keyboard('{ArrowDown}');
    expect(item.shadowRoot?.activeElement).toBe(menuItems(item)[1]);

    await userEvent.keyboard('{ArrowDown}');
    expect(item.shadowRoot?.activeElement).toBe(menuItems(item)[0]);

    await userEvent.keyboard('{ArrowUp}');
    expect(item.shadowRoot?.activeElement).toBe(menuItems(item)[1]);
  });

  it('runs the chosen correction, announces it and closes the menu', async () => {
    const { executes, item } = await renderWithAlternatives();
    const announced = vi.fn();
    item.addEventListener(CustomEvents.CORRECT_VALIDATION_ISSUE, announced);
    await userEvent.click(menuToggle(item)!);

    await userEvent.click(menuItems(item)[1]!);

    expect(executes[2]).toHaveBeenCalledOnce();
    expect(executes[0]).not.toHaveBeenCalled();
    expect(announced).toHaveBeenCalledOnce();
    expect(menuIsOpen(item)).toBe(false);
  });

  it('closes on Escape and returns focus to the menu button', async () => {
    const { item } = await renderWithAlternatives();
    await userEvent.click(menuToggle(item)!);

    await userEvent.keyboard('{Escape}');

    await waitFor(() => expect(menuIsOpen(item)).toBe(false));
    expect(item.shadowRoot?.activeElement).toBe(menuToggle(item));
  });
});
