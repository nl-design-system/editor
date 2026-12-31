import type { SwitchButtonView, View } from 'ckeditor5';

type FindDecorativeToggle = (altTextForm: View) => SwitchButtonView | undefined;

let findDecorativeToggle: FindDecorativeToggle = () => undefined;

/** Finds the "Decorative image" toggle in the image alt text form, for a CMS whose form already has one. */
export const setDecorativeToggle = (find: FindDecorativeToggle): void => {
  findDecorativeToggle = find;
};

export const getDecorativeToggle: FindDecorativeToggle = (altTextForm) => findDecorativeToggle(altTextForm);
