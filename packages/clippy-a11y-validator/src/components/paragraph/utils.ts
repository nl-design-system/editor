import type {
  DocumentValidationCondition,
  ElementValidationCorrectionList,
  ValidationCondition,
  ValidationContext,
} from '../../types/validation.ts';
import { selectors } from '../../consts/selectors.ts';
import { hasInformativeContentBetween } from '../../utils/content.ts';
import { changeTagName, textLines, unwrapElement, visibleTextNodes } from '../../utils/dom.ts';
import { isEmptyOrWhitespace } from '../../utils/text.ts';
import { headingLevelOptions, precedingHeading } from '../heading/utils.ts';
import { orderedListRegex } from '../ordered-list/index.ts';
import { unorderedListRegex } from '../unordered-list/index.ts';

const PREFIX_LENGTH = 2;

export const listPrefix = (text: string): string => text.substring(0, PREFIX_LENGTH);

export const isOrderedPrefix = (prefix: string): boolean => orderedListRegex.test(prefix);

export const isUnorderedPrefix = (prefix: string): boolean => unorderedListRegex.test(prefix);

/**
 * A hand-numbered list continues when the next line's marker is one higher, so decrementing the second
 * marker should reproduce the first. Bullet markers do not count, so they are returned unchanged.
 */
export const decrementPrefix = (prefix: string): string => (prefix.startsWith('2') ? prefix.replace('2', '1') : prefix);

export const isOrderedListItem = (element: Element): boolean => isOrderedPrefix(listPrefix(element.textContent ?? ''));

export const stripListPrefix = (text: string, isOrdered: boolean): string =>
  text.replace(isOrdered ? orderedListRegex : unorderedListRegex, '');

/**
 * Replaces a run of list-like paragraphs, starting at `startParagraph`, with a single `ul` or `ol`.
 * Every `<br>`-separated line becomes its own list item with the marker stripped.
 */
export const convertParagraphsToList = (
  startParagraph: Element,
  isOrdered: boolean,
  subsequentSiblings: Iterable<Element>,
): void => {
  const parent = startParagraph.parentNode;
  if (!parent) return;

  const list = startParagraph.ownerDocument.createElement(isOrdered ? 'ol' : 'ul');
  const paragraphs: Element[] = [startParagraph];

  for (const next of subsequentSiblings) {
    const prefix = listPrefix(next.textContent ?? '');
    if (!isOrderedPrefix(prefix) && !isUnorderedPrefix(prefix)) break;
    paragraphs.push(next);
  }

  for (const paragraph of paragraphs) {
    for (const line of textLines(paragraph)) {
      if (isEmptyOrWhitespace(line)) continue;
      const item = list.ownerDocument.createElement('li');
      item.textContent = stripListPrefix(line.trim(), isOrdered);
      list.append(item);
    }
  }

  startParagraph.before(list);
  for (const paragraph of paragraphs) paragraph.remove();
};

/**
 * True when the element opens a hand-written list: it starts with a list marker and the sequence continues,
 * either in the next sibling of the same kind or on a `<br>`-separated second line.
 */
export const resemblesListItem: DocumentValidationCondition = (element, { subsequentSiblingMatches }) => {
  const firstPrefix = listPrefix(element.textContent ?? '');
  if (!isOrderedPrefix(firstPrefix) && !isUnorderedPrefix(firstPrefix)) return false;

  const [next] = subsequentSiblingMatches(element.localName);
  if (next !== undefined && decrementPrefix(listPrefix(next.textContent ?? '')) === firstPrefix) return true;

  const lines = textLines(element);

  return lines.length > 1 && decrementPrefix(listPrefix(lines[1] ?? '')) === firstPrefix;
};

const isEntirelyFormattedWith = (element: Element, selector: string): boolean => {
  const nodes = visibleTextNodes(element);
  if (nodes.length === 0) return false;

  return nodes.every((node) => {
    const wrapper = node.parentElement?.closest(selector);
    return wrapper !== null && wrapper !== undefined && element.contains(wrapper);
  });
};

export const isEntirelyBold: ValidationCondition = (element) => isEntirelyFormattedWith(element, selectors.BOLD);

export const isEntirelyItalic: ValidationCondition = (element) => isEntirelyFormattedWith(element, selectors.ITALIC);

export const isLeadParagraph: DocumentValidationCondition = (paragraph, { config }) =>
  paragraph.matches(config.leadParagraphSelector);

/** True when no informative content comes between the preceding heading and the paragraph, or no heading precedes it. */
export const hasNoContentAfterPrecedingHeading: DocumentValidationCondition = (paragraph, context) => {
  const heading = precedingHeading(context);
  return heading === null || !hasInformativeContentBetween(heading, paragraph);
};

/** A paragraph in an `hgroup` is part of its heading, such as a subtitle. */
const isPartOfHeading = (element: Element): boolean =>
  element.matches(selectors.PARAGRAPH) && element.closest('hgroup') !== null;

const precedingHeadingOrParagraph = ({ precedingMatches }: ValidationContext): HTMLElement | undefined =>
  precedingMatches(`${selectors.HEADING}, ${selectors.PARAGRAPH}`).find((element) => !isPartOfHeading(element));

/** True when no other paragraph comes between the paragraph and the preceding heading, or the start of the document. */
export const isFirstParagraphOfSection: DocumentValidationCondition = (_paragraph, context) => {
  const previous = precedingHeadingOrParagraph(context);
  return previous === undefined || previous.matches(selectors.HEADING);
};

const isLineBreak = (node: Node): boolean => node instanceof Element && node.tagName === 'BR';

const isWhitespaceText = (node: Node): boolean =>
  node.nodeType === Node.TEXT_NODE && isEmptyOrWhitespace(node.textContent ?? '');

/**
 * Groups the child nodes of a paragraph into the text blocks a visitor sees: a run of two or more `<br>`
 * elements is a blank line between blocks, a single `<br>` stays inside its block. The separating line breaks
 * belong to no block, and blocks without visible text are dropped.
 */
export const textBlocks = (paragraph: Element): Node[][] => {
  const blocks: Node[][] = [];
  let block: Node[] = [];
  let breaks: Node[] = [];

  for (const node of paragraph.childNodes) {
    if (isLineBreak(node) || (breaks.length > 0 && isWhitespaceText(node))) {
      breaks.push(node);
      continue;
    }

    if (breaks.filter(isLineBreak).length > 1) {
      blocks.push(block);
      block = [];
    } else {
      block.push(...breaks);
    }

    breaks = [];
    block.push(node);
  }

  blocks.push(block);

  return blocks.filter((nodes) => nodes.some((node) => !isEmptyOrWhitespace(node.textContent ?? '')));
};

const isNestedInBold = (bold: Element, container: Element): boolean => {
  const ancestor = bold.parentElement?.closest(selectors.BOLD);
  return ancestor !== null && ancestor !== undefined && container.contains(ancestor);
};

const outermostBoldElements = (container: Element): Element[] =>
  [...container.querySelectorAll(selectors.BOLD)].filter((bold) => !isNestedInBold(bold, container));

/**
 * Replaces the paragraph with a heading. When the whole paragraph is bold, that bold is removed; bold nested
 * inside it, or bold that only highlights part of the text, is kept.
 */
export const replaceWithHeading = (paragraph: HTMLElement, level: number): void => {
  if (isEntirelyBold(paragraph)) outermostBoldElements(paragraph).forEach(unwrapElement);
  changeTagName(paragraph, `h${level}`);
};

export const convertToHeadingCorrections = (context: ValidationContext): ElementValidationCorrectionList =>
  headingLevelOptions(context).map((level) => ({
    execute: (paragraph) => () => replaceWithHeading(paragraph, level),
    label: { en: `Convert to heading level ${level}`, nl: `Omzetten naar kopniveau ${level}` },
  }));
