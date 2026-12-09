import { localized, msg } from '@lit/localize';
import buttonCss from '@nl-design-system-candidate/button-css/button.css?inline';
import headingStyle from '@nl-design-system-candidate/heading-css/heading.css?inline';
import paragraphStyle from '@nl-design-system-candidate/paragraph-css/paragraph.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import ExternalLinkIcon from '@tabler/icons/outline/external-link.svg?raw';
import separatorStyle from '@utrecht/separator-css/dist/index.css?inline';
import { LitElement, html, nothing, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { map } from 'lit/directives/map.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import '@nl-design-system-community/clippy-components/clippy-card-as-link';
import '@nl-design-system-community/clippy-components/clippy-icon';
import type { ViolationsMap, Violation } from '@/types/validation';
import { CustomEvents, type FocusNodeDetail } from '@/events';
import '@/components/validations/validation-button';
import { localizeHost } from '@/localization';
import { ignores } from '@/utils/ignores';
import { getViolationsByElement } from '@/utils/validations';
import linkListStyles from './styles';

interface LinkEntry {
  element: HTMLAnchorElement;
  href: string;
  text: string;
  violations: Violation[];
}

const tag = 'clippy-link-list';

declare global {
  interface HTMLElementTagNameMap {
    [tag]: LinkList;
  }
}

@localized()
@safeCustomElement(tag)
export class LinkList extends LitElement {
  static override readonly styles = [
    linkListStyles,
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

  /** The violations that mark an entry, pushed by the Drawer. */
  @property({ attribute: false })
  violationsMap?: ViolationsMap;

  get #links(): LinkEntry[] {
    const root = this.htmlDocument;
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href]'))
      .filter((element) => !ignores(element, this.ignores))
      .map((element) => ({
        element,
        href: element.getAttribute('href') ?? '',
        text: element.textContent ?? '',
        violations: getViolationsByElement(this.violationsMap, element),
      }));
  }

  #scrollToLink(element: HTMLAnchorElement) {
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

  override render() {
    const links = this.#links;

    return html`
      <h3 class="nl-heading nl-heading--level-3">${msg('Links')}</h3>
      <p class="nl-paragraph">
        ${msg('This view shows all links in the document. Check that links to different destinations have unique and descriptive link texts. This prevents confusion, especially for screen reader users who ask for a list of links.')}
      </p>
      <a
        class="nl-button nl-button--secondary"
        href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/"
        target="_blank"
        rel="noreferrer"
      >
        <span class="nl-button__label"
          >${msg('Guidelines for accessible link texts')}
          <span class="sr-only">${msg('(opens in a new tab)')}</span></span
        >
        <clippy-icon class="nl-button__icon-end">${unsafeSVG(ExternalLinkIcon)}</clippy-icon>
      </a>
      <hr class="utrecht-separator clippy-link-list__separator" />
      <h4 class="nl-heading nl-heading--level-4">${msg('List of links')}</h4>
      ${
        links.length > 0
          ? html`
              <p id="clippy-link-list-hint" class="sr-only">${msg('Go to a link in the text editor')}</p>
              <ol class="clippy-link-list__list" role="list">
                ${map(links, ({ element, href, text, violations }) => {
                  const [highest] = violations;
                  const itemClasses = {
                    [`clippy-link-list__item--${highest?.severity}`]: Boolean(highest),
                    'clippy-link-list__item': true,
                  };
                  return html`
                    <li>
                      <clippy-card-as-link class=${classMap(itemClasses)} variant="list-item">
                        <span slot="header" class="clippy-link-list__text">${text.trim() || msg('(empty)')}</span>
                        <a
                          slot="link"
                          href="#"
                          aria-describedby="clippy-link-list-hint"
                          @click=${(e: Event) => {
                            e.preventDefault();
                            this.#scrollToLink(element);
                          }}
                          >${text.trim() || msg('(empty)')}</a
                        >
                        ${
                          href
                            ? html`<span slot="body" class="clippy-link-list__href" title=${href}>${href}</span>`
                            : ''
                        }
                        ${
                          violations.length > 0
                            ? html`<clippy-validation-button
                                slot="footer"
                                .violations=${violations}
                                .identifier=${this.identifier}
                              ></clippy-validation-button>`
                            : nothing
                        }
                      </clippy-card-as-link>
                    </li>
                  `;
                })}
              </ol>
            `
          : html` <p class="nl-paragraph clippy-link-list__empty">${msg('No links found in this document.')}</p> `
      }
    `;
  }
}
