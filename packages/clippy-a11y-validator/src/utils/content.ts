import type { ValidationCondition } from '../types/validation.ts';
import { isEmptyOrWhitespace } from './text.ts';

const EMBEDDED_CONTENT =
  'audio, canvas, embed, iframe, img, input, math, meter, object, progress, select, svg, textarea, video, [role="img"]';

export const hasTextContent: ValidationCondition = (element) => !isEmptyOrWhitespace(element.textContent ?? '');

/** Text, or content such as an image or form control that is not text yet still fills the element. */
export const hasContent: ValidationCondition = (element) =>
  hasTextContent(element) || element.querySelector(EMBEDDED_CONTENT) !== null;
