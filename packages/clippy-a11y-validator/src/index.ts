export { selectors, validationSeverity } from './consts/index.ts';
export { defineValidation } from './define-validation.ts';
export { getAlternativeCorrections, getPrimaryCorrection } from './corrections.ts';
export { coreValidationRules, coreValidations } from './components/index.ts';
export type { CoreValidationRule } from './components/index.ts';
export { hasTextContent } from './utils/content.ts';
export { hasAltText } from './components/image/utils.ts';
export { isEntirelyBold, resemblesListItem } from './components/paragraph/utils.ts';
export { and, not, or } from './utils/combinators.ts';
export { changeTagName, ownDescendants, textLines, trimmedText, unwrapElement, visibleTextNodes } from './utils/dom.ts';
export {
  containsEmphasis,
  expectedHeadingLevel,
  hasHeadingLength,
  headingLevel,
  precedingHeading,
} from './components/heading/utils.ts';
export { hasHeaderColumn, hasHeaderRow, tableRows } from './components/table/utils.ts';
export { isEmptyOrWhitespace } from './utils/text.ts';
export { getDocumentationComponentRuleById } from './documentation.ts';
export { resolveMessages } from './messages.ts';
export { Validator } from './validator.ts';
export type {
  LocaleOptions,
  ValidatorConstructorOptions,
  ValidatorRunOptions,
  ValidatorSettings,
} from './types/validator.ts';
export type {
  ByLocale,
  Locale,
  ResolvedMessages,
  ValidationMessages,
  ValidationMessagesByLocale,
} from './types/messages.ts';
export type { Fragment } from './types/fragment.ts';
export type { CoreSelector, ElementFor, Selector } from './types/selector.ts';
export type {
  CorrectViolationFunction,
  ElementValidation,
  ElementValidationContext,
  ElementValidationCorrection,
  ElementValidationCorrectionList,
  ElementValidationDefinition,
  DocumentValidation,
  DocumentValidationCondition,
  DocumentValidationCorrection,
  DocumentValidationCorrectionList,
  DocumentValidationDefinition,
  FocusViolationFunction,
  ValidationCondition,
  ValidationContext,
  Validation,
  ValidationDefinition,
  ValidationScope,
  ValidationSeverity,
  Violation,
  ViolationCorrection,
  ViolationCorrectionList,
  ViolationPayload,
} from './types/validation.ts';
