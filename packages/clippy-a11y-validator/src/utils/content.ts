import type { ValidationCondition } from '../types/validation.ts';
import { isEmptyOrWhitespace } from './text.ts';

const IMAGE_CONTENT = 'canvas, embed, img, object, svg, [role="img"]';

const MEDIA_AND_CONTROLS = 'audio, iframe, input, math, meter, progress, select, textarea, video';

const EMBEDDED_CONTENT = `${IMAGE_CONTENT}, ${MEDIA_AND_CONTROLS}`;

const IGNORED = [
  '[hidden], [aria-hidden="true"], input[type="hidden"]',
  'noscript, script, style, template',
  `img[alt=""], :is(${IMAGE_CONTENT}):is([role="none"], [role="presentation"])`,
].join(', ');

const NAMING_ATTRIBUTES = ['alt', 'aria-label', 'aria-labelledby', 'title'];

export const hasTextContent: ValidationCondition = (element) => !isEmptyOrWhitespace(element.textContent ?? '');

const hasNamingAttribute = (element: Element): boolean =>
  NAMING_ATTRIBUTES.some((attribute) => !isEmptyOrWhitespace(element.getAttribute(attribute) ?? ''));

const isInformative = (node: Node): boolean => {
  if (!(node instanceof Element)) {
    return !isEmptyOrWhitespace(node.textContent ?? '') && !node.parentElement?.closest(IGNORED);
  }

  const isContent = node.matches(MEDIA_AND_CONTROLS) || (node.matches(IMAGE_CONTENT) && hasNamingAttribute(node));
  return isContent && !node.closest(IGNORED);
};

const isBefore = (node: Node, element: Element): boolean =>
  (element.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING) !== 0;

export const hasInformativeContentBetween = (start: Element, end: Element): boolean => {
  const root = start.getRootNode();
  // The walker stays in one tree, so it never reaches an `end` in another one, such as a shadow root.
  if (root !== end.getRootNode()) return false;

  const heading = start.closest('hgroup') ?? start;
  const walker = start.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  walker.currentNode = start;

  for (let node = walker.nextNode(); node !== null && isBefore(node, end); node = walker.nextNode()) {
    if (!heading.contains(node) && isInformative(node)) return true;
  }

  return false;
};

/** Text, or content such as an image or form control that is not text yet still fills the element. */
export const hasContent: ValidationCondition = (element) =>
  hasTextContent(element) || element.querySelector(EMBEDDED_CONTENT) !== null;
