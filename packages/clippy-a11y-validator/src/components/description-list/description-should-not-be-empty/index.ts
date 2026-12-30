import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { hasTextContent } from '../../../utils/content.ts';
import { descriptionListValidationRules } from '../constants.ts';
import { messages } from './messages.ts';

export const descriptionShouldNotBeEmpty = defineValidation({
  condition: hasTextContent,
  corrections: [
    {
      execute: (description) => () => description.remove(),
      label: { en: 'Remove empty description', nl: 'Lege beschrijving verwijderen' },
      result: { en: 'Empty description removed', nl: 'Lege beschrijving verwijderd' },
    },
  ],
  documentationId: 'd43d4831-2d06-460a-980d-d52f4b18e3b6',
  messages,
  rule: descriptionListValidationRules.DESCRIPTION_SHOULD_NOT_BE_EMPTY,
  scope: 'element',
  selector: selectors.DESCRIPTION_DETAILS,
  severity: validationSeverity.INFO,
});
