import { ClassicEditor, Essentials, Image, ImageTextAlternative, Paragraph, type Editor } from 'ckeditor5';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { ClippyAltTextWizard } from './ClippyAltTextWizard.ts';
import { ClippyDecorativeImage } from './ClippyDecorativeImage.ts';

let editor: Editor;

beforeEach(async () => {
  const element = document.createElement('div');
  document.body.append(element);
  editor = await ClassicEditor.create(element, {
    language: 'nl',
    licenseKey: 'GPL',
    plugins: [Essentials, Paragraph, Image, ImageTextAlternative, ClippyDecorativeImage, ClippyAltTextWizard],
  });
});

afterEach(async () => {
  await editor.destroy();
  document.body.innerHTML = '';
});

const setImage = (attributes: string) => {
  editor.setData(`<figure class="image"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" ${attributes}></figure>`);
  editor.model.change((writer) => writer.setSelection(editor.model.document.getRoot()!.getChild(0)!, 'on'));
};

const openForm = () => {
  editor.ui.componentFactory.create('imageTextAlternative').fire('execute');
  return document.querySelector<HTMLFormElement>('.ck-text-alternative-form')!;
};

const altInput = (form: HTMLElement) => form.querySelector<HTMLInputElement>('input.ck-input')!;
const decorativeSwitch = () => page.getByRole('switch', { name: 'Decoratieve afbeelding' });
const wizardButton = () => page.getByRole('button', { name: 'Alt-tekst keuzehulp' });

describe('ClippyDecorativeImage', () => {
  it.each(['role="none"', 'aria-hidden="true"'])('keeps an image with %s decorative', (attribute) => {
    setImage(`alt="" ${attribute}`);

    expect(editor.getData()).toContain('role="none"');
    expect(editor.ui.getEditableElement()!.querySelector('img')).toHaveAttribute('role', 'none');
  });

  it('does not keep another role', () => {
    setImage('alt="Een kat" role="button"');

    expect(editor.getData()).not.toContain('role=');
  });

  it('marks the image as decorative and removes its alt text', async () => {
    setImage('alt="Een lijn"');
    const form = openForm();

    await decorativeSwitch().click();
    await expect.element(altInput(form)).not.toBeVisible();
    await expect.element(wizardButton()).not.toBeInTheDocument();
    form.requestSubmit();

    expect(editor.getData()).toContain('role="none"');
    expect(editor.getData()).toContain('alt=""');
  });

  it('does not keep the switch on when the form is closed without saving', async () => {
    setImage('alt="Een lijn"');
    const form = openForm();
    await decorativeSwitch().click();
    form.querySelector<HTMLElement>('.ck-button-back')!.click();

    expect(editor.getData()).not.toContain('role=');
    openForm();
    await expect.element(decorativeSwitch()).not.toBeChecked();
  });

  it('focuses the switch of a decorative image, and saves switching it off as one undoable step', async () => {
    setImage('alt="" role="none"');
    const original = editor.getData();
    const form = openForm();
    await expect.element(decorativeSwitch()).toBeChecked();
    await expect.element(decorativeSwitch()).toHaveFocus();

    await decorativeSwitch().click();
    altInput(form).value = 'Een kat';
    form.requestSubmit();

    expect(editor.getData()).toContain('alt="Een kat"');
    expect(editor.getData()).not.toContain('role=');
    editor.execute('undo');
    expect(editor.getData()).toBe(original);
  });

  it('keeps the switch off when the wizard closes', async () => {
    setImage('alt="" role="none"');
    openForm();
    await expect.element(decorativeSwitch()).toBeChecked();
    await decorativeSwitch().click();
    await wizardButton().click();

    document.querySelector('clippy-alt-text-wizard-dialog')!.close();

    await expect.element(decorativeSwitch()).not.toBeChecked();
  });
});
