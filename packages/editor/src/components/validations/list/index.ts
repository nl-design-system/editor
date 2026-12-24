import type { ValidationSeverity } from '@nl-design-system-community/clippy-a11y-validator';
import { localized, msg, str } from '@lit/localize';
import paragraphStyle from '@nl-design-system-candidate/paragraph-css/paragraph.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import { html, LitElement, nothing, unsafeCSS, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import '@/components/validations/validation-item';
import { keyed } from 'lit/directives/keyed.js';
import { map } from 'lit/directives/map.js';
import type { ValidationItem } from '@/components/validations/validation-item';
import type { ViolationsMap } from '@/types/validation';
import { CustomEvents, type CorrectValidationIssueEvent, type FocusValidationItemInListEvent } from '@/events';
import { rangesEqual } from '@/utils/ranges';
import listStyles from './styles';

const tag = 'clippy-validations-list';

declare global {
  interface HTMLElementTagNameMap {
    [tag]: ValidationsList;
  }
}

/**
 * Renders the current accessibility validations as a list of
 * `<clippy-validation-item>` elements, optionally filtered by severity or a
 * focused validation group. Listens to the global
 * `CustomEvents.FOCUS_VALIDATION_ITEM_IN_LIST` event to scroll and focus the
 * matching item. Once a correction is applied and the violations are updated, it
 * moves focus to the next item, whose name then starts with the result.
 *
 * @tag clippy-validations-list
 *
 * @example
 * ```html
 * <clippy-validations-list></clippy-validations-list>
 * ```
 */
@localized()
@safeCustomElement(tag)
export class ValidationsList extends LitElement {
  static override readonly styles = [listStyles, unsafeCSS(paragraphStyle), srOnly];

  /** The violations to list, pushed by the Drawer. */
  @property({ attribute: false })
  violationsMap?: ViolationsMap;

  /** Identifier of the Clippy hub, passed on to every item. */
  @property({ attribute: false })
  identifier?: string;

  /** Optional severity filter. When set, only items of this severity are rendered. */
  @property({ type: String }) severity: ValidationSeverity | null = null;

  /**
   * Optional focused-group filter. When set, only validations whose range is in
   * this list are rendered (used to show a single clicked validation and any
   * that overlap it). Takes precedence over {@link severity}.
   */
  @property({ attribute: false }) focusedValidationGroup: Range[] | null = null;

  /** The correction whose effect the next violations show. */
  #correction?: { index: number; result?: string };

  #result?: string;

  #listKey = 0;

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener(CustomEvents.CORRECT_VALIDATION_ISSUE, this.#rememberCorrection);
    globalThis.addEventListener(CustomEvents.FOCUS_VALIDATION_ITEM_IN_LIST, this.#handleFocusValidationItem);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener(CustomEvents.CORRECT_VALIDATION_ISSUE, this.#rememberCorrection);
    globalThis.removeEventListener(CustomEvents.FOCUS_VALIDATION_ITEM_IN_LIST, this.#handleFocusValidationItem);
  }

  get #items(): ValidationItem[] {
    return [...(this.shadowRoot?.querySelectorAll('clippy-validation-item') ?? [])];
  }

  readonly #rememberCorrection = (event: Event) => {
    const item = event.composedPath()[0] as ValidationItem;
    const { result } = (event as CorrectValidationIssueEvent).detail;
    this.#correction = { index: this.#items.indexOf(item), result };
  };

  override willUpdate(changed: PropertyValues<this>) {
    if (!changed.has('violationsMap')) return;
    this.#result = this.#correction?.result;
    if (!this.#correction) return;
    // The next item takes the place of the corrected one.
    const nextIndex = this.#correction.index;
    this.#correction = undefined;
    // Focus has left the list when the correction opened a dialog, or when the user moved on.
    if (!this.matches(':focus-within')) return;
    // Renders new items, as a screen reader stays on a button that is reused for the next message.
    this.#listKey++;
    this.updateComplete.then(() => this.#focusItemAt(nextIndex)).catch(console.error);
  }

  /** Focuses the item at `index`, the last item when there are fewer, or the message that there are none. */
  async #focusItemAt(index: number): Promise<void> {
    const item = this.#items[index] ?? this.#items.at(-1);
    if (!item) {
      this.shadowRoot?.querySelector<HTMLElement>('.clippy-validations-list__empty')?.focus();
      return;
    }
    item.correctionResult = this.#result;
    await item.updateComplete;
    item.focus();
  }

  readonly #handleFocusValidationItem = (event: Event) => {
    const { range } = (event as FocusValidationItemInListEvent).detail;

    const match = this.#items.find((item) => item.range === range);
    if (match) {
      match.scrollIntoView({ behavior: 'smooth', block: 'center' });
      match.focus();
    }
  };

  override render() {
    const violations = this.violationsMap;
    const entries = [...(violations?.entries() ?? [])].filter(([range, { severity }]) => {
      if (this.focusedValidationGroup)
        return this.focusedValidationGroup.some((focused) => rangesEqual(focused, range));
      return !this.severity || severity === this.severity;
    });

    if (entries.length === 0) {
      const emptyMessage = msg(str`No validation issues found`);
      return html`<p class="nl-paragraph clippy-validations-list__empty" tabindex="-1">
        ${this.#result ? html`<span class="sr-only">${this.#result}. </span>` : nothing}${emptyMessage}
      </p>`;
    }

    return html`${keyed(
      this.#listKey,
      html`
        <ul class="clippy-validations-list" role="list">
          ${map(entries, ([, { corrections, messages, range, severity }]) => {
            const { explanation, href, solutions, title: heading } = messages;
            return html`
              <li class="clippy-validations-list__item">
                <clippy-validation-item
                  .identifier=${this.identifier}
                  .range=${range}
                  .severity=${severity}
                  .heading=${heading}
                  .explanation=${explanation}
                  .solutions=${solutions}
                  .href=${href}
                  .corrections=${corrections}
                ></clippy-validation-item>
              </li>
            `;
          })}
        </ul>
      `,
    )}`;
  }
}
