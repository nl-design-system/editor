import type { ClippyButton } from '@nl-design-system-community/clippy-components/clippy-button';
import { localized, msg } from '@lit/localize';
import buttonStyle from '@nl-design-system-candidate/button-css/button.css?inline';
import codeStyle from '@nl-design-system-candidate/code-css/code.css?inline';
import headingStyle from '@nl-design-system-candidate/heading-css/heading.css?inline';
import linkCss from '@nl-design-system-candidate/link-css/link.css?inline';
import paragraphStyle from '@nl-design-system-candidate/paragraph-css/paragraph.css?inline';
import {
  getAlternativeCorrections,
  getPrimaryCorrection,
  type ValidationSeverity,
  type ViolationCorrection,
} from '@nl-design-system-community/clippy-a11y-validator';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import AlertCircleIcon from '@tabler/icons/outline/alert-circle.svg?raw';
import AlertTriangleIcon from '@tabler/icons/outline/alert-triangle.svg?raw';
import ChevronDownIcon from '@tabler/icons/outline/chevron-down.svg?raw';
import ExternalLinkIcon from '@tabler/icons/outline/external-link.svg?raw';
import InfoCircleIcon from '@tabler/icons/outline/info-circle.svg?raw';
import { LitElement, html, nothing, unsafeCSS } from 'lit';
import { property, state } from 'lit/decorators.js';
import { createRef, ref, type Ref } from 'lit/directives/ref.js';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import '@nl-design-system-community/clippy-components/clippy-split-button';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { ValidationInteractionMode } from '@/types/validation';
import { validationInteractionMode } from '@/constants';
import { CustomEvents, type CorrectValidationIssueDetail, type FocusNodeDetail } from '@/events';
import validationListItemStyles from './styles';

const tag = 'clippy-validation-item';

declare global {
  interface HTMLElementTagNameMap {
    [tag]: ValidationItem;
  }
}

const headingId = 'validation-item-header';
const solutionId = 'validation-item-solution';
const resultId = 'validation-item-result';

/**
 * A single accessibility violation card. Displays the severity icon,
 * heading, explanation, a disclosure that expands the solution, and action buttons (Focus, Correct).
 * The `mode` property controls which actions are visible. With more than one correction, the Correct
 * button runs the first and a menu button next to it offers the others.
 *
 * @tag clippy-validation-item
 *
 * @slot solution-html - Optional HTML content rendered as guidance below
 *   the heading, in place of the `explanation` property. Wrap content in a `<p>` element.
 *
 * @fires {CustomEvent<FocusNodeDetail>} FOCUS_NODE - Dispatched when the user clicks "Focus",
 *   carrying `detail.range` so the editor can scroll to the relevant node.
 * @fires {CustomEvent<CorrectValidationIssueDetail>} CORRECT_VALIDATION_ISSUE - Dispatched when the user
 *   clicks "Correct" or picks a correction from the menu, triggering the auto-fix callback.
 *
 * The corrections menu follows the WAI-ARIA menu button pattern: opening it focuses the first
 * correction, Arrow Down / Arrow Up move between them (wrapping), Home / End jump to the first / last,
 * and Escape closes it and returns focus to the menu button.
 *
 * @example
 * ```html
 * <clippy-validation-item
 *   severity="error"
 *   heading="Missing alt text on image"
 *   href="https://wcag.nl/…"
 * ></clippy-validation-item>
 * ```
 */
@localized()
@safeCustomElement(tag)
export class ValidationItem extends LitElement {
  static override readonly styles = [
    unsafeCSS(buttonStyle),
    validationListItemStyles,
    srOnly,
    unsafeCSS(paragraphStyle),
    unsafeCSS(headingStyle),
    unsafeCSS(linkCss),
    // The explanation and solution are HTML: a code element in them carries `nl-code`.
    unsafeCSS(codeStyle),
    srOnly,
  ];

  /**
   * Display context for the item's action buttons.
   * - `list` (default) / `drawer` – Focus and Correct buttons.
   * - `readonly` – no action buttons rendered.
   */
  @property({ type: String }) mode: ValidationInteractionMode = validationInteractionMode.LIST;
  /** The DOM `Range` that this validation issue relates to. */
  @property({ attribute: false }) range?: Range;
  /** Severity level of the validation issue. */
  @property({ type: String }) severity!: ValidationSeverity;
  /** Human-readable heading of the validation issue. */
  @property({ type: String }) heading!: string;
  /** Optional URL linking to a more extensive explanation of the WCAG criterion. */
  @property({ type: String }) href?: string;
  /** What is wrong with the content, as HTML. Ignored when the `solution-html` slot is filled. */
  @property({ type: String }) explanation?: string;
  /** Ways to resolve the issue, each as HTML. */
  @property({ attribute: false }) solutions?: string[];
  /** The fixes offered for this issue, primary first: what to run, and the label of the control that runs it. */
  @property({ attribute: false }) corrections?: ViolationCorrection[];

  /** The result of the correction that moved focus here. It starts the name of the item until focus leaves. */
  @property({ attribute: false }) correctionResult?: string;

  @state() private solutionExpanded = false;

  @state() private correctionsMenuOpen = false;

  /** Identifier of the Clippy hub this issue belongs to, used to scope its events. */
  @property({ attribute: false })
  identifier?: string;

  readonly #listItemRef: Ref<HTMLDivElement> = createRef();
  readonly #headingRef: Ref<HTMLHeadingElement> = createRef();
  readonly #correctionsMenuToggleRef: Ref<ClippyButton> = createRef();
  readonly #correctionsMenuRef: Ref<HTMLUListElement> = createRef();
  #correctionsMenuWasOpen = false;

  override focus(): void {
    this.#listItemRef.value?.focus();
  }

  readonly #describeByHeading = (button?: Element) => {
    const heading = this.#headingRef.value;
    if (button && heading) (button as ClippyButton).describedBy ??= [heading];
  };

  readonly #forgetCorrectionResult = () => {
    this.correctionResult = undefined;
  };

  readonly #focusNode = () => {
    if (!this.range) return;
    this.dispatchEvent(
      new CustomEvent<FocusNodeDetail>(CustomEvents.FOCUS_NODE, {
        bubbles: true,
        composed: true,
        detail: { identifier: this.identifier, range: this.range },
      }),
    );
  };

  readonly #applyFix = (correction: ViolationCorrection) => {
    this.#correctionsMenuRef.value?.hidePopover();
    this.dispatchEvent(
      new CustomEvent<CorrectValidationIssueDetail>(CustomEvents.CORRECT_VALIDATION_ISSUE, {
        bubbles: true,
        composed: true,
        detail: { identifier: this.identifier, result: correction.result },
      }),
    );
    correction.execute();
  };

  /** Pressing the menu button light-dismisses an open menu before its click arrives. */
  readonly #rememberCorrectionsMenuState = () => {
    this.#correctionsMenuWasOpen = this.#correctionsMenuRef.value?.matches(':popover-open') ?? false;
  };

  readonly #toggleCorrectionsMenu = () => {
    const menu = this.#correctionsMenuRef.value;
    const wasOpen = this.#correctionsMenuWasOpen || menu?.matches(':popover-open');
    this.#correctionsMenuWasOpen = false;
    if (wasOpen) {
      menu?.hidePopover();
      return;
    }

    menu?.showPopover();
    this.#correctionsMenuItems()[0]?.focus();
  };

  readonly #syncCorrectionsMenuOpen = (event: ToggleEvent) => {
    this.correctionsMenuOpen = event.newState === 'open';
  };

  readonly #closeCorrectionsMenu = () => {
    this.#correctionsMenuRef.value?.hidePopover();
    this.#correctionsMenuToggleRef.value?.shadowRoot?.querySelector('button')?.focus();
  };

  #correctionsMenuItems(): HTMLButtonElement[] {
    return Array.from(this.#correctionsMenuRef.value?.querySelectorAll<HTMLButtonElement>('button') ?? []);
  }

  readonly #handleCorrectionsMenuKeydown = (event: KeyboardEvent) => {
    const items = this.#correctionsMenuItems();
    const current = items.indexOf(this.shadowRoot?.activeElement as HTMLButtonElement);

    switch (event.key) {
      case 'ArrowDown':
        items[(current + 1) % items.length]?.focus();
        break;
      case 'ArrowUp':
        items[(current - 1 + items.length) % items.length]?.focus();
        break;
      case 'Home':
        items[0]?.focus();
        break;
      case 'End':
        items.at(-1)?.focus();
        break;
      case 'Escape':
        this.#closeCorrectionsMenu();
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  readonly #toggleSolution = () => {
    this.solutionExpanded = !this.solutionExpanded;
  };

  readonly #getAlertIcon = () => {
    switch (this.severity) {
      case 'error':
        return AlertTriangleIcon;
      case 'warning':
        return AlertCircleIcon;
      default:
        return InfoCircleIcon;
    }
  };

  readonly #getSeverityPrefix = () => {
    switch (this.severity) {
      case 'error':
        return msg('Error:');
      case 'warning':
        return msg('Warning:');
      default:
        return msg('Tip:');
    }
  };

  #renderSolutions() {
    const solutions = this.solutions ?? [];
    if (solutions.length <= 1) return unsafeHTML(solutions[0] ?? '');

    return html`<ul class="ams-unordered-list" role="list">
      ${solutions.map((solution) => html`<li class="ams-unordered-list__item">${unsafeHTML(solution)}</li>`)}
    </ul>`;
  }

  #renderBody() {
    const body = this.explanation === undefined ? this.#renderSolutions() : unsafeHTML(this.explanation);
    return html`<slot name="solution-html">${body}</slot>`;
  }

  #renderLinks() {
    if (!this.href) return nothing;

    return html`
      <div class="clippy-validation-item__links">
        <a
          class="nl-link clippy-validation-item__extensive-explanation"
          href="${this.href}"
          target="_blank"
          rel="noreferrer"
          aria-describedby=${headingId}
        >
          ${msg('Extensive explanation')}
          <span class="sr-only">${msg('(opens in a new tab)')}</span>
          <clippy-icon>${unsafeSVG(ExternalLinkIcon)}</clippy-icon>
        </a>
      </div>
    `;
  }

  #renderSolution() {
    if (this.explanation === undefined) return nothing;

    return html`
      <div class="clippy-validation-item__solution">
        <button
          type="button"
          class="nl-button nl-button--subtle clippy-validation-item__solution-toggle"
          aria-expanded=${String(this.solutionExpanded)}
          aria-controls=${solutionId}
          aria-describedby=${headingId}
          @click=${this.#toggleSolution}
        >
          <clippy-icon class="nl-button__icon-start">${unsafeSVG(ChevronDownIcon)}</clippy-icon>
          <span class="nl-button__label">${msg('Solution')}</span>
        </button>
        <div id=${solutionId} ?hidden=${!this.solutionExpanded}>${this.#renderSolutions()}</div>
      </div>
    `;
  }

  #renderCorrectionsMenu(alternatives: ViolationCorrection[]) {
    return html`<ul
      slot="menu"
      popover
      aria-label=${msg('More corrections')}
      @keydown=${this.#handleCorrectionsMenuKeydown}
      @toggle=${this.#syncCorrectionsMenuOpen}
      ${ref(this.#correctionsMenuRef)}
    >
      ${alternatives.map(
        (correction) =>
          html`<li>
            <button
              type="button"
              class="nl-button nl-button--subtle clippy-validation-item__corrections-menu-item"
              @click=${() => this.#applyFix(correction)}
            >
              ${correction.label ?? msg('Correct')}
            </button>
          </li>`,
      )}
    </ul>`;
  }

  #renderCorrectButton(primary: ViolationCorrection, slot?: string) {
    return html`<clippy-button
      slot=${slot ?? nothing}
      purpose="primary"
      @click=${() => this.#applyFix(primary)}
      ${ref(this.#describeByHeading)}
    >
      ${primary.label ?? msg('Correct')}
    </clippy-button>`;
  }

  #renderCorrections() {
    const primary = getPrimaryCorrection(this.corrections);
    const alternatives = getAlternativeCorrections(this.corrections);
    if (!primary) return nothing;
    if (alternatives.length === 0) return this.#renderCorrectButton(primary);

    return html`<clippy-split-button>
      ${this.#renderCorrectButton(primary, 'start')}
      <clippy-button
        slot="end"
        purpose="primary"
        icon-only
        .expanded=${this.correctionsMenuOpen}
        @pointerdown=${this.#rememberCorrectionsMenuState}
        @click=${this.#toggleCorrectionsMenu}
        ${ref(this.#correctionsMenuToggleRef)}
      >
        <clippy-icon slot="iconStart">${unsafeSVG(ChevronDownIcon)}</clippy-icon>
        ${msg('More corrections')}
      </clippy-button>
      ${this.#renderCorrectionsMenu(alternatives)}
    </clippy-split-button>`;
  }

  #renderActions() {
    if (this.mode === validationInteractionMode.READONLY) {
      return nothing;
    }

    return html`
      <div class="clippy-validation-item-actions">
        ${this.#renderCorrections()}
        <clippy-button purpose="secondary" @click=${this.#focusNode} ${ref(this.#describeByHeading)}>
          ${msg('Focus')}
        </clippy-button>
      </div>
    `;
  }

  override render() {
    return html`
      <div
        ${ref(this.#listItemRef)}
        class="clippy-validation-item clippy-validation-item--${this.severity}"
        role="group"
        aria-labelledby="${resultId} ${headingId}"
        tabindex="-1"
        @blur=${this.#forgetCorrectionResult}
      >
        <span id=${resultId} hidden>${this.correctionResult ? `${this.correctionResult}.` : nothing}</span>
        <div class="clippy-validation-item__title">
          <span
            class="clippy-validation-item-severity clippy-validation-item-severity--${this.severity}"
            aria-hidden="true"
          >
            ${unsafeSVG(this.#getAlertIcon())}
          </span>
          <h4 class="nl-heading nl-heading--level-4" id=${headingId} ${ref(this.#headingRef)}>
            <span class="sr-only">${this.#getSeverityPrefix()} </span>${this.heading}
          </h4>
        </div>
        <div class="clippy-validation-item__message">
          ${this.#renderBody()} ${this.#renderLinks()} ${this.#renderSolution()}
        </div>
        <div class="clippy-validation-item__footer">${this.#renderActions()}</div>
      </div>
    `;
  }
}
