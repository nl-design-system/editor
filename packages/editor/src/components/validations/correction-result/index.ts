import { localized, msg } from '@lit/localize';
import headingStyle from '@nl-design-system-candidate/heading-css/heading.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import CircleCheckIcon from '@tabler/icons/outline/circle-check.svg?raw';
import CloseIcon from '@tabler/icons/outline/x.svg?raw';
import { html, LitElement, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import correctionResultStyles from './styles';

const tag = 'clippy-correction-result';

declare global {
  interface HTMLElementTagNameMap {
    [tag]: CorrectionResult;
  }
}

const headingId = 'correction-result-heading';

/**
 * A card that tells what a correction changed. It takes focus, so a screen reader reads it out.
 *
 * @tag clippy-correction-result
 *
 * @fires {Event} close - When the user clicks the close button. The host removes the card.
 */
@localized()
@safeCustomElement(tag)
export class CorrectionResult extends LitElement {
  static override readonly styles = [correctionResultStyles, unsafeCSS(headingStyle)];

  /** What the correction changed, such as "Heading changed to heading level 3". */
  @property({ type: String }) result = '';

  override focus(): void {
    this.shadowRoot?.querySelector<HTMLElement>('[role="group"]')?.focus();
  }

  readonly #close = () => {
    this.dispatchEvent(new Event('close'));
  };

  override render() {
    return html`
      <div class="clippy-correction-result" role="group" aria-labelledby=${headingId} tabindex="-1">
        <clippy-icon class="clippy-correction-result__icon">${unsafeSVG(CircleCheckIcon)}</clippy-icon>
        <h4 class="nl-heading nl-heading--level-4" id=${headingId}>${this.result}</h4>
        <clippy-button class="clippy-correction-result__close-button" icon-only purpose="subtle" @click=${this.#close}>
          <clippy-icon slot="iconStart">${unsafeSVG(CloseIcon)}</clippy-icon>
          ${msg('Close message')}
        </clippy-button>
      </div>
    `;
  }
}
