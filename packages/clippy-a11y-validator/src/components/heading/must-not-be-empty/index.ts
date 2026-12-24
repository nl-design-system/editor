import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { hasTextContent } from '../../../utils/content.ts';
import { headingValidationRules } from '../constants.ts';
import { messages } from './messages.ts';

export const headingMustNotBeEmpty = defineValidation({
  condition: hasTextContent,
  corrections: [
    {
      execute: (heading) => () => heading.remove(),
      label: { en: 'Remove empty heading', nl: 'Lege kop verwijderen' },
      result: { en: 'Empty heading removed', nl: 'Lege kop verwijderd' },
    },
  ],
  documentationId: 'c4ef9fcd-016e-4f8f-aea7-6f7e5bcd6fe2',
  messages,
  rule: headingValidationRules.HEADING_MUST_NOT_BE_EMPTY,
  scope: 'element',
  selector: selectors.HEADING,
  severity: validationSeverity.ERROR,
});
