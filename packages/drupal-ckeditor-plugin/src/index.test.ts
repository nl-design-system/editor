import {
  ClassicEditor,
  ContextualBalloon,
  Essentials,
  Image,
  ImageTextAlternative,
  Paragraph,
  SwitchButtonView,
  View,
} from 'ckeditor5';
import { expect, it } from 'vitest';
import { ClippyDecorativeImage } from './index.ts';

it('saves a decorative image with the toggle that the form of Drupal already has', async () => {
  const element = document.createElement('div');
  document.body.append(element);
  const editor = await ClassicEditor.create(element, {
    licenseKey: 'GPL',
    plugins: [Essentials, Paragraph, Image, ImageTextAlternative, ClippyDecorativeImage],
  });
  editor.setData('<figure class="image"><img src="image.png" alt="Een lijn" role="none"></figure>');
  editor.model.change((writer) => writer.setSelection(editor.model.document.getRoot()!.getChild(0)!, 'on'));

  const decorativeToggle = new SwitchButtonView(editor.locale);
  const form = Object.assign(new View(editor.locale), { decorativeToggle });
  form.setTemplate({
    attributes: { class: ['ck-text-alternative-form'] },
    children: [decorativeToggle, { attributes: { class: ['ck-input'] }, tag: 'input' }],
    tag: 'form',
  });
  editor.plugins.get(ContextualBalloon).add({ position: { target: element }, view: form });
  // Drupal turns its toggle off right after showing the form, because the image has an alt text
  decorativeToggle.isOn = false;

  await expect.poll(() => decorativeToggle.isOn).toBe(true);
  expect(form.element!.querySelectorAll('.ck-switchbutton')).toHaveLength(1);
  form.fire('submit');
  expect(editor.getData()).toContain('alt="" role="none"');

  await editor.destroy();
  element.remove();
});
