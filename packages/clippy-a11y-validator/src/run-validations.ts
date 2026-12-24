import type { Fragment } from './types/fragment.ts';
import type { ByLocale } from './types/messages.ts';
import type {
  Validation,
  ValidationContext,
  ValidationCorrections,
  Violation,
  ViolationPayload,
} from './types/validation.ts';
import type { LocaleOptions, ValidatorRunOptions, ValidatorConfig } from './types/validator.ts';
import { matchingElements, DocumentContext } from './document-context.ts';
import { resolveLocalised, resolveMessages } from './messages.ts';
import { replaceTextPlaceholders } from './utils/html.ts';

/** A correction's label, resolved for the run's locale and filled in from the payload. Absent when the rule names none. */
const localisedLabel = (
  label: ByLocale<string> | undefined,
  { fallbackLocale, locale }: Required<LocaleOptions>,
  payload: ViolationPayload | undefined,
) =>
  label === undefined
    ? {}
    : { label: replaceTextPlaceholders(resolveLocalised(label, locale, fallbackLocale), payload) };

const correctionList = (
  corrections: ValidationCorrections | undefined,
  element: HTMLElement,
  context: ValidationContext,
) => (typeof corrections === 'function' ? corrections(element, context) : corrections);

/**
 * Runs one validation against one element, producing the parts of a violation that depend on that
 * element. `undefined` when the element satisfies the validation.
 */
const validateElement = (
  validation: Validation,
  element: HTMLElement,
  documentContext: DocumentContext,
  locales: Required<LocaleOptions>,
): Pick<Violation, 'corrections' | 'focus' | 'payload'> | undefined => {
  if (validation.scope === 'element') {
    const { condition, corrections, focus, payload } = validation;
    const { config } = documentContext.for(element);
    if (condition(element, { config })) return undefined;

    const elementPayload = payload?.(element);
    const context = documentContext.for(element);
    return {
      corrections: correctionList(corrections, element, context)?.map(({ execute, label }) => ({
        execute: execute(element, context),
        ...localisedLabel(label, locales, elementPayload),
      })),
      focus: focus?.(element),
      payload: elementPayload,
    };
  }

  const { condition, corrections, focus, payload } = validation;
  const context = documentContext.for(element);
  if (condition(element, context)) return undefined;

  const documentPayload = payload?.(element, context);
  return {
    corrections: correctionList(corrections, element, context)?.map(({ execute, label }) => ({
      execute: execute(element, context),
      ...localisedLabel(label, locales, documentPayload),
    })),
    focus: focus?.(element, context),
    payload: documentPayload,
  };
};

/** Whether `element` lies inside an element whose `data-clippy-ignore` lists `rule`. */
const ignoresRule = (element: Element, rule: string): boolean => {
  for (let current: Element | null = element; current !== null; current = current.parentElement) {
    if (current.getAttribute('data-clippy-ignore')?.split(/\s+/).includes(rule)) return true;
  }
  return false;
};

/** One validation against one element, as a violation — or `undefined` when the element passes. */
const toViolation = (
  validation: Validation,
  element: HTMLElement,
  documentContext: DocumentContext,
  locales: Required<LocaleOptions>,
): Violation | undefined => {
  const found = validateElement(validation, element, documentContext, locales);
  if (!found) return undefined;

  const { corrections, focus, payload } = found;
  const { documentationId, messages, rule, scope, severity } = validation;

  return {
    element,
    focus,
    messages: resolveMessages(messages, locales.locale, locales.fallbackLocale, payload, documentationId),
    rule,
    scope,
    severity,
    ...(corrections === undefined || corrections.length === 0 ? {} : { corrections }),
    ...(payload === undefined ? {} : { payload }),
  };
};

export const runValidations = (
  documentContent: readonly Fragment[],
  validations: readonly Validation[],
  options: Required<LocaleOptions> & ValidatorRunOptions & { config: Required<ValidatorConfig> },
): Violation[] => {
  const { config, severities } = options;
  const applicable = validations.filter(({ severity }) => severities === undefined || severities.includes(severity));
  const documentContext = new DocumentContext(documentContent, config);

  return matchingElements(documentContent, '*', config.ignores).flatMap((element) =>
    applicable
      .filter(({ rule, selector }) => element.matches(selector) && !ignoresRule(element, rule))
      .flatMap((validation) => toViolation(validation, element, documentContext, options) ?? []),
  );
};
