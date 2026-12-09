import { waitFor } from '@testing-library/dom';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { page } from 'vitest/browser';
import { CustomEvents, type FocusNodeDetail } from '@/events';
import { initializeLocale } from '@/localization';
import type { LanguageChanges } from './index';
import './index';

async function setupWithContent(contentHtml: string): Promise<{ langChanges: LanguageChanges }> {
  const root = document.body.appendChild(document.createElement('div'));
  root.innerHTML = contentHtml;
  const langChanges = document.body.appendChild(document.createElement('clippy-language-changes'));
  langChanges.htmlDocument = root;

  await waitFor(() => expect(langChanges.shadowRoot?.querySelector('h3')).not.toBeNull());

  await initializeLocale();
  await langChanges.updateComplete;

  return { langChanges };
}

const itemsOf = (langChanges: LanguageChanges) => [...langChanges.shadowRoot!.querySelectorAll('clippy-card-as-link')];
const firstItem = (langChanges: LanguageChanges) => langChanges.shadowRoot!.querySelector('clippy-card-as-link')!;
const linkOf = (item: Element) => item.querySelector<HTMLAnchorElement>('a[slot="link"]')!;
const quoteOf = (item: Element) => item.querySelector('q[slot="header"]')!;
const labelOf = (item: Element) => linkOf(item).textContent?.trim();
const descriptionOf = (item: Element) => item.querySelector('[slot="body"]')?.textContent?.trim();

describe('<clippy-language-changes>', () => {
  beforeEach(() => {
    document.documentElement.lang = 'nl';
  });

  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('lang');
  });

  describe('empty state', () => {
    it('shows the empty-state message when the document contains no lang-annotated blocks', async () => {
      const { langChanges } = await setupWithContent('<h1>Titel</h1><p>Gewone paragraaf zonder taalkenmerk.</p>');

      await waitFor(() =>
        expect(langChanges.shadowRoot?.querySelector('.clippy-language-changes__empty')).not.toBeNull(),
      );
      expect(langChanges.shadowRoot?.querySelector('.clippy-language-changes__empty')?.textContent?.trim()).toContain(
        'Geen taalwisselingen gevonden in dit document.',
      );
    });

    it('does not render any list items in the empty state', async () => {
      const { langChanges } = await setupWithContent('<h1>Titel</h1>');

      await waitFor(() =>
        expect(langChanges.shadowRoot?.querySelectorAll('.clippy-language-changes__item').length).toBe(0),
      );
    });
  });

  describe('language entries', () => {
    it('leaves out language changes inside an ignored element', async () => {
      const { langChanges } = await setupWithContent(
        '<p lang="en">English.</p><div data-clippy-ignore><p lang="fr">Français.</p></div>',
      );
      langChanges.ignores = '[data-clippy-ignore]';
      await langChanges.updateComplete;

      expect(langChanges.shadowRoot?.querySelectorAll('.clippy-language-changes__item').length).toBe(1);
    });

    it('renders one list item for a single language change', async () => {
      const { langChanges } = await setupWithContent('<h1>Titel</h1><p lang="en">English paragraph.</p>');

      await waitFor(() =>
        expect(langChanges.shadowRoot?.querySelectorAll('.clippy-language-changes__item').length).toBe(1),
      );
    });

    it('renders one list item per language change when multiple blocks have different langs', async () => {
      const { langChanges } = await setupWithContent(
        '<h1>Titel</h1><p lang="en">English.</p><p lang="fr">Français.</p>',
      );

      await waitFor(() =>
        expect(langChanges.shadowRoot?.querySelectorAll('.clippy-language-changes__item').length).toBe(2),
      );
    });

    it('renders list items in document order', async () => {
      const { langChanges } = await setupWithContent(
        '<h1>Titel</h1><p lang="en">English.</p><p lang="de">Deutsch.</p><p lang="fr">Français.</p>',
      );

      await waitFor(() => expect(itemsOf(langChanges).map((item) => linkOf(item).lang)).toEqual(['en', 'de', 'fr']));
    });

    it('does not emit a duplicate entry when consecutive blocks share the same language', async () => {
      const { langChanges } = await setupWithContent(
        '<h1>Titel</h1><p lang="en">First English.</p><p lang="en">Second English.</p>',
      );

      // Only one change: ambient lang → 'en'. The second 'en' block is skipped.
      await waitFor(() =>
        expect(langChanges.shadowRoot?.querySelectorAll('.clippy-language-changes__item').length).toBe(1),
      );
    });
  });

  describe('document language', () => {
    const headings = (langChanges: LanguageChanges) => [...langChanges.shadowRoot!.querySelectorAll('h4')];
    const textUnder = (heading: Element) => heading.nextElementSibling?.textContent?.trim();

    it('shows the document language under its own heading, before the list of language changes', async () => {
      const { langChanges } = await setupWithContent('<p lang="en">Hello</p>');

      const [documentLanguage, list] = headings(langChanges);
      expect(documentLanguage).toHaveTextContent('Documenttaal');
      expect(textUnder(documentLanguage)).toBe('Nederlands');
      expect(list).toHaveTextContent('Lijst van taalwisselingen');
      expect(list.compareDocumentPosition(firstItem(langChanges)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('shows the document language and the list heading when there are no language changes', async () => {
      const { langChanges } = await setupWithContent('<p>Alleen Nederlands</p>');

      const [documentLanguage, list] = headings(langChanges);
      expect(textUnder(documentLanguage)).toBe('Nederlands');
      expect(textUnder(list)).toBe('Geen taalwisselingen gevonden in dit document.');
    });

    it('says when the document has no language', async () => {
      document.documentElement.removeAttribute('lang');
      const { langChanges } = await setupWithContent('<p>Tekst</p>');

      expect(textUnder(headings(langChanges)[0])).toBe('Niet ingesteld');
    });
  });

  describe('description', () => {
    it('describes a language change by the name of its language', async () => {
      const { langChanges } = await setupWithContent('<p lang="de">Deutsch.</p>');

      expect(descriptionOf(firstItem(langChanges))).toBe('Taal: Duits');
    });

    it('shows the language code when it has no name', async () => {
      const { langChanges } = await setupWithContent('<p lang="123">Onbekend.</p>');

      expect(descriptionOf(firstItem(langChanges))).toBe('Taal: 123');
    });

    it('adds the direction when it differs from the direction of the document', async () => {
      const { langChanges } = await setupWithContent('<p lang="ar" dir="rtl">هذه الفقرة</p><p lang="de">Deutsch.</p>');

      expect(itemsOf(langChanges).map(descriptionOf)).toEqual(['Taal: Arabisch, richting: rtl', 'Taal: Duits']);
    });

    it('spells out a right-to-left direction in an abbreviation', async () => {
      const { langChanges } = await setupWithContent('<p lang="ar" dir="rtl">هذه الفقرة</p>');

      const abbr = firstItem(langChanges).querySelector('[slot="body"] abbr');
      expect(abbr).toHaveTextContent('rtl');
      expect(abbr).toHaveAttribute('title', 'Rechts naar links');
    });

    it('spells out a left-to-right direction in an abbreviation', async () => {
      const { langChanges } = await setupWithContent('<p lang="en" dir="ltr">English.</p>');
      langChanges.htmlDocument!.dir = 'rtl';
      langChanges.requestUpdate();
      await langChanges.updateComplete;

      const abbr = firstItem(langChanges).querySelector('[slot="body"] abbr');
      expect(abbr).toHaveTextContent('ltr');
      expect(abbr).toHaveAttribute('title', 'Links naar rechts');
    });

    it('says when a language change goes back to the document language', async () => {
      const { langChanges } = await setupWithContent('<p lang="en">English.</p><p lang="nl">Terug.</p>');

      expect(descriptionOf(itemsOf(langChanges)[1])).toBe('Taal: Nederlands (documenttaal)');
    });
  });

  describe('passage text', () => {
    it('shows the full text of the passage, also when it is long', async () => {
      const longText = 'This text is definitely longer than twenty characters, and it is not cut off.';
      const { langChanges } = await setupWithContent(`<h1>Titel</h1><p lang="en">${longText}</p>`);

      expect(labelOf(firstItem(langChanges))).toBe(longText);
      expect(quoteOf(firstItem(langChanges)).textContent?.trim()).toBe(longText);
    });

    it('shows "(leeg)" in the document language when the language-annotated block is empty', async () => {
      const { langChanges } = await setupWithContent('<h1>Titel</h1><p lang="en"></p>');

      expect(labelOf(firstItem(langChanges))).toBe('(leeg)');
      expect(linkOf(firstItem(langChanges))).not.toHaveAttribute('lang');
      expect(quoteOf(firstItem(langChanges))).not.toHaveAttribute('lang');
    });

    it('shows each language change as a quote, named by its text in the language of the passage', async () => {
      const { langChanges } = await setupWithContent('<p lang="en">This paragraph is in English.</p>');

      const link = page.getByRole('link', { name: 'This paragraph is in English.' });
      await expect.element(link).toHaveAttribute('lang', 'en');
      expect(quoteOf(firstItem(langChanges))).toHaveAttribute('lang', 'en');
      expect(quoteOf(firstItem(langChanges)).textContent?.trim()).toBe('This paragraph is in English.');
    });

    it('describes each link, only for screen readers, as going to a language change in the text editor', async () => {
      const { langChanges } = await setupWithContent('<p lang="en">Hello</p><p lang="de">Hallo</p>');

      for (const item of itemsOf(langChanges)) {
        await expect
          .element(page.elementLocator(linkOf(item)))
          .toHaveAccessibleDescription('Ga naar taalwisseling in de tekstbewerker');
      }
      await expect.element(page.getByRole('list')).not.toHaveAttribute('aria-describedby');
      expect(langChanges.shadowRoot!.getElementById('clippy-language-changes-hint')).toHaveClass('sr-only');
    });

    it('gives the quote the direction of the passage', async () => {
      const { langChanges } = await setupWithContent(
        '<p lang="de">Dieser Absatz ist auf Deutsch.</p><p lang="ar" dir="rtl">هذه الفقرة باللغة العربية.</p>',
      );

      const [german, arabic] = itemsOf(langChanges);
      expect(quoteOf(german)).toHaveAttribute('dir', 'auto');
      expect(quoteOf(arabic)).toHaveAttribute('dir', 'rtl');
    });
  });

  describe('guideline', () => {
    it('has a heading and a link to the guidelines in a new tab', async () => {
      await setupWithContent('<p lang="en">Hello</p>');

      await expect.element(page.getByRole('heading', { name: 'Taalwisselingen', level: 3 })).toBeVisible();
      await expect.element(page.getByText(/Dit overzicht toont de taal van het document/)).toBeVisible();
      const link = page.getByRole('link', {
        name: 'Richtlijnen voor het instellen van de juiste taal (opent in een nieuw tabblad)',
        exact: true,
      });
      await expect
        .element(link)
        .toHaveAttribute('href', 'https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/taal/');
      await expect.element(link).toHaveAttribute('target', '_blank');
    });
  });

  describe('interactivity', () => {
    it('asks to focus the clicked language change, like a Focus button', async () => {
      const { langChanges } = await setupWithContent('<p>Intro</p><p lang="en">Hello</p>');
      langChanges.identifier = 'editor';
      await langChanges.updateComplete;
      const details: FocusNodeDetail[] = [];
      const record = (event: Event) => details.push((event as CustomEvent<FocusNodeDetail>).detail);
      globalThis.addEventListener(CustomEvents.FOCUS_NODE, record);

      linkOf(firstItem(langChanges)).click();

      globalThis.removeEventListener(CustomEvents.FOCUS_NODE, record);
      expect(details).toHaveLength(1);
      expect(details[0].identifier).toBe('editor');
      expect(details[0].range.startContainer).toBe(langChanges.htmlDocument!.querySelector('[lang="en"]'));
      expect(details[0].range.startOffset).toBe(0);
    });
  });
});
