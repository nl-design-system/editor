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
import FloatNoneIcon from '@tabler/icons/outline/float-none.svg?raw';
import FloatRightIcon from '@tabler/icons/outline/float-right.svg?raw';
import { NodeSelection } from '@tiptap/pm/state';
import { html, LitElement, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { createRef, type Ref, ref } from 'lit/directives/ref.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { ImageAlignment } from '@/extensions/ResizableImage';
import { editor } from '@/decorators/TipTapDecorator';
import { CustomEvents } from '@/events';
import { isMacOS } from '@/utils/isMacOS';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import bubbleMenuStyles from './styles';

const supportsFocusgroup = (): boolean => 'focusGroup' in HTMLElement.prototype;

type ImageLayout = 'break' | ImageAlignment;

const wrapLayouts: ImageLayout[] = ['break', 'float-start', 'float-end'];
const breakLayouts: ImageLayout[] = ['start', 'center', 'end'];

const isFloating = (alignment: ImageAlignment | null) => alignment === 'float-start' || alignment === 'float-end';

const isPressed = (layout: ImageLayout, alignment: ImageAlignment | null): boolean => {
  if (layout === 'break') return !isFloating(alignment);
  if (layout === 'start') return alignment === null || alignment === 'start';
  return layout === alignment;
};

const alignmentIcons: Record<ImageLayout, string> = {
  break: FloatNoneIcon,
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

  #getAlignmentLabel(alignment: ImageLayout): string {
    const labels: Record<ImageLayout, string> = {
      break: msg('Break text'),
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

    if (supportsFocusgroup()) return;

    const group = (this.shadowRoot?.activeElement as HTMLElement | null)?.closest('[role="group"]');
    const buttons = [...(group?.querySelectorAll('clippy-button') ?? [])];
    const current = buttons.indexOf(this.shadowRoot?.activeElement as ClippyButton);
    const last = buttons.length - 1;
    const targets: Record<string, number> = {
      ArrowLeft: current === 0 ? last : current - 1,
      ArrowRight: current === last ? 0 : current + 1,
      End: last,
      Home: 0,
    };
    const target = targets[event.key];
    if (current === -1 || target === undefined) return;

    event.preventDefault();
    buttons[target].buttonElement.focus();
  };

  #setAlignment(layout: ImageLayout): void {
    if (!this.editor) return;

    const current: ImageAlignment | null = this.editor.getAttributes('image')['alignment'] ?? null;
    if (layout === 'break' && !isFloating(current)) return;
    if (breakLayouts.includes(layout) && isFloating(current)) return;

    const alignment = layout === 'break' ? null : layout;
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

  #renderGroup(label: string, layouts: ImageLayout[], alignment: ImageAlignment | null, disabled = false) {
    return html`
      <div class="bubble-menu__group" role="group" aria-label=${label} focusgroup="toolbar inline wrap">
        ${layouts.map(
          (layout) => html`
            <clippy-button
              .pressed=${isPressed(layout, alignment)}
              .disabled=${disabled}
              @click="${() => this.#setAlignment(layout)}"
              ${layout === 'break' ? ref(this.#focusNode) : nothing}
              toggle
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(alignmentIcons[layout])}</clippy-icon>
              ${this.#getAlignmentLabel(layout)}
            </clippy-button>
          `,
        )}
      </div>
    `;
  }

  #renderToolbar() {
    const attrs = this.editor!.getAttributes('image');
    const alignment: ImageAlignment | null = attrs['alignment'] ?? null;

    return html`
      <div
        class="bubble-menu"
        role="toolbar"
        aria-label=${msg('Image alignment options')}
        aria-keyshortcuts=${isMacOS() ? 'Meta+F9' : 'Control+F9'}
        @keydown=${this.#onKeydown}
      >
        ${this.#renderGroup(msg('Text wrapping'), wrapLayouts, alignment)}
        ${this.#renderGroup(msg('Alignment'), breakLayouts, alignment, isFloating(alignment))}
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
