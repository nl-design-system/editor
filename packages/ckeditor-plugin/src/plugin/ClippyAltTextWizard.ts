import '@nl-design-system-community/editor/alt-text-wizard';
import '@nl-design-system-community/editor/color-scheme';
import { ContextualBalloon, Plugin, type View, type ModelElement, type ObservableChangeEvent } from 'ckeditor5';
import { addFormRow, altInput, isAltTextForm, selectedImage, type AltTextFormView } from './altTextForm.ts';
import { ClippyDecorativeImage } from './ClippyDecorativeImage.ts';
import { Dialog } from './views/dialog.ts';
import { Row } from './views/row.ts';

// Adds a Wizard button to the image alt-text balloon form (CKEditor's or Drupal's) that opens the alt-text wizard dialog.
export class ClippyAltTextWizard extends Plugin {
  static get pluginName() {
    return 'ClippyAltTextWizard' as const;
  }

  static get requires() {
    return [ClippyDecorativeImage] as const;
  }

  private readonly _rows = new Map<View, Row>();
  private _dialog: Dialog | null = null;
  private _altTextForm: { draft: string; form: AltTextFormView; image: ModelElement | null } | null = null;

  afterInit(): void {
    if (!this.editor.plugins.has(ContextualBalloon) || !this.editor.commands.get('imageTextAlternative')) {
      return;
    }

    this.listenTo<ObservableChangeEvent<View | null>>(
      this.editor.plugins.get(ContextualBalloon),
      'change:visibleView',
      (_evt, _name, view) => {
        if (isAltTextForm(view)) {
          this._addWizardButton(view);
        }
      },
    );
  }

  override destroy(): void {
    for (const row of this._rows.values()) {
      row.destroy();
    }
    this._rows.clear();
    super.destroy();
  }

  private _openWizard(form: AltTextFormView): void {
    this._altTextForm = { draft: altInput(form)!.value, form, image: selectedImage(this.editor) };
    // close the form before the modal opens, so the editor regaining focus does not pull focus out of the modal
    form.fire('cancel');
    if (!this._dialog) {
      this._dialog = new Dialog(this.editor.locale);
      this.editor.ui.view.body.add(this._dialog);
      this.listenTo(this._dialog, 'close', () => this._restoreForm());
    }
    this._dialog.dialog.open();
  }

  private _restoreForm(): void {
    const altTextForm = this._altTextForm;
    this._altTextForm = null;
    const image = selectedImage(this.editor);
    if (!altTextForm || !image || image !== altTextForm.image) {
      return;
    }

    const { draft, form } = altTextForm;
    const balloon = this.editor.plugins.get(ContextualBalloon);
    if (balloon.hasView(form)) {
      return;
    }

    const view = this.editor.editing.view;
    balloon.add({
      position: { target: view.domConverter.mapViewToDom(this.editor.editing.mapper.toViewElement(image)!) },
      view: form,
    });

    // the wizard only opens for an image that is not decorative
    this.editor.plugins.get(ClippyDecorativeImage).setDraft(form, false);

    const input = altInput(form)!;
    input.value = draft;
    input.dispatchEvent(new Event('input'));
    input.focus();
  }

  private _addWizardButton(form: AltTextFormView): void {
    if (this._rows.has(form)) {
      return;
    }

    const row = new Row(this.editor.locale);
    row.render();
    this.listenTo(row, 'execute', () => this._openWizard(form));
    // place the row directly below the input, above Save/Cancel
    addFormRow(form, 'after', row);
    // remember the row, so it is added once per form and destroyed with the plugin
    this._rows.set(form, row);
  }
}
