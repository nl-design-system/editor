import type { ClippyButton } from '@nl-design-system-community/clippy-components/clippy-button';
import type { Editor } from '@tiptap/core';
import { localized, msg, str } from '@lit/localize';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import AlignCenterIcon from '@tabler/icons/outline/align-center.svg?raw';
import AlignLeftIcon from '@tabler/icons/outline/align-left.svg?raw';
import AlignRightIcon from '@tabler/icons/outline/align-right.svg?raw';
import EditIcon from '@tabler/icons/outline/edit.svg?raw';
import FloatLeftIcon from '@tabler/icons/outline/float-left.svg?raw';
import FloatRightIcon from '@tabler/icons/outline/float-right.svg?raw';
import { NodeSelection } from '@tiptap/pm/state';
import { html, LitElement, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { createRef, type Ref, ref } from 'lit/directives/ref.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { editor } from '@/decorators/TipTapDecorator';
import { CustomEvents } from '@/events';
import { type ImageAlignment, imageAlignments } from '@/extensions/ResizableImage';
import { isMacOS } from '@/utils/isMacOS';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import bubbleMenuStyles from './styles';

const alignmentIcons: Record<ImageAlignment, string> = {
  center: AlignCenterIcon,
  end: AlignRightIcon,
  'float-end': FloatRightIcon,
  'float-start': FloatLeftIcon,
  start: AlignLeftIcon,
};

@localized()
@safeCustomElement('clippy-bubble-menu')
export class ImageBubbleMenu extends LitElement {
  @editor()
  editor: Editor | undefined;

  readonly #focusNode: Ref<HTMLButtonElement> = createRef();

  @state()
  visible = false;

  static override readonly styles = [bubbleMenuStyles, srOnly];

  readonly #focusFirstElement = () => {
    const { value } = this.#focusNode;
    value?.shadowRoot?.querySelector('button')?.focus();
  };

  override firstUpdated(): void {
    globalThis.addEventListener(CustomEvents.FOCUS_BUBBLE_MENU, this.#focusFirstElement);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    globalThis.removeEventListener(CustomEvents.FOCUS_BUBBLE_MENU, this.#focusFirstElement);
  }

  #getAlignmentLabel(alignment: ImageAlignment): string {
    const labels: Record<ImageAlignment, string> = {
      center: msg('Center'),
      end: msg('Align right'),
      'float-end': msg('Wrap text, image on the right'),
      'float-start': msg('Wrap text, image on the left'),
      start: msg('Align left'),
    };
    return labels[alignment];
  }

  readonly #onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.editor?.commands.focus();
      return;
    }

    const buttons = [...(this.shadowRoot?.querySelectorAll('clippy-button') ?? [])];
    const current = buttons.indexOf(this.shadowRoot?.activeElement as ClippyButton);
    const last = buttons.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      End: last,
      Home: 0,
    };
    const target = targets[event.key];
    if (current === -1 || target === undefined) return;

    event.preventDefault();
    buttons[target].buttonElement.focus();
  };

  #setAlignment(alignment: ImageAlignment): void {
    if (!this.editor) return;

    this.editor.chain().focus().updateAttributes('image', { alignment }).run();
  }

  readonly #editImage = () => {
    const selection = (this.editor?.state.selection as NodeSelection) || null;
    if (!selection) return;
    const { alt, src } = selection.node.attrs;
    globalThis.dispatchEvent(
      new CustomEvent(CustomEvents.OPEN_IMAGE_DIALOG, {
        bubbles: true,
        composed: true,
        detail: {
          files: [
            {
              alt,
              type: '',
              url: src,
            },
          ],
          position: selection.$anchor.pos,
          replace: true,
        },
      }),
    );
  };

  #renderToolbar() {
    const attrs = this.editor!.getAttributes('image');
    const activeAlignment: ImageAlignment = attrs['alignment'] ?? 'start';

    return html`
      <div
        class="bubble-menu"
        role="toolbar"
        aria-label=${msg('Image alignment options')}
        aria-keyshortcuts=${isMacOS() ? 'Meta+F9' : 'Control+F9'}
        @keydown=${this.#onKeydown}
      >
        ${imageAlignments.map(
          (alignment, index) => html`
            <clippy-button
              .pressed=${activeAlignment === alignment}
              @click="${() => this.#setAlignment(alignment)}"
              ${index === 0 ? ref(this.#focusNode) : nothing}
              toggle
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(alignmentIcons[alignment])}</clippy-icon>
              ${this.#getAlignmentLabel(alignment)}
            </clippy-button>
          `,
        )}
        <clippy-button @click=${this.#editImage} icon-only size="small" purpose="subtle">
          <clippy-icon slot="iconStart">${unsafeSVG(EditIcon)}</clippy-icon>
          ${msg('Edit image')}
        </clippy-button>
      </div>
    `;
  }

  override render() {
    if (!this.editor) return nothing;

    const isImageSelected = this.editor.isActive('image');
    const shortcut = isMacOS() ? 'Command + F9' : 'Control + F9';

    return html`
      <div class="sr-only" aria-live="polite">
        ${isImageSelected ? msg(str`Image selected. Press ${shortcut} for the image options.`) : nothing}
      </div>
      ${isImageSelected ? this.#renderToolbar() : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'clippy-bubble-menu': ImageBubbleMenu;
  }
}
