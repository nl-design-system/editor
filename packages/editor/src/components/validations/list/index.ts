import type { ValidationSeverity } from '@nl-design-system-community/clippy-a11y-validator';
import { localized, msg, str } from '@lit/localize';
import paragraphStyle from '@nl-design-system-candidate/paragraph-css/paragraph.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import { html, LitElement, nothing, unsafeCSS, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import '@/components/validations/correction-result';
import '@/components/validations/validation-item';
import { keyed } from 'lit/directives/keyed.js';
import { map } from 'lit/directives/map.js';
import type { ValidationItem } from '@/components/validations/validation-item';
import type { ViolationsMap } from '@/types/validation';
import {
  CustomEvents,
  type CorrectValidationIssueEvent,
  type FocusValidationItemInListEvent,
  type ValidationsDrawerToggleEvent,
} from '@/events';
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
 * shows the result in the place of the corrected item and moves focus there, or to
 * the next item when the correction has no result.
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
  static override readonly styles = [listStyles, unsafeCSS(paragraphStyle)];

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
  #pendingCorrection?: { index: number; result?: string };

  /** Shown before the item at `index`. */
  @state() private shownResult?: { index: number; text: string };

  #listKey = 0;

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener(CustomEvents.CORRECT_VALIDATION_ISSUE, this.#rememberCorrection);
    globalThis.addEventListener(CustomEvents.FOCUS_VALIDATION_ITEM_IN_LIST, this.#handleFocusValidationItem);
    globalThis.addEventListener(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, this.#handleDrawerToggle);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener(CustomEvents.CORRECT_VALIDATION_ISSUE, this.#rememberCorrection);
    globalThis.removeEventListener(CustomEvents.FOCUS_VALIDATION_ITEM_IN_LIST, this.#handleFocusValidationItem);
    globalThis.removeEventListener(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, this.#handleDrawerToggle);
  }

  get #items(): ValidationItem[] {
    return [...(this.shadowRoot?.querySelectorAll('clippy-validation-item') ?? [])];
  }

  readonly #rememberCorrection = (event: Event) => {
    const item = event.composedPath()[0] as ValidationItem;
    const { result } = (event as CorrectValidationIssueEvent).detail;
    this.#pendingCorrection = { index: this.#items.indexOf(item), result };
  };

  get #resultCard() {
    return this.shadowRoot?.querySelector('clippy-correction-result');
  }

  override willUpdate(changed: PropertyValues<this>) {
    const filterChanged = changed.has('severity') || changed.has('focusedValidationGroup');
    if (filterChanged) this.#discardResults();
    if (changed.has('violationsMap')) this.#processNewViolations();
  }

  #processNewViolations(): void {
    if (!this.#pendingCorrection) {
      // A later edit may have undone the correction.
      if (!this.#resultCard?.matches(':focus-within')) this.shownResult = undefined;
      return;
    }
    // The next item takes the place of the corrected one.
    const { index, result } = this.#pendingCorrection;
    this.#pendingCorrection = undefined;
    this.shownResult = result ? { index, text: result } : undefined;
    // Focus has left the list when the correction opened a dialog, or when the user moved on.
    if (!this.matches(':focus-within')) return;
    // Renders new items, as a screen reader stays on a button that is reused for the next message.
    this.#listKey++;
    this.updateComplete.then(() => this.#focusCardAt(index)).catch(console.error);
  }

  #discardResults(): void {
    this.#pendingCorrection = undefined;
    this.shownResult = undefined;
  }

  /** Focuses the result, else the item at `index` or the last one, else the message that there are none. */
  async #focusCardAt(index: number): Promise<void> {
    const card = this.#resultCard ?? this.#items[index] ?? this.#items.at(-1);
    if (!card) {
      this.shadowRoot?.querySelector<HTMLElement>('.clippy-validations-list__empty')?.focus();
      return;
    }
    await card.updateComplete;
    card.focus();
  }

  readonly #closeResult = async () => {
    const index = this.shownResult?.index ?? 0;
    this.shownResult = undefined;
    await this.updateComplete;
    await this.#focusCardAt(index);
  };

  readonly #handleDrawerToggle = (event: Event) => {
    const { identifier, open } = (event as ValidationsDrawerToggleEvent).detail;
    if (!open && identifier === this.identifier) this.#discardResults();
  };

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

    const resultIndex = Math.min(this.shownResult?.index ?? 0, entries.length);

    return html`${keyed(
      this.#listKey,
      html`
        <ul class="clippy-validations-list" role="list" ?hidden=${entries.length === 0 && !this.shownResult}>
          ${map(entries, ([, { corrections, messages, range, severity }], index) => {
            const { explanation, href, solutions, title: heading } = messages;
            return html`
              ${index === resultIndex ? this.#renderResult() : nothing}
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
          ${resultIndex === entries.length ? this.#renderResult() : nothing}
        </ul>
      `,
    )}
    ${
      entries.length === 0
        ? html`<p class="nl-paragraph clippy-validations-list__empty" tabindex="-1">
            ${msg(str`No validation issues found`)}
          </p>`
        : nothing
    }`;
  }

  #renderResult() {
    if (!this.shownResult) return nothing;
    return html`<li class="clippy-validations-list__item">
      <clippy-correction-result .result=${this.shownResult.text} @close=${this.#closeResult}></clippy-correction-result>
    </li>`;
  }
}
