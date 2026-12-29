import { selectors, validationSeverity } from '../../../consts';
import { defineValidation } from '../../../define-validation.ts';
import { headingValidationRules } from '../constants.ts';
import { changeHeadingLevelCorrections, headingLevel, headingLevelOptions, precedingHeading } from '../utils.ts';
import { messages } from './messages.ts';

export const headingLevelMustNotSkip = defineValidation({
  condition: (heading, context) => {
    const preceding = precedingHeading(context);

    return preceding === null || headingLevel(heading) <= headingLevel(preceding) + 1;
  },
  corrections: (heading, context) =>
    changeHeadingLevelCorrections(
      headingLevelOptions(context, { currentLevel: headingLevel(heading) }),
      'b54d2300-40dc-40e0-a1b9-2b05ce2be165',
    ),
  documentationId: '2bd2f0a4-fa95-4ce5-8e16-1dfd7d959193',
  messages,
  payload: (heading, context) => ({
    headingLevel: headingLevel(heading),
    precedingHeadingLevel: headingLevel(precedingHeading(context) ?? heading),
  }),
  rule: headingValidationRules.HEADING_LEVEL_MUST_NOT_SKIP,
  scope: 'document',
  selector: selectors.HEADING,
  severity: validationSeverity.WARNING,
});
