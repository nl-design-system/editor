import { ContextualBalloon, Plugin, SwitchButtonView, type ObservableChangeEvent, type View } from 'ckeditor5';
import { adoptClippyStyles } from '../styles/';
import { addFormRow, altInput, isAltTextForm, selectedImage, type AltTextFormView } from './altTextForm.ts';
import { getDecorativeToggle } from './decorativeToggle.ts';

const DECORATIVE = 'decorative';

// Keeps role="none" on images, and lets the image alt-text balloon form set it.
export class ClippyDecorativeImage extends Plugin {
  static get pluginName() {
    return 'ClippyDecorativeImage' as const;
  }

  private _toggle: SwitchButtonView | null = null;

  afterInit(): void {
    const { commands, plugins } = this.editor;
    if (!plugins.has('ImageUtils')) {
      return;
    }
    this._defineConversion();

    if (!plugins.has(ContextualBalloon) || !commands.get('imageTextAlternative')) {
      return;
    }
    adoptClippyStyles();
    this.listenTo<ObservableChangeEvent<View | null>>(
      plugins.get(ContextualBalloon),
      'change:visibleView',
      (_evt, _name, view) => {
        if (isAltTextForm(view)) {
          this._extendForm(view);
          this.setDraft(view, selectedImage(this.editor)?.getAttribute(DECORATIVE) === true);
        }
      },
    );
  }

  /** Turns the switch on or off without saving. */
  setDraft(form: AltTextFormView, decorative: boolean): void {
    const toggle = this._toggle!;
    // wait until the balloon is visible, for the focus, and until a CMS has set its own toggle
    queueMicrotask(() => {
      toggle.isOn = decorative;
      (decorative ? toggle : altInput(form)!).focus();
    });
  }

  private _defineConversion(): void {
    const { conversion, model, plugins } = this.editor;
    const imageUtils = plugins.get('ImageUtils');

    for (const [key, value] of [
      ['role', 'none'],
      ['aria-hidden', 'true'],
    ] as const) {
      conversion
        .for('upcast')
        .attributeToAttribute({ model: { key: DECORATIVE, value: true }, view: { name: 'img', key, value } });
    }

    for (const image of ['imageBlock', 'imageInline']) {
      if (model.schema.isRegistered(image)) {
        model.schema.extend(image, { allowAttributes: DECORATIVE });
      }
    }
    conversion.for('downcast').add((dispatcher) =>
      dispatcher.on(`attribute:${DECORATIVE}`, (evt, data, { consumable, mapper, writer }) => {
        if (!consumable.consume(data.item, evt.name)) {
          return;
        }
        const img = imageUtils.findViewImgElement(mapper.toViewElement(data.item)!)!;
        if (data.attributeNewValue) {
          writer.setAttribute('role', 'none', img);
        } else {
          writer.removeAttribute('role', img);
        }
      }),
    );
  }

  private _extendForm(form: AltTextFormView): void {
    if (this._toggle) {
      return;
    }
    this._toggle = getDecorativeToggle(form) ?? this._addToggle(form);

    // the form changes size, so the balloon has to be repositioned
    this.listenTo(this._toggle, 'change:isOn', () => this.editor.ui.update());

    // before the form's own handler, which then has nothing left to change, so it is a single undo step
    this.listenTo(form, 'submit', () => this._save(form), { priority: 'high' });
  }

  private _addToggle(form: AltTextFormView): SwitchButtonView {
    const { locale } = this.editor;
    const toggle = new SwitchButtonView(locale);
    toggle.set({
      label: locale.uiLanguage === 'nl' ? 'Decoratieve afbeelding' : 'Decorative image',
      role: 'switch',
      withText: true,
    });
    toggle.on('execute', () => {
      toggle.isOn = !toggle.isOn;
    });
    form.registerChild(toggle);

    const row = document.createElement('div');
    row.className = 'ck ck-form__row ck-form__row_large-top-padding';
    row.append(toggle.element!);
    addFormRow(form, 'before', toggle, row);
    return toggle;
  }

  private _save(form: AltTextFormView): void {
    const image = selectedImage(this.editor);
    if (!image) {
      return;
    }
    const decorative = this._toggle!.isOn;
    const input = altInput(form)!;
    if (decorative) {
      input.value = '';
    }
    this.editor.model.change((writer) => {
      writer.setAttribute('alt', input.value, image);
      if (decorative) {
        writer.setAttribute(DECORATIVE, true, image);
      } else {
        writer.removeAttribute(DECORATIVE, image);
      }
    });
  }
}
