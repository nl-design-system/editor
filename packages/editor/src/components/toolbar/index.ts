import type { Editor } from '@tiptap/core';
import type { TemplateResult } from 'lit';
import { localized, msg } from '@lit/localize';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import ArrowBackUpIcon from '@tabler/icons/outline/arrow-back-up.svg?raw';
import './shortcuts-dialog';
import './toolbar-accessibility-notifications';
import ArrowForwardUpIcon from '@tabler/icons/outline/arrow-forward-up.svg?raw';
import BoldIcon from '@tabler/icons/outline/bold.svg?raw';
import CodeIcon from '@tabler/icons/outline/code.svg?raw';
import IconHighlight from '@tabler/icons/outline/highlight.svg?raw';
import ItalicIcon from '@tabler/icons/outline/italic.svg?raw';
import KeyboardIcon from '@tabler/icons/outline/keyboard.svg?raw';
import ListDetailsIcon from '@tabler/icons/outline/list-details.svg?raw';
import OrderedListIcon from '@tabler/icons/outline/list-numbers.svg?raw';
import BulletListIcon from '@tabler/icons/outline/list.svg?raw';
import SeparatorIcon from '@tabler/icons/outline/separator.svg?raw';
import StrikethroughIcon from '@tabler/icons/outline/strikethrough.svg?raw';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import '@nl-design-system-community/clippy-components/clippy-toggletip';
import SubscriptIcon from '@tabler/icons/outline/subscript.svg?raw';
import SuperscriptIcon from '@tabler/icons/outline/superscript.svg?raw';
import './toolbar-format-select';
import './toolbar-language-select';
import './toolbar-text-align';
import TableIcon from '@tabler/icons/outline/table.svg?raw';
import IconTextDirectionLtr from '@tabler/icons/outline/text-direction-ltr.svg?raw';
import IconTextDirectionRtl from '@tabler/icons/outline/text-direction-rtl.svg?raw';
import UnderlineIcon from '@tabler/icons/outline/underline.svg?raw';
import { LitElement, html, nothing } from 'lit';
import { property, query } from 'lit/decorators.js';
import { createRef, type Ref } from 'lit/directives/ref.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { editor } from '@/decorators/TipTapDecorator';
import { CustomEvents } from '@/events';
import './toolbar-image';
import './toolbar-link';
import { isMacOS } from '@/utils/isMacOS';
import type { AccessibilityNotifications } from './toolbar-accessibility-notifications';
import toolbarStyles from './styles';
import { type ToolbarConfig, type ToolbarItem, defaultToolbarConfig } from './toolbar-config';
import { isDefaultDir } from './toolbar-language-select/languages';

const tag = 'clippy-toolbar';

const formatShortcut = (...keys: string[]) => {
  const mod = isMacOS() ? 'Cmd' : 'Control';
  return keys.map((key) => (key === 'Mod' ? mod : key)).join(' + ');
};

declare global {
  interface HTMLElementTagNameMap {
    [tag]: Toolbar;
  }
}

/**
 * The editor toolbar component. Renders a configurable set of formatting controls
 * grouped into logical sections, plus the accessibility-notifications trigger
 * ({@link AccessibilityNotifications}). Takes the TipTap editor instance as its
 * `editor` property and passes it on to its controls.
 *
 * @tag clippy-toolbar
 *
 * @example
 * ```html
 * <clippy-toolbar .config=${myToolbarConfig}></clippy-toolbar>
 * ```
 */
@localized()
@safeCustomElement('clippy-toolbar')
export class Toolbar extends LitElement {
  readonly #dialogRef: Ref<HTMLDialogElement> = createRef();
  readonly #focusNode: Ref<HTMLButtonElement> = createRef();

  /**
   * Ordered list of toolbar item groups. Each group is an array of
   * {@link ToolbarItem} identifiers. Defaults to {@link defaultToolbarConfig}.
   */
  @property({ type: Array })
  config: ToolbarConfig = defaultToolbarConfig;

  /** @internal TipTap editor instance injected via {@link editor} decorator. */
  @editor()
  editor: Editor | undefined;

  /** @internal */
  @query('clippy-accessibility-notifications')
  readonly trigger!: AccessibilityNotifications | null;

  readonly #toggleOpenShortcuts = () => {
    const { value } = this.#dialogRef;
    if (this.#dialogRef.value?.open) {
      value?.close();
    } else {
      value?.showModal();
    }
  };

  readonly #onToolbarFocus = () => {
    const { value } = this.#focusNode;
    value?.shadowRoot?.querySelector('button')?.focus();
  };

  readonly #toggleTextDirection = (dir: string) => {
    const nodeTypeName = this.editor?.state.selection.$anchor.node().type.name;

    if (!nodeTypeName) {
      return;
    }

    const isActive = this.editor?.isActive(nodeTypeName, { dir });
    const newValue = isActive ? null : dir;

    this.editor?.chain().focus().updateAttributes(nodeTypeName, { dir: newValue }).run();
  };

  override connectedCallback() {
    globalThis.addEventListener(CustomEvents.FOCUS_TOOLBAR, this.#onToolbarFocus);
    super.connectedCallback();
  }

  override disconnectedCallback() {
    globalThis.removeEventListener(CustomEvents.FOCUS_TOOLBAR, this.#onToolbarFocus);
    super.disconnectedCallback();
  }

  #getCurrentLanguage(): string | null {
    return this.editor?.state.selection.$anchor.node().attrs['lang'];
  }

  #getCurrentTextDirection(): string | null {
    return this.editor?.state.selection.$anchor.node().attrs['dir'];
  }

  readonly #isOddTextDirection = () => {
    const lang = this.#getCurrentLanguage();
    const dir = this.#getCurrentTextDirection();
    if (!lang && !dir) {
      return false;
    }
    return !isDefaultDir(lang ?? '', dir ?? '');
  };

  get #itemRenderers(): Map<ToolbarItem, () => TemplateResult | typeof nothing> {
    return new Map<ToolbarItem, () => TemplateResult | typeof nothing>([
      [
        'format-select',
        () =>
          html`<clippy-format-select data-toolbar-item="format-select" .editor=${this.editor}></clippy-format-select>`,
      ],
      [
        'language-select',
        () =>
          html`<clippy-language-select
            data-toolbar-item="language-select"
            matchTextDirection
            .editor=${this.editor}
          ></clippy-language-select>`,
      ],
      [
        'bold',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="bold"
              toggle
              .pressed=${this.editor?.isActive('bold') ?? false}
              @click=${() => this.editor?.chain().focus().toggleBold().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(BoldIcon)}</clippy-icon>
              ${msg('Bold')}
            </clippy-button>
            <div slot="content">
              ${msg('Bold')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'B')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'italic',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="italic"
              toggle
              .pressed=${this.editor?.isActive('italic') ?? false}
              @click=${() => this.editor?.chain().focus().toggleItalic().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(ItalicIcon)}</clippy-icon>
              ${msg('Italic')}
            </clippy-button>
            <div slot="content">
              ${msg('Italic')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'I')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'underline',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="underline"
              toggle
              .pressed=${this.editor?.isActive('underline') ?? false}
              @click=${() => this.editor?.chain().focus().toggleUnderline().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(UnderlineIcon)}</clippy-icon>
              ${msg('Underline')}
            </clippy-button>
            <div slot="content">
              ${msg('Underline')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'U')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'strike',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="strike"
              toggle
              .pressed=${this.editor?.isActive('strike') ?? false}
              @click=${() => this.editor?.chain().focus().toggleStrike().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(StrikethroughIcon)}</clippy-icon>
              ${msg('Strike')}
            </clippy-button>
            <div slot="content">
              ${msg('Strike')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'Shift', 'S')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'code',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="code"
              toggle
              .pressed=${this.editor?.isActive('code') ?? false}
              @click=${() => this.editor?.chain().focus().toggleCode().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(CodeIcon)}</clippy-icon>
              ${msg('Code')}
            </clippy-button>
            <div slot="content">
              ${msg('Code')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'E')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'highlight',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="highlight"
              toggle
              .pressed=${this.editor?.isActive('highlight') ?? false}
              @click=${() => this.editor?.chain().focus().toggleHighlight().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(IconHighlight)}</clippy-icon>
              ${msg('Highlight')}
            </clippy-button>
            <div slot="content">
              ${msg('Highlight')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'Shift', 'H')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'superscript',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="superscript"
              .pressed=${this.editor?.isActive('superscript') ?? false}
              toggle
              @click=${() => this.editor?.chain().focus().toggleSuperscript().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(SuperscriptIcon)}</clippy-icon>
              ${msg('Superscript')}
            </clippy-button>
            <div slot="content">
              ${msg('Superscript')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', '.')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'subscript',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="subscript"
              .pressed=${this.editor?.isActive('subscript') ?? false}
              toggle
              @click=${() => this.editor?.chain().focus().toggleSubscript().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(SubscriptIcon)}</clippy-icon>
              ${msg('Subscript')}
            </clippy-button>
            <div slot="content">
              ${msg('Subscript')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', ',')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'undo',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="undo"
              ?disabled=${!((!this.editor?.isDestroyed && this.editor?.can().undo()) ?? false)}
              @click=${() => this.editor?.commands.undo()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(ArrowBackUpIcon)}</clippy-icon>
              ${msg('Undo')}
            </clippy-button>
            <div slot="content">
              ${msg('Undo')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'Z')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'redo',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="redo"
              ?disabled=${!((!this.editor?.isDestroyed && this.editor?.can().redo()) ?? false)}
              @click=${() => this.editor?.commands.redo()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(ArrowForwardUpIcon)}</clippy-icon>
              ${msg('Redo')}
            </clippy-button>
            <div slot="content">
              ${msg('Redo')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'Shift', 'Z')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'ordered-list',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="ordered-list"
              toggle
              .pressed=${this.editor?.isActive('orderedList') ?? false}
              @click=${() => {
                this.editor?.chain().focus().toggleOrderedList().run();
              }}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(OrderedListIcon)}</clippy-icon>
              ${msg('Numbered list')}
            </clippy-button>
            <div slot="content">
              ${msg('Numbered list')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'Shift', '7')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'bullet-list',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="bullet-list"
              toggle
              .pressed=${this.editor?.isActive('bulletList') ?? false}
              @click=${() => this.editor?.chain().focus().toggleBulletList().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(BulletListIcon)}</clippy-icon>
              ${msg('Unordered list')}
            </clippy-button>
            <div slot="content">
              ${msg('Unordered list')}
              <span class="clippy-toolbar__shortcut">(<kbd>${formatShortcut('Mod', 'Shift', '8')}</kbd>)</span>
            </div>
          </clippy-toggletip>
        `,
      ],
      [
        'definition-list',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="definition-list"
              toggle
              .pressed=${this.editor?.isActive('definitionList') ?? false}
              @click=${() => this.editor?.chain().focus().insertDefinitionList().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(ListDetailsIcon)}</clippy-icon>
              ${msg('Definition list')}
            </clippy-button>
            <span slot="content">${msg('Definition list')}</span>
          </clippy-toggletip>
        `,
      ],
      [
        'insert-table',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="insert-table"
              @click=${() => this.editor?.chain().focus().insertTable({ cols: 3, rows: 2, withHeaderRow: true }).run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(TableIcon)}</clippy-icon>
              ${msg('Insert table')}
            </clippy-button>
            <span slot="content">${msg('Insert table')}</span>
          </clippy-toggletip>
        `,
      ],
      [
        'text-align',
        () =>
          html`<clippy-toolbar-text-align
            data-toolbar-item="text-align"
            .editor=${this.editor}
          ></clippy-toolbar-text-align>`,
      ],
      ['link', () => html`<clippy-toolbar-link data-toolbar-item="link" .editor=${this.editor}></clippy-toolbar-link>`],
      [
        'image-upload',
        () =>
          html`<clippy-toolbar-image data-toolbar-item="image-upload" .editor=${this.editor}></clippy-toolbar-image>`,
      ],
      [
        'horizontal-rule',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="horizontal-rule"
              @click=${() => this.editor?.chain().focus().setHorizontalRule().run()}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(SeparatorIcon)}</clippy-icon>
              ${msg('Horizontal rule')}
            </clippy-button>
            <span slot="content">${msg('Horizontal rule')}</span>
          </clippy-toggletip>
        `,
      ],
      [
        'text-direction-ltr',
        () => html`
          <clippy-toggletip ?hidden=${!this.#isOddTextDirection()}>
            <clippy-button
              data-toolbar-item="text-direction-ltr"
              toggle
              .pressed=${
                this.editor?.isActive(this.editor?.state.selection.$anchor.node().type.name, { dir: 'ltr' }) ?? false
              }
              @click=${() => this.#toggleTextDirection('rtl')}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(IconTextDirectionLtr)}</clippy-icon>
              ${msg('Left to right')}
            </clippy-button>
            <span slot="content">${msg('Left to right')}</span>
          </clippy-toggletip>
        `,
      ],
      [
        'text-direction-rtl',
        () => html`
          <clippy-toggletip ?hidden=${!this.#isOddTextDirection()}>
            <clippy-button
              data-toolbar-item="text-direction-rtl"
              toggle
              .pressed=${
                this.editor?.isActive(this.editor?.state.selection.$anchor.node().type.name, { dir: 'rtl' }) ?? false
              }
              @click=${() => this.#toggleTextDirection('rtl')}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(IconTextDirectionRtl)}</clippy-icon>
              ${msg('Right to left')}
            </clippy-button>
            <span slot="content">${msg('Right to left')}</span>
          </clippy-toggletip>
        `,
      ],
      [
        'keyboard-shortcuts',
        () => html`
          <clippy-toggletip>
            <clippy-button
              data-toolbar-item="keyboard-shortcuts"
              .pressed=${this.#dialogRef.value?.open ?? false}
              @click=${this.#toggleOpenShortcuts}
              icon-only
              size="small"
              purpose="subtle"
            >
              <clippy-icon slot="iconStart">${unsafeSVG(KeyboardIcon)}</clippy-icon>
              ${msg('Keyboard shortcuts')}
            </clippy-button>
            <span slot="content">${msg('Keyboard shortcuts')}</span>
          </clippy-toggletip>
        `,
      ],
    ]);
  }

  static override readonly styles = toolbarStyles;

  override render() {
    const renderers = this.#itemRenderers;
    const config = this.config ?? defaultToolbarConfig;
    const visibleGroups = config.filter((group) => group.some((id) => renderers.has(id)));
    return html`
      <div class="clippy-toolbar__wrapper" role="toolbar" aria-label=${msg('Text editor toolbar')}>
        <div class="clippy-toolbar__start">
          ${visibleGroups.map(
            (group) => html`
              <div class="clippy-toolbar__group" role="group" focusgroup="toolbar inline">
                ${group.map((itemId) => {
                  const renderer = renderers.get(itemId);
                  return renderer ? renderer() : nothing;
                })}
              </div>
            `,
          )}
        </div>
        <div class="clippy-toolbar__end" role="group">
          <clippy-accessibility-notifications></clippy-accessibility-notifications>
        </div>
      </div>
      <clippy-shortcuts .dialogRef=${this.#dialogRef}></clippy-shortcuts>
    `;
  }
}
