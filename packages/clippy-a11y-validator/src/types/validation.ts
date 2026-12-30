import type { ByLocale, ValidationMessagesByLocale, ResolvedMessages } from './messages.ts';
import type { ElementFor, Selector } from './selector.ts';
import type { ValidatorConfig } from './validator.ts';

export type ValidationSeverity = 'error' | 'info' | 'warning';

export type ValidationScope = 'element' | 'document';

export type ViolationPayload = Readonly<Record<string, boolean | number | string>>;

export type CorrectViolationFunction = () => void;

export type FocusViolationFunction = () => void;

/** What an `element` scoped condition receives besides the element. */
export type ElementValidationContext = {
  config: Required<ValidatorConfig>;
};

export type ValidationContext = ElementValidationContext & {
  /** Every earlier match in the document, nearest first, excluding the element's ancestors. */
  precedingMatches: (selector: Selector) => HTMLElement[];
  /** The unbroken run of matching previous siblings, nearest first, stopping at the first non-match. */
  precedingSiblingMatches: (selector: Selector) => HTMLElement[];
  /** Every later match in the document, nearest first, excluding the element's descendants. */
  subsequentMatches: (selector: Selector) => HTMLElement[];
  /** The unbroken run of matching next siblings, nearest first, stopping at the first non-match. */
  subsequentSiblingMatches: (selector: Selector) => HTMLElement[];
};

export type ValidationCondition<E extends HTMLElement = HTMLElement> = (element: E) => boolean;

export type DocumentValidationCondition<E extends HTMLElement = HTMLElement> = (
  element: E,
  context: ValidationContext,
) => boolean;

type SharedValidationDefinition<S extends Selector> = {
  /** The rule in `@nl-design-system-unstable/documentation` that fills in what `messages` leaves out. */
  documentationId?: string;
  messages: ValidationMessagesByLocale;
  rule: string;
  selector: S;
  severity: ValidationSeverity;
};

/**
 * A fix the validator can apply itself, and the wording for the control that triggers it. Leave
 * `label` out only when the host's default wording is right; every rule this package ships labels
 * its corrections.
 *
 * Like `messages`, a label can name payload values as `{key}` placeholders; they go in as plain
 * text. A label is an imperative verb phrase naming an action, not a sentence about the element.
 *
 * `result` is what a host announces once the fix is applied, such as "Heading changed to heading level 3".
 * Leave it out for a fix that is not finished when `execute` returns, such as one that opens a dialog.
 */
export type ElementValidationCorrection<E extends HTMLElement = HTMLElement> = {
  execute: (element: E, context: ValidationContext) => CorrectViolationFunction;
  label?: ByLocale<string>;
  result?: ByLocale<string>;
};

export type ElementValidationCorrectionList<E extends HTMLElement = HTMLElement> = ElementValidationCorrection<E>[];

export type ValidationCorrections<E extends HTMLElement = HTMLElement> =
  ElementValidationCorrectionList<E> | ((element: E, context: ValidationContext) => ElementValidationCorrectionList<E>);

export type ElementValidationDefinition<
  S extends Selector = Selector,
  E extends HTMLElement = ElementFor<S>,
> = SharedValidationDefinition<S> & {
  condition: (element: E, context: ElementValidationContext) => boolean;
  corrections?: ValidationCorrections<E>;
  focus?: (element: E) => FocusViolationFunction;
  payload?: (element: E) => ViolationPayload;
  scope: 'element';
};

export type DocumentValidationDefinition<
  S extends Selector = Selector,
  E extends HTMLElement = ElementFor<S>,
> = SharedValidationDefinition<S> & {
  condition: DocumentValidationCondition<E>;
  corrections?: ValidationCorrections<E>;
  focus?: (element: E, context: ValidationContext) => FocusViolationFunction;
  payload?: (element: E, context: ValidationContext) => ViolationPayload;
  scope: 'document';
};

export type ValidationDefinition<S extends Selector = Selector, E extends HTMLElement = ElementFor<S>> =
  ElementValidationDefinition<S, E> | DocumentValidationDefinition<S, E>;

export type ElementValidation = ElementValidationDefinition<Selector, HTMLElement>;

export type DocumentValidation = DocumentValidationDefinition<Selector, HTMLElement>;

export type Validation = ElementValidation | DocumentValidation;

/** The correction a violation carries, with its label and result already resolved for the active locale. */
export type ViolationCorrection = {
  execute: CorrectViolationFunction;
  label?: string;
  result?: string;
};

export type ViolationCorrectionList = ViolationCorrection[];

export type Violation = {
  /** Present only when there is something to run, primary first: a correction always has an `execute`. */
  corrections?: ViolationCorrectionList;
  element: HTMLElement;
  focus?: FocusViolationFunction;
  messages: ResolvedMessages;
  payload?: ViolationPayload;
  rule: string;
  scope: ValidationScope;
  severity: ValidationSeverity;
};
