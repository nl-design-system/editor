import type { Editor } from '@tiptap/core';
import { localized, msg, str } from '@lit/localize';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import srOnly from '@nl-design-system-community/clippy-components/lib/sr-only';
import PilcrowIcon from '@tabler/icons/outline/pilcrow.svg?raw';
import { html, LitElement } from 'lit';
import '@nl-design-system-community/clippy-components/clippy-combobox';
import { property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { HEADING_LEVELS } from '@/constants';
import { editor } from '@/decorators/TipTapDecorator';
import toolbarFormatSelectStyles from './styles';

const tag = 'clippy-format-select';

declare global {
  interface HTMLElementTagNameMap {
    [tag]: FormatSelect;
  }
}

export interface SelectOption {
  label: string;
  value: string;
}

@localized()
@safeCustomElement(tag)
export class FormatSelect extends LitElement {
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) readOnly = false;
  static override readonly styles = [toolbarFormatSelectStyles, srOnly];

  @editor()
  editor: Editor | undefined;

  #isFormatActive(name: string, attributes?: Record<'level', number>): boolean {
    return this.editor?.isActive(name, attributes) ?? false;
  }

  readonly #handleTextFormatChange = (event: Event) => {
    const { value } = event.target as HTMLSelectElement;

    if (!value || !this.editor) return;

    const chain = this.editor.chain().focus();

    const formatCommands: Record<string, () => typeof chain> = {
      blockquote: () => chain.toggleBlockquote(),
      codeBlock: () => chain.setCodeBlock(),
      h1: () => chain.toggleHeading({ level: 1 }),
      h2: () => chain.toggleHeading({ level: 2 }),
      h3: () => chain.toggleHeading({ level: 3 }),
      h4: () => chain.toggleHeading({ level: 4 }),
      h5: () => chain.toggleHeading({ level: 5 }),
      h6: () => chain.toggleHeading({ level: 6 }),
      paragraph: () => chain.setParagraph(),
    };
    formatCommands[value]().run();
  };

  @state()
  private get options(): SelectOption[] {
    if (!this.editor) return [];
    return [
      { label: msg('Paragraph'), value: 'paragraph' },
      ...HEADING_LEVELS.map((level) => ({
        label: msg(str`Heading level ${level}`),
        value: `h${level}`,
      })),
      { label: msg('Code block'), value: 'codeBlock' },
      { label: msg('Blockquote'), value: 'blockquote' },
    ];
  }

  get #selectedIndex(): number {
    return this.options.findIndex(({ value }) => {
      if (value.startsWith('h')) {
        const level = Number(value[1]);
        return this.#isFormatActive('heading', { level });
      }
      return this.#isFormatActive(value);
    });
  }

  override render() {
    return html`
      <clippy-combobox
        @change=${this.#handleTextFormatChange}
        name="text-style"
        value=${this.options[this.#selectedIndex]?.value ?? ''}
        .options=${this.options}
      >
        <span slot="label" class="sr-only">${msg('Text style')}</span>
        <slot name="icon-start" slot="icon-start">${unsafeSVG(PilcrowIcon)}</slot>
      </clippy-combobox>
    `;
  }
}
