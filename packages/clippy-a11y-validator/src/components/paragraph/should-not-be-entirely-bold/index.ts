import type { DocumentValidationCondition } from '../../../types/validation.ts';
import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { not, or } from '../../../utils/combinators.ts';
import { unwrapElement } from '../../../utils/dom.ts';
import { paragraphValidationRules } from '../constants.ts';
import { resemblesHeading } from '../should-not-resemble-heading/index.ts';
import { isEntirelyBold, replaceWithHeading } from '../utils.ts';
import { messages } from './messages.ts';

const isNotEntirelyBold = not(isEntirelyBold);

/** The opening paragraph may be a bold lead, such as the NL Design System paragraph with `--lead`. */
const isFirstParagraph: DocumentValidationCondition = (_paragraph, { precedingMatches }) =>
  precedingMatches(selectors.PARAGRAPH).length === 0;

/** A bold paragraph that reads as a heading is left to `PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING`. */
export const paragraphShouldNotBeEntirelyBold = defineValidation({
  condition: or(isFirstParagraph, isNotEntirelyBold, resemblesHeading),
  corrections: [
    {
      execute: (paragraph) => () => paragraph.querySelectorAll(selectors.BOLD).forEach(unwrapElement),
      label: { en: 'Remove bold', nl: 'Dikgedrukt verwijderen' },
    },
    {
      execute: (paragraph, context) => () => replaceWithHeading(paragraph, context),
      label: { en: 'Convert to heading', nl: 'Omzetten naar kop' },
    },
  ],
  documentationId: 'd9c53eaf-16dd-42eb-bcc4-7d9f97283309',
  messages,
  rule: paragraphValidationRules.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD,
  scope: 'document',
  selector: selectors.PARAGRAPH,
  severity: validationSeverity.WARNING,
});
