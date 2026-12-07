import { selectors, validationSeverity } from '../../../consts';
import { defineValidation } from '../../../define-validation.ts';
import { changeTagName } from '../../../utils/dom.ts';
import { headingValidationRules } from '../constants.ts';
import { expectedHeadingLevel, headingLevel, precedingHeading } from '../utils.ts';
import { messages } from './messages.ts';

const SECTIONING_CONTENT = 'article, aside, nav, section';

/** A heading inside a section only continues the headings before it in that section. */
export const headingLevelMustNotSkip = defineValidation({
  condition: (heading, context) => {
    const preceding = precedingHeading(context);
    const section = heading.closest(SECTIONING_CONTENT);

    if (preceding === null || (section !== null && !section.contains(preceding))) return true;

    return headingLevel(heading) <= headingLevel(preceding) + 1;
  },
  corrections: [
    {
      execute: (heading, context) => () => changeTagName(heading, `h${expectedHeadingLevel(context)}`),
      label: {
        en: 'Change to heading level {expectedHeadingLevel}',
        nl: 'Omzetten naar kopniveau {expectedHeadingLevel}',
      },
    },
  ],
  documentationId: '2bd2f0a4-fa95-4ce5-8e16-1dfd7d959193',
  messages,
  payload: (heading, context) => ({
    expectedHeadingLevel: expectedHeadingLevel(context),
    headingLevel: headingLevel(heading),
    precedingHeadingLevel: headingLevel(precedingHeading(context) ?? heading),
  }),
  rule: headingValidationRules.HEADING_LEVEL_MUST_NOT_SKIP,
  scope: 'document',
  selector: selectors.HEADING,
  severity: validationSeverity.WARNING,
});
