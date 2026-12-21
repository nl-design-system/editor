import type { Editor } from '@tiptap/core';
import { localized, msg } from '@lit/localize';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import AlignCenterIcon from '@tabler/icons/outline/align-center.svg?raw';
import AlignLeftJustifiedIcon from '@tabler/icons/outline/align-left-justified.svg?raw';
import AlignLeftIcon from '@tabler/icons/outline/align-left.svg?raw';
import AlignRightIcon from '@tabler/icons/outline/align-right.svg?raw';
import ChevronDownIcon from '@tabler/icons/outline/chevron-down.svg?raw';
import '@nl-design-system-community/clippy-components/clippy-toggletip';
import { html, LitElement } from 'lit';
import { state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { editor } from '@/decorators/TipTapDecorator';
import toolbarTextAlignStyles from './styles';

const tag = 'clippy-toolbar-text-align';

const alignments = ['left', 'center', 'right', 'justify'] as const;

type Alignment = (typeof alignments)[number];

declare global {
  interface HTMLElementTagNameMap {
    [tag]: ToolbarTextAlign;
  }
}

const iconMap: Record<Alignment, string> = {
  center: AlignCenterIcon,
  justify: AlignLeftJustifiedIcon,
  left: AlignLeftIcon,
  right: AlignRightIcon,
};

@localized()
@safeCustomElement(tag)
export class ToolbarTextAlign extends LitElement {
  @editor()
  editor?: Editor;

  static override readonly styles = [toolbarTextAlignStyles];

  @state()
  private open = false;

  #getAlignmentLabel(alignment: Alignment): string {
    const labels: Record<Alignment, string> = {
      center: msg('Center'),
      justify: msg('Justify'),
      left: msg('Align left'),
      right: msg('Align right'),
    };
    return labels[alignment];
  }

  #toggleBubbleMenu(): void {
    this.open = !this.open;
  }

  #closeMenu(): void {
    this.open = false;
  }

  #setAlignment(alignment: Alignment): void {
    this.editor?.chain().focus().toggleTextAlign(alignment).run();
    this.#closeMenu();
  }

  #getActiveAlignment(): Alignment {
    return alignments.find((alignment) => this.editor?.isActive({ textAlign: alignment })) || 'left';
  }

  #handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.open) {
      this.#closeMenu();
      this.shadowRoot?.querySelector('clippy-button')?.shadowRoot?.querySelector('button')?.focus();
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('keydown', this.#handleKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this.#handleKeydown);
  }

  override render() {
    const activeAlignment = this.#getActiveAlignment();

    return html`
      <clippy-toggletip>
        <clippy-button
          class="clippy-toolbar-text-align__trigger"
          @click=${this.#toggleBubbleMenu}
          .expanded=${this.open}
          size="small"
          purpose="subtle"
          icon-only
        >
          <clippy-icon slot="iconStart">${unsafeSVG(iconMap[activeAlignment])}</clippy-icon>
          ${msg('Text alignment')}: ${this.#getAlignmentLabel(activeAlignment)}
          <clippy-icon slot="iconEnd" class="clippy-icon__dropdown">${unsafeSVG(ChevronDownIcon)}</clippy-icon>
        </clippy-button>
        <span slot="content">${msg('Text alignment')}: ${this.#getAlignmentLabel(activeAlignment)}</span>
      </clippy-toggletip>

      ${
        this.open
          ? html`
              <div role="group" aria-label=${msg('Text alignment')} class="clippy-toolbar-text-align__menu">
                ${alignments.map(
                  (alignment) => html`
                    <clippy-button
                      @click=${() => this.#setAlignment(alignment)}
                      .pressed=${activeAlignment === alignment}
                      size="small"
                      purpose="secondary"
                      toggle
                      icon-only
                    >
                      <clippy-icon slot="iconStart">${unsafeSVG(iconMap[alignment])}</clippy-icon>
                      ${this.#getAlignmentLabel(alignment)}
                    </clippy-button>
                  `,
                )}
              </div>
            `
          : null
      }
    `;
  }
}
