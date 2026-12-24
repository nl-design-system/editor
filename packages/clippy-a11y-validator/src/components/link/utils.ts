import type { ValidationCondition } from '../../types/validation.ts';
import { selectors } from '../../consts/selectors.ts';
import { hasTextContent } from '../../utils/content.ts';
import { isEmptyOrWhitespace } from '../../utils/text.ts';
import { hasAltText } from '../image/utils.ts';

const hasAriaLabel: ValidationCondition = (link) => !isEmptyOrWhitespace(link.getAttribute('aria-label') ?? '');

const hasAriaLabelledby: ValidationCondition = (link) => {
  const root = link.getRootNode();
  // aria-labelledby is an ID reference list: one or more IDs separated by whitespace.
  return (link.getAttribute('aria-labelledby') ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .some((id) => {
      const label =
        root instanceof Document || root instanceof DocumentFragment
          ? root.getElementById(id)
          : (root as Element).querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      return label !== null && hasTextContent(label);
    });
};

/**
 * A link is named by its text, or — when it wraps an image instead of text — by that image's alt text.
 * An image-only link whose image describes the destination carries a perfectly good accessible name,
 * so it must not be reported as empty. The same goes for a link named by `aria-label` or `aria-labelledby`.
 */
export const hasLinkText: ValidationCondition = (link) =>
  hasTextContent(link) ||
  [...link.querySelectorAll<HTMLImageElement>(selectors.IMAGE)].some(hasAltText) ||
  hasAriaLabel(link) ||
  hasAriaLabelledby(link);
