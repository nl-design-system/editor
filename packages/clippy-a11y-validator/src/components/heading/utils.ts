import type {
  ElementValidationCorrectionList,
  ValidationCondition,
  ValidationContext,
} from '../../types/validation.ts';
import { defaultConfig } from '../../config.ts';
import { selectors } from '../../consts/selectors.ts';
import { changeTagName, trimmedText } from '../../utils/dom.ts';

/** The deepest level the HTML heading elements offer, so a correction never proposes an `h7`. */
const MAX_HEADING_LEVEL = 6;

export const hasHeadingLength = (element: Element, maxLength: number = defaultConfig.maxHeadingLength): boolean =>
  trimmedText(element).length <= maxLength;

export const headingLevel = (element: Element): number => Number.parseInt(element.tagName.slice(1), 10);

export const precedingHeading = ({ precedingMatches }: ValidationContext): HTMLElement | null =>
  precedingMatches(selectors.HEADING)[0] ?? null;

export const headingLevelOptions = (
  context: ValidationContext,
  { currentLevel }: { currentLevel?: number } = {},
): number[] => {
  const preceding = precedingHeading(context);
  if (preceding === null) return [];

  const deepest = Math.min(headingLevel(preceding) + 1, MAX_HEADING_LEVEL);
  const levels = Array.from({ length: deepest - 1 }, (_, index) => deepest - index);
  if (currentLevel === undefined) return levels;

  return levels.sort((a, b) => Math.abs(a - currentLevel) - Math.abs(b - currentLevel));
};

export const changeHeadingLevelCorrections = (levels: number[]): ElementValidationCorrectionList =>
  levels.map((level) => ({
    execute: (heading) => () => changeTagName(heading, `h${level}`),
    label: { en: `Change to heading level ${level}`, nl: `Omzetten naar kopniveau ${level}` },
    result: { en: `Heading changed to heading level ${level}`, nl: `Kop omgezet naar kopniveau ${level}` },
  }));

export const containsEmphasis: ValidationCondition = (element) =>
  element.querySelector(`${selectors.BOLD}, ${selectors.ITALIC}`) !== null;
