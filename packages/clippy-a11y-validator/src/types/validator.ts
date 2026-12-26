import type { Locale } from './messages.ts';
import type { Validation, ValidationSeverity } from './validation.ts';

export type LocaleOptions = {
  fallbackLocale?: Locale;
  locale?: Locale;
};

/** Values the rules read when they run, so a host can tune them to its content. */
export type ValidatorConfig = {
  /** A selector for elements that are left out of validation, on top of the elements marked with `data-clippy-ignore="true"`. */
  ignores?: string;
  /** Headings with more characters are reported by `HEADING_SHOULD_NOT_BE_TOO_LONG`. Defaults to 60. */
  maxHeadingLength?: number;
  /**
   * The level the content's outline starts at. `2`, the default, suits content below the page's own `<h1>`;
   * `1` suits a standalone document and turns on `HEADING_MUST_START_AT_LEVEL_ONE`; deeper levels suit content
   * nested further down the page.
   */
  topHeadingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};

export type ValidatorConstructorOptions = LocaleOptions & {
  config?: ValidatorConfig;
  validations?: readonly Validation[];
};

export type ValidatorRunOptions = {
  severities?: readonly ValidationSeverity[];
};
