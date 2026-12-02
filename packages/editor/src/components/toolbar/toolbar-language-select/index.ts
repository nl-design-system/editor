import type { Editor } from '@tiptap/core';
import '@nl-design-system-community/clippy-components/clippy-lang-combobox';
import { localized, msg } from '@lit/localize';
import buttonCss from '@nl-design-system-candidate/button-css/button.css?inline';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import LanguageIcon from '@tabler/icons/outline/language.svg?raw';
import { html, LitElement, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { editor } from '@/decorators/TipTapDecorator';
import { sourceLocale } from '@/generated/locale-codes';
import { findNearestAncestorAttribute } from '@/utils/domTraverser';
import { languages, isSameLanguage, type Language } from './languages';
import toolbarLanguageSelectStyles from './styles';

export interface SelectOption {
  active: boolean;
  label: string;
  value: string;
}

const tag = 'clippy-language-select';

const languageOptions: Language[] = languages;

declare global {
  interface HTMLElementTagNameMap {
    [tag]: FormatSelect;
  }
}

@localized()
@safeCustomElement(tag)
export class FormatSelect extends LitElement {
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) readOnly = false;
  @property({ type: Boolean }) matchTextDirection = false;

  static override readonly styles = [toolbarLanguageSelectStyles, unsafeCSS(buttonCss)];

  @editor()
  editor: Editor | undefined;

  #lang?: string;

  @property()
  override get lang() {
    return this.#lang || sourceLocale;
  }

  override set lang(value: string) {
    this.#lang = value;
  }

  override connectedCallback(): void {
    super.connectedCallback();

    this.lang = findNearestAncestorAttribute(this.parentElement, 'lang') || sourceLocale;
  }

  #getCurrentLanguage(): string | null {
    return (
      this.editor?.getAttributes('textLanguage')['lang'] ||
      this.editor?.state.selection.$anchor.node().attrs['lang'] ||
      this.lang
    );
  }

  readonly #handleValueChange = (event: Event) => {
    const { value } = event.target as HTMLSelectElement;

    if (!this.editor) return;

    const { selection } = this.editor.state;
    const languageOption = languageOptions.find((option) => isSameLanguage(option.lang, value));
    const attributes =
      this.matchTextDirection && languageOption?.dir ? { dir: languageOption.dir, lang: value } : { lang: value };

    if (!selection.empty) {
      if (value) {
        this.editor.commands.setMark('textLanguage', attributes);
      } else {
        this.editor.commands.unsetMark('textLanguage');
      }
    } else {
      this.editor.commands.updateAttributes(selection.$anchor.node().type.name, attributes);
    }
  };

  override render() {
    return html`
      <clippy-lang-combobox
        @change=${this.#handleValueChange}
        hidden-label=${msg('Language')}
        name="language"
        .options=${languageOptions.map(({ lang }) => lang)}
        value=${this.#getCurrentLanguage() ?? ''}
      >
        <slot name="icon-start" slot="icon-start">${unsafeSVG(LanguageIcon)}</slot>
      </clippy-lang-combobox>
    `;
  }
}
