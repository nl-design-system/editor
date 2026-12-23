import { localized, msg, str } from '@lit/localize';
import buttonCss from '@nl-design-system-candidate/button-css/button.css?inline';
import numberBadgeStyles from '@nl-design-system-candidate/number-badge-css/number-badge.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import AccessibleIcon from '@tabler/icons/outline/accessible.svg?raw';
import AlertTriangleIcon from '@tabler/icons/outline/alert-triangle.svg?raw';
import ChevronDownIcon from '@tabler/icons/outline/chevron-down.svg?raw';
import LanguageIcon from '@tabler/icons/outline/language.svg?raw';
import LinkIcon from '@tabler/icons/outline/link.svg?raw';
import ListTreeIcon from '@tabler/icons/outline/list-tree.svg?raw';
import { LitElement, html, nothing, unsafeCSS, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import type { ViolationsMap } from '@/types/validation';
import { CustomEvents, type DocumentOverviewMode, type OpenDocumentOverviewDetail } from '@/events';
import { localizeHost } from '@/localization';
import notificationsStyles from './styles';

const tag = 'clippy-accessibility-notifications';

export const FLOATING_POSITIONS = ['top-right', 'bottom-right'] as const;

export type FloatingPosition = (typeof FLOATING_POSITIONS)[number];

export const DEFAULT_FLOATING_POSITION: FloatingPosition = 'bottom-right';

export const isFloatingPosition = (value: unknown): value is FloatingPosition =>
  FLOATING_POSITIONS.includes(value as FloatingPosition);

declare global {
  interface HTMLElementTagNameMap {
    [tag]: AccessibilityNotifications;
  }
}

/**
 * Toolbar trigger that opens the document overview via a global
 * {@link CustomEvents.OPEN_DOCUMENT_OVERVIEW} event; a badge reflects the
 * validation count from the violations a Clippy hub pushes.
 *
 * @tag clippy-accessibility-notifications
 */
const triggerLabel = (size: number): string => {
  if (size === 0) return msg('Show accessibility notifications');
  if (size === 1) return msg('Show 1 accessibility notification');
  return msg(str`Show ${size} accessibility notifications`);
};

@localized()
@safeCustomElement(tag)
export class AccessibilityNotifications extends LitElement {
  static override readonly styles = [notificationsStyles, unsafeCSS(numberBadgeStyles), unsafeCSS(buttonCss), srOnly];

  /** The violations whose count the badge shows, pushed by a Clippy hub. */
  @property({ attribute: false })
  violationsMap?: ViolationsMap;

  /** Identifier of the Clippy hub, matching the identifier of the drawer it opens. */
  @property({ attribute: false })
  identifier?: string;

  /** Float the trigger over the page, for hosts that give it no place of its own. */
  @property({ reflect: true, type: Boolean })
  floating = false;

  /** The screen corner a floating trigger sits in. */
  @property({ attribute: 'floating-position', reflect: true })
  floatingPosition: FloatingPosition = DEFAULT_FLOATING_POSITION;

  /**
   * Disables the trigger and closes any open panel.
   */
  @property({ reflect: true, type: Boolean })
  disabled = false;

  @state() private _expanded = false;

  override updated(changed: PropertyValues): void {
    super.updated(changed);
    if (changed.has('disabled') && this.disabled) {
      this._expanded = false;
    }
  }

  readonly #togglePanel = () => {
    if (this.disabled) return;
    this._expanded = !this._expanded;
  };

  readonly #openOverview = (mode: DocumentOverviewMode = 'validations') => {
    this._expanded = false;
    globalThis.dispatchEvent(
      new CustomEvent<OpenDocumentOverviewDetail>(CustomEvents.OPEN_DOCUMENT_OVERVIEW, {
        detail: { identifier: this.identifier, mode },
      }),
    );
  };

  readonly #handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') this._expanded = false;
  };

  readonly #handleFocusout = ({ relatedTarget }: FocusEvent) => {
    if (relatedTarget instanceof Node && !relatedTarget.contains(this)) this._expanded = false;
  };

  override connectedCallback() {
    super.connectedCallback();
    localizeHost(this);
    this.addEventListener('keydown', this.#handleKeydown);
    this.addEventListener('focusout', this.#handleFocusout);
  }

  override disconnectedCallback() {
    this.removeEventListener('keydown', this.#handleKeydown);
    this.removeEventListener('focusout', this.#handleFocusout);
    super.disconnectedCallback();
  }

  /** Focus the notifications trigger button. */
  override focus() {
    this.shadowRoot?.querySelector('clippy-button')?.shadowRoot?.querySelector('button')?.focus();
  }

  override render() {
    const { size = 0 } = this.violationsMap ?? {};
    return html`
      <span data-toolbar-item="accessibility-notifications" class="clippy-accessibility-notifications">
        <clippy-button
          @click=${this.#togglePanel}
          .expanded=${this._expanded}
          .disabled=${this.disabled}
          icon-only
          size="small"
          purpose="subtle"
        >
          <clippy-icon slot="iconStart">${unsafeSVG(AccessibleIcon)}</clippy-icon>
          ${triggerLabel(size)}
          <clippy-icon slot="iconEnd">${unsafeSVG(ChevronDownIcon)}</clippy-icon>
        </clippy-button>
        ${size > 0 ? html`<span class="clippy-accessibility-notifications__dot-badge" aria-hidden="true"></span>` : nothing}
        ${
          this._expanded
            ? html`
                <div class="clippy-accessibility-notifications__panel">
                  <div class="clippy-accessibility-notifications__group" role="group" aria-labelledby="validations">
                    <span class="clippy-accessibility-notifications__group-label" id="validations">
                      ${msg('Validations', { id: 'accessibility-notifications-validations' })}
                    </span>
                    <button class="nl-button nl-button--subtle" @click=${() => this.#openOverview()}>
                      <clippy-icon class="nl-button__icon-start">${unsafeSVG(AlertTriangleIcon)}</clippy-icon>
                      ${msg('Errors, warnings and tips')}
                      ${size > 0 ? html`<span class="nl-number-badge">${size}</span>` : nothing}
                    </button>
                  </div>
                  <div
                    class="clippy-accessibility-notifications__group"
                    role="group"
                    aria-labelledby="document-overviews"
                  >
                    <span class="clippy-accessibility-notifications__group-label" id="document-overviews">
                      ${msg('Document overviews')}
                    </span>
                    <button class="nl-button nl-button--subtle" @click=${() => this.#openOverview('heading-structure')}>
                      <clippy-icon class="nl-button__icon-start">${unsafeSVG(ListTreeIcon)}</clippy-icon>
                      ${msg('Heading structure')}
                    </button>
                    <button class="nl-button nl-button--subtle" @click=${() => this.#openOverview('link-list')}>
                      <clippy-icon class="nl-button__icon-start">${unsafeSVG(LinkIcon)}</clippy-icon>
                      ${msg('Links')}
                    </button>
                    <button class="nl-button nl-button--subtle" @click=${() => this.#openOverview('language-changes')}>
                      <clippy-icon class="nl-button__icon-start">${unsafeSVG(LanguageIcon)}</clippy-icon>
                      ${msg('Language changes')}
                    </button>
                  </div>
                </div>
              `
            : nothing
        }
      </span>
      <div class="sr-only" aria-live=${size > 0 ? 'polite' : 'off'}>
        ${msg(str`Total ${size} accessibility notifications found.`)}
      </div>
    `;
  }
}
