import type { Violation, ViolationsMap } from '@nl-design-system-community/editor/validators';
import { type Gutter, validationInteractionMode } from '@nl-design-system-community/editor/gutter';
import {
  ClassicEditor,
  Essentials,
  Heading,
  Image,
  ImageTextAlternative,
  Paragraph,
  type Editor,
  type PluginConstructor,
} from 'ckeditor5';
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { runValidations } from '../utils/correction.ts';
import { ClippyPlugin } from './ClippyPlugin.ts';

let editor: Editor | undefined;

afterEach(async () => {
  await editor?.destroy();
  editor = undefined;
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('lang');
});

const createEditor = async (html: string, extraPlugins: PluginConstructor[] = []): Promise<Editor> => {
  const element = document.createElement('div');
  document.body.append(element);

  editor = await ClassicEditor.create(element, {
    heading: {
      options: [
        { class: 'ck-heading_paragraph', model: 'paragraph', title: 'Paragraph' },
        { class: 'ck-heading_heading1', model: 'heading1', title: 'Heading 1', view: 'h1' },
        { class: 'ck-heading_heading2', model: 'heading2', title: 'Heading 2', view: 'h2' },
      ],
    },
    licenseKey: 'GPL',
    plugins: [Essentials, Paragraph, Heading, ...extraPlugins, ClippyPlugin],
  });
  editor.setData(html);
  return editor;
};

describe('ClippyPlugin', () => {
  it('shows Clippy in Dutch, marked as such, in a CMS set to English', async () => {
    document.documentElement.lang = 'en';
    await createEditor('<h2>Kop</h2><p>Tekst</p>');

    await expect
      .element(page.getByRole('button', { name: /^Toon (\d+ )?toegankelijkheidsmelding/ }))
      .toBeInTheDocument();
    for (const tag of [
      'clippy-accessibility-notifications',
      'clippy-validations-view',
      'clippy-content-views',
      'clippy-validations-gutter',
    ]) {
      expect(document.querySelector(tag), tag).toHaveAttribute('lang', 'nl');
    }
  });

  it('wires the gutter and the views in the drawer to the same editor identifier', async () => {
    await createEditor('<h2>Kop</h2><p>Tekst</p>');

    const gutter = document.querySelector('clippy-validations-gutter') as Gutter | null;
    const validationsView = document.querySelector('clippy-validations-view');
    const contentViews = document.querySelector('clippy-content-views');

    expect(gutter).not.toBeNull();
    expect(gutter?.mode).toBe(validationInteractionMode.DRAWER);
    expect(gutter?.identifier).toBeTruthy();
    expect((validationsView as { identifier?: string } | null)?.identifier).toBe(gutter?.identifier);
    expect((contentViews as { identifier?: string } | null)?.identifier).toBe(gutter?.identifier);
  });

  /**
   * The plugin swaps the fix for a model-aware one. Rebuilding the correction instead of spreading
   * it would drop the label the editor resolved, silently resetting the button to "Correct".
   */
  it('keeps the correction label when it routes the fix through the model', async () => {
    const instance = await createEditor('<p></p>');
    const plugin = instance.plugins.get(ClippyPlugin) as unknown as {
      _patchCorrectionsForCKEditor: (map: ViolationsMap) => ViolationsMap;
    };
    const violation = {
      corrections: [{ execute: () => {}, label: 'Bewerken' }],
      display: 'block',
      element: document.createElement('p'),
      messages: { title: 'Deze alinea is leeg.' },
      rule: 'PARAGRAPH_SHOULD_NOT_BE_EMPTY',
      scope: 'element',
      severity: 'error',
    } as Violation;
    const original = violation.corrections?.[0]?.execute;

    plugin._patchCorrectionsForCKEditor(new Map([[document.createRange(), violation]]));

    expect(violation.corrections?.[0]?.label).toBe('Bewerken');
    expect(violation.corrections?.[0]?.execute).not.toBe(original);
  });

  it('opens the alt text form of the image for the alt text correction, keeping its label', async () => {
    const instance = await createEditor(
      '<figure class="image"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></figure>',
      [Image, ImageTextAlternative],
    );
    const plugin = instance.plugins.get(ClippyPlugin) as unknown as {
      _patchCorrectionsForCKEditor: (map: ViolationsMap) => ViolationsMap;
    };
    const violation = {
      corrections: [{ execute: () => {}, label: 'Alternatieve tekst toevoegen' }],
      display: 'block',
      element: instance.ui.getEditableElement()!.querySelector('img')!,
      messages: { title: 'Deze afbeelding heeft geen alt-tekst.' },
      rule: 'IMAGE_MUST_HAVE_ALT_TEXT',
      scope: 'element',
      severity: 'error',
    } as Violation;

    plugin._patchCorrectionsForCKEditor(new Map([[document.createRange(), violation]]));
    violation.corrections?.[0]?.execute();

    expect(violation.corrections?.[0]?.label).toBe('Alternatieve tekst toevoegen');
    expect(instance.model.document.selection.getSelectedElement()?.name).toBe('imageBlock');
    await expect.element(document.querySelector<HTMLElement>('.ck-text-alternative-form')).toBeVisible();
  });

  it('marks the image as decorative for the second correction of a missing alt text, as an undoable step', async () => {
    const image = '<figure class="image"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></figure>';
    const instance = await createEditor(image, [Image, ImageTextAlternative]);
    const plugin = instance.plugins.get(ClippyPlugin) as unknown as {
      _patchCorrectionsForCKEditor: (map: ViolationsMap) => ViolationsMap;
      _violationsMap: ViolationsMap;
    };
    const violations = runValidations(instance.ui.getEditableElement()!);
    plugin._violationsMap = violations;
    plugin._patchCorrectionsForCKEditor(violations);
    const violation = [...violations.values()].find(({ rule }) => rule === 'IMAGE_MUST_HAVE_ALT_TEXT');

    violation?.corrections?.[1]?.execute();

    expect(instance.getData()).toContain('role="none"');
    expect(instance.getData()).toContain('alt=""');
    instance.execute('undo');
    expect(instance.getData()).toBe(image);
  });

  it('routes every alternative correction through the model, keeping its label', async () => {
    const instance = await createEditor('<p></p>');
    const plugin = instance.plugins.get(ClippyPlugin) as unknown as {
      _patchCorrectionsForCKEditor: (map: ViolationsMap) => ViolationsMap;
    };
    const corrections = [
      { execute: () => {} },
      { execute: () => {}, label: 'Maak er een kop van' },
      { execute: () => {}, label: 'Maak er een lijst van' },
    ];
    const violation = {
      corrections: [...corrections],
      display: 'block',
      element: document.createElement('p'),
      messages: { title: 'Deze alinea is vetgedrukt.' },
      rule: 'PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD',
      scope: 'element',
      severity: 'warning',
    } as Violation;

    plugin._patchCorrectionsForCKEditor(new Map([[document.createRange(), violation]]));

    expect(violation.corrections?.map(({ label }) => label)).toEqual(corrections.map(({ label }) => label));
    violation.corrections?.forEach(({ execute }, index) => expect(execute).not.toBe(corrections[index]?.execute));
  });

  it('applies a fix as an undoable step without clearing earlier undo history', async () => {
    const instance = await createEditor('<h1>Eerste</h1><h1>Tweede</h1>');
    const plugin = instance.plugins.get(ClippyPlugin) as unknown as {
      _patchCorrectionsForCKEditor: (map: ViolationsMap) => ViolationsMap;
      _violationsMap: ViolationsMap;
    };

    instance.model.change((writer) => {
      const paragraph = writer.createElement('paragraph');
      writer.insertText('Tekst', paragraph);
      writer.append(paragraph, instance.model.document.getRoot()!);
    });
    const beforeFix = instance.getData();

    const range = document.createRange();
    const violation = {
      corrections: [{ execute: () => {} }],
      display: 'block',
      element: document.createElement('h1'),
      messages: { title: 'Er is meer dan één kop 1.' },
      rule: 'HEADING_LEVEL_ONE_MUST_BE_UNIQUE',
      scope: 'document',
      severity: 'error',
    } as Violation;
    const violationsMap: ViolationsMap = new Map([[range, violation]]);
    plugin._violationsMap = violationsMap;
    plugin._patchCorrectionsForCKEditor(violationsMap);

    violation.corrections?.[0]?.execute();
    expect(instance.getData()).toBe('<h1>Eerste</h1><h2>Tweede</h2><p>Tekst</p>');

    instance.execute('undo');
    expect(instance.getData()).toBe(beforeFix);

    instance.execute('undo');
    expect(instance.getData()).toBe('<h1>Eerste</h1><h1>Tweede</h1>');

    instance.execute('redo');
    instance.execute('redo');
    expect(instance.getData()).toBe('<h1>Eerste</h1><h2>Tweede</h2><p>Tekst</p>');
  });

  it('puts the caret in an empty paragraph it focuses, not at the end of the one before', async () => {
    const instance = await createEditor('<p>Eerste</p><p></p><p>Derde</p>');
    const plugin = instance.plugins.get(ClippyPlugin) as unknown as {
      _focusContent: (element: HTMLElement) => void;
    };
    const emptyParagraph = instance.ui.getEditableElement()!.children[1] as HTMLElement;

    plugin._focusContent(emptyParagraph);

    const position = instance.model.document.selection.getFirstPosition();
    expect(position?.parent).toBe(instance.model.document.getRoot()!.getChild(1));
    expect(position?.offset).toBe(0);
  });
});
