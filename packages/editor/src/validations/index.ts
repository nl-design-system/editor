import {
  coreValidations,
  type Validation,
  Validator,
  type ValidatorConfig,
  type Violation as CoreViolation,
} from '@nl-design-system-community/clippy-a11y-validator';
import type { Violation, ViolationsMap } from '@/types/validation';
import { getDocumentLang } from '@/localization';
import { debounce } from '@/utils/debounce';
import { getElementRange } from '@/utils/ranges';
import { resolveViolationDisplay } from '@/utils/validations';
import { editorCorrection } from './corrections';

export const VALIDATION_TIMEOUT = 500;

/**
 * Adds what the editor needs on top of a reported violation: the DOM `Range` the gutter, the
 * highlights and the content views position themselves on, how the violation covers the document,
 * and the editor's own correction, which goes before the reported ones. It is added here because it
 * needs the range, which the validator package has no concept of. From this point on every consumer
 * reads one merged violation.
 *
 * The display is resolved here because this is the one moment the offending element is known to be
 * laid out: the validator has just walked the live editor DOM.
 */
const toEditorViolation = (violation: CoreViolation): Violation => {
  const range = getElementRange(violation.element);
  const display = resolveViolationDisplay(violation.element);
  const primary = editorCorrection(violation, range);
  const alternatives = violation.corrections ?? [];
  const corrections = primary ? [primary, ...alternatives] : alternatives;

  return {
    ...violation,
    display,
    ...(corrections.length === 0 ? {} : { corrections }),
    ...(range === undefined ? {} : { range }),
  };
};

/**
 * Validates `dom` with the validator package and hands the violations to `callback`.
 *
 * A violation without a range is dropped: every consumer addresses a violation by its range.
 */
export const runValidation = (
  dom: HTMLElement,
  validations: readonly Validation[] | undefined,
  callback: (violations: ViolationsMap) => void,
  config?: ValidatorConfig,
): void => {
  const violations: ViolationsMap = new Map();

  try {
    const validator = new Validator({
      config,
      locale: getDocumentLang(),
      validations: validations ?? Object.values(coreValidations),
    });

    for (const reported of validator.validate([dom])) {
      const violation = toEditorViolation(reported);
      if (violation.range) violations.set(violation.range, violation);
    }
  } catch (err) {
    console.error('Validation error:', err);
  }

  callback(violations);
};

export const debouncedValidate = debounce(runValidation, VALIDATION_TIMEOUT);
