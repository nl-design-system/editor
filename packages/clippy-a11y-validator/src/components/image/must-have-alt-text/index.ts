import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { imageValidationRules } from '../constants.ts';
import { hasAltText, isDecorative, markAsDecorative } from '../utils.ts';
import { messages } from './messages.ts';

/**
 * No correction that writes the alt text: only the author knows what the image conveys. The editor opens its image
 * dialog for that, which needs an editing surface this package does not have.
 */
export const imageMustHaveAltText = defineValidation({
  condition: (image) => isDecorative(image) || hasAltText(image),
  corrections: [
    {
      execute: (image) => () => markAsDecorative(image),
      label: { en: 'Mark as decorative', nl: 'Markeer als decoratief' },
    },
  ],
  messages,
  rule: imageValidationRules.IMAGE_MUST_HAVE_ALT_TEXT,
  scope: 'element',
  selector: selectors.IMAGE,
  severity: validationSeverity.INFO,
});
