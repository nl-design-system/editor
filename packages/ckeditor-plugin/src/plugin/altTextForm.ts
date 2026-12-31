import type { Editor, ModelElement, View, ViewCollection } from 'ckeditor5';

const ALT_TEXT_FORM_CLASS = 'ck-text-alternative-form';
const ALT_INPUT_SELECTOR = 'input.ck-input';

export type AltTextFormView = View & {
  focusTracker?: { add(element: Element): void; remove(element: Element): void };
  _focusables?: ViewCollection;
};

export const altInput = (form: View) => form.element!.querySelector<HTMLInputElement>(ALT_INPUT_SELECTOR);

export const isAltTextForm = (view: View | null): view is AltTextFormView =>
  !!view?.element?.classList.contains(ALT_TEXT_FORM_CLASS) && altInput(view) !== null;

export const selectedImage = ({ model, plugins }: Editor): ModelElement | null =>
  plugins.get('ImageUtils').getClosestSelectedImageElement(model.document.selection);

/** Puts a row next to the row of the alt input, and its view at the same place in the Tab order. */
export const addFormRow = (form: AltTextFormView, place: 'after' | 'before', view: View, row = view.element!): void => {
  const input = altInput(form);
  const inputRow = [...form.element!.children].find((child) => child.contains(input))!;
  inputRow[place](row);
  // focus on the view counts as focus inside the form
  form.focusTracker?.add(view.element!);

  const inRow = [...(form._focusables ?? [])].map(({ element }) => inputRow.contains(element ?? null));
  const index = place === 'before' ? inRow.indexOf(true) : inRow.lastIndexOf(true) + 1;
  form._focusables?.add(view, inRow.includes(true) ? index : undefined);
};
