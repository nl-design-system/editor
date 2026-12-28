import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { not, or } from '../../../utils/combinators.ts';
import { paragraphValidationRules } from '../constants.ts';
import { hasNoContentAfterPrecedingHeading, isLeadParagraph } from '../utils.ts';
import { messages } from './messages.ts';

export const paragraphLeadShouldFollowHeading = defineValidation({
  condition: or(not(isLeadParagraph), hasNoContentAfterPrecedingHeading),
  messages,
  rule: paragraphValidationRules.PARAGRAPH_LEAD_SHOULD_FOLLOW_HEADING,
  scope: 'document',
  selector: selectors.PARAGRAPH,
  severity: validationSeverity.INFO,
});
