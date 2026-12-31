import type { ValidationCondition } from '../../types/validation.ts';
import { isEmptyOrWhitespace } from '../../utils/text.ts';

export const hasAltText: ValidationCondition<HTMLImageElement> = (image) => !isEmptyOrWhitespace(image.alt);

/** Hidden from assistive technology, so there is nothing for an alt text to describe. */
export const isDecorative: ValidationCondition<HTMLImageElement> = (image) =>
  image.getAttribute('role') === 'none' || image.getAttribute('aria-hidden') === 'true';

export const markAsDecorative = (image: HTMLImageElement): void => {
  image.setAttribute('alt', '');
  image.setAttribute('role', 'none');
};
