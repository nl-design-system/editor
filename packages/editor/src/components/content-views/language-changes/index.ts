import { localized, msg, str } from '@lit/localize';
import buttonCss from '@nl-design-system-candidate/button-css/button.css?inline';
import headingStyle from '@nl-design-system-candidate/heading-css/heading.css?inline';
import paragraphStyle from '@nl-design-system-candidate/paragraph-css/paragraph.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import ExternalLinkIcon from '@tabler/icons/outline/external-link.svg?raw';
import separatorStyle from '@utrecht/separator-css/dist/index.css?inline';
import { LitElement, html, nothing, unsafeCSS, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { map } from 'lit/directives/map.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import '@nl-design-system-community/clippy-components/clippy-card-as-link';
import '@nl-design-system-community/clippy-components/clippy-icon';
import { CustomEvents, type FocusNodeDetail } from '@/events';
import { localizeHost } from '@/localization';
import { findNearestAncestorAttribute } from '@/utils/domTraverser';
import { ignores } from '@/utils/ignores';
import languageChangesStyles from './styles';

interface LanguageChangeEntry {
  direction?: string;
  element: Element;
  isDocumentLanguage: boolean;
  lang: string;
  text: string;
}

const tag = 'clippy-language-changes';

declare global {
  interface HTMLElementTagNameMap {
    [tag]: LanguageChanges;
  }
}

@localized()
@safeCustomElement(tag)
export class LanguageChanges extends LitElement {
  static override readonly styles = [
    languageChangesStyles,
    srOnly,
    unsafeCSS(paragraphStyle),
    unsafeCSS(separatorStyle),
    unsafeCSS(buttonCss),
    unsafeCSS(headingStyle),
  ];

  /** The validated element to read, pushed by the Drawer. */
  @property({ attribute: false })
  htmlDocument?: HTMLElement;

  /** Identifier of the Clippy hub, used to scope the focus event. */
  @property({ attribute: false })
  identifier?: string;

  @property({ attribute: false })
  ignores?: string;

  override connectedCallback() {
    super.connectedCallback();
    localizeHost(this);
  }

  #resolveDocLang(): string | null {
    return findNearestAncestorAttribute(this.htmlDocument ?? null, 'lang');
  }

  get #languageChanges(): LanguageChangeEntry[] {
    const root = this.htmlDocument;
    if (!root) return [];
    const entries: LanguageChangeEntry[] = [];

    const docLang = this.#resolveDocLang();
    const docDirection = getComputedStyle(root).direction;
    let prevLang: string = docLang ?? '';

    // Walk all elements that carry a lang attribute in document order.
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (node: Node) => {
        if (ignores(node as Element, this.ignores)) return NodeFilter.FILTER_REJECT;
        return (node as Element).hasAttribute('lang') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      },
    });

    let node = walker.nextNode() as Element | null;
    while (node) {
      const lang = node.getAttribute('lang') ?? '';
      if (lang !== prevLang) {
        const direction = getComputedStyle(node).direction;
        entries.push({
          direction: direction === docDirection ? undefined : direction,
          element: node,
          isDocumentLanguage: docLang !== null && lang === docLang,
          lang,
          text: node.textContent ?? '',
        });
        prevLang = lang;
      }
      node = walker.nextNode() as Element | null;
    }

    return entries;
  }

  #scrollToNode(element: Element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const range = document.createRange();
    range.selectNodeContents(element);
    this.dispatchEvent(
      new CustomEvent<FocusNodeDetail>(CustomEvents.FOCUS_NODE, {
        bubbles: true,
        composed: true,
        detail: { identifier: this.identifier, range },
      }),
    );
  }

  #label({ text }: LanguageChangeEntry): string {
    return text || msg('(empty)');
  }

  #directionAbbr(direction: string): TemplateResult {
    const title = direction === 'rtl' ? msg('Right to left') : msg('Left to right');
    return html`<abbr title=${title}>${direction}</abbr>`;
  }

  #languageName(lang: string): string {
    try {
      return new Intl.DisplayNames(this.lang, { type: 'language' }).of(lang) ?? lang;
    } catch {
      return lang;
    }
  }

  #describe({ direction, isDocumentLanguage, lang }: LanguageChangeEntry): TemplateResult | string {
    const language = this.#languageName(lang);
    const description = direction
      ? msg(html`Language: ${language}, direction: ${this.#directionAbbr(direction)}`)
      : msg(str`Language: ${language}`);
    return isDocumentLanguage ? html`${description} ${msg('(document language)')}` : description;
  }

  override render() {
    const entries = this.#languageChanges;
    const documentLanguage = this.#resolveDocLang();

    return html`
      <h3 class="nl-heading nl-heading--level-3">${msg('Language changes')}</h3>
      <p class="nl-paragraph">
        ${msg(
          'This view shows the language of the document and every part of the text in another language. Give text in another language than the document that language, so screen readers pronounce it correctly and translation tools recognise it.',
        )}
      </p>
      <a
        class="nl-button nl-button--secondary"
        href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/taal/"
        target="_blank"
        rel="noreferrer"
      >
        <span class="nl-button__label"
          >${msg('Guidelines for setting the right language')}
          <span class="sr-only">${msg('(opens in a new tab)')}</span></span
        >
        <clippy-icon class="nl-button__icon-end">${unsafeSVG(ExternalLinkIcon)}</clippy-icon>
      </a>
      <hr class="utrecht-separator clippy-language-changes__separator" />
      <h4 class="nl-heading nl-heading--level-4">${msg('Document language')}</h4>
      <p class="nl-paragraph">${documentLanguage ? this.#languageName(documentLanguage) : msg('Not set')}</p>
      <h4 class="nl-heading nl-heading--level-4">${msg('List of language changes')}</h4>
      ${
        entries.length > 0
          ? html`
              <p id="clippy-language-changes-hint" class="sr-only">
                ${msg('Go to a language change in the text editor')}
              </p>
              <ol class="clippy-language-changes__list" role="list">
                ${map(entries, (entry) => {
                  const { element, lang, text } = entry;
                  const label = this.#label(entry);
                  const labelLang = text ? lang : nothing;
                  return html`
                    <li>
                      <clippy-card-as-link class="clippy-language-changes__item" variant="list-item">
                        <q
                          slot="header"
                          class="clippy-language-changes__quote"
                          lang=${labelLang}
                          dir=${text ? (element.getAttribute('dir') ?? 'auto') : nothing}
                        >
                          ${label}
                        </q>
                        <a
                          slot="link"
                          href="#"
                          aria-describedby="clippy-language-changes-hint"
                          lang=${labelLang}
                          @click=${(e: Event) => {
                            e.preventDefault();
                            this.#scrollToNode(element);
                          }}
                          >${label}</a
                        >
                        <span slot="body" class="clippy-language-changes__description">${this.#describe(entry)}</span>
                      </clippy-card-as-link>
                    </li>
                  `;
                })}
              </ol>
            `
          : html`
              <p class="nl-paragraph clippy-language-changes__empty">
                ${msg('No language changes found in this document.')}
              </p>
            `
      }
    `;
  }
}
