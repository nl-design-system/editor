import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { changeTagName } from '../../../utils/dom.ts';
import { headingValidationRules } from '../constants.ts';
import { headingLevel, precedingHeading } from '../utils.ts';
import { messages } from './messages.ts';

/**
 * Anchored on the first heading rather than the first block: a page wrapper, skip link or `<nav>` is
 * routinely the first element, so only the first *heading* says anything about the document outline.
 * A document without any headings at all is therefore not reported.
 *
 * Only a standalone document, with `topHeadingLevel: 1`, has to start at level 1; other content follows the page's
 * own `<h1>`.
 */
export const headingMustStartAtLevelOne = defineValidation({
  condition: (heading, context) =>
    context.config.topHeadingLevel !== 1 || precedingHeading(context) !== null || heading.tagName === 'H1',
  corrections: [
    {
      execute: (heading) => () => changeTagName(heading, 'h1'),
      label: { en: 'Change to heading level 1', nl: 'Omzetten naar kopniveau 1' },
      result: { en: 'Heading changed to heading level 1', nl: 'Kop omgezet naar kopniveau 1' },
    },
  ],
  messages,
  payload: (heading) => ({ headingLevel: headingLevel(heading) }),
  rule: headingValidationRules.HEADING_MUST_START_AT_LEVEL_ONE,
  scope: 'document',
  selector: selectors.HEADING,
  severity: validationSeverity.INFO,
});
