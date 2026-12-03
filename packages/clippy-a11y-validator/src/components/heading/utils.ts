import type {
  ElementValidationCorrectionList,
  ValidationCondition,
  ValidationContext,
} from '../../types/validation.ts';
import { selectors } from '../../consts/selectors.ts';
import { changeTagName, trimmedText } from '../../utils/dom.ts';

/** Whether the text of an element is short enough to pass for a heading. Length is likely to become configurable */
const MAX_HEADING_LENGTH = 60;

/** The deepest level the HTML heading elements offer, so a correction never proposes an `h7`. */
const MAX_HEADING_LEVEL = 6;

export const hasHeadingLength = (element: Element): boolean => trimmedText(element).length <= MAX_HEADING_LENGTH;

export const headingLevel = (element: Element): number => Number.parseInt(element.tagName.slice(1), 10);

export const precedingHeading = ({ precedingMatches }: ValidationContext): HTMLElement | null =>
  precedingMatches(selectors.HEADING)[0] ?? null;

const FALLBACK_HEADING_LEVEL = 2;

export const headingLevelOptions = (
  context: ValidationContext,
  { currentLevel }: { currentLevel?: number } = {},
): number[] => {
  const preceding = precedingHeading(context);
  if (preceding === null) return [FALLBACK_HEADING_LEVEL];

  const sameLevel = headingLevel(preceding);
  const levelBelow = Math.min(sameLevel + 1, MAX_HEADING_LEVEL);
  const levels = [...new Set([levelBelow, sameLevel])].filter((level) => level > 1);
  if (currentLevel === undefined) return levels;

  return levels.sort((a, b) => Math.abs(a - currentLevel) - Math.abs(b - currentLevel));
};

export const changeHeadingLevelCorrections = (levels: number[]): ElementValidationCorrectionList =>
  levels.map((level) => ({
    execute: (heading) => () => changeTagName(heading, `h${level}`),
    label: { en: `Change to heading level ${level}`, nl: `Omzetten naar kopniveau ${level}` },
  }));

export const containsEmphasis: ValidationCondition = (element) =>
  element.querySelector(`${selectors.BOLD}, ${selectors.ITALIC}`) !== null;
