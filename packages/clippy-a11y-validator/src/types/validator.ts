import type { Locale } from './messages.ts';
import type { Validation, ValidationSeverity } from './validation.ts';

export type LocaleOptions = {
  fallbackLocale?: Locale;
  locale?: Locale;
};

/** Values the rules read when they run, so a host can tune them to its content. */
export type ValidatorSettings = {
  /** Headings with more characters are reported by `HEADING_SHOULD_NOT_BE_TOO_LONG`. Defaults to 60. */
  maxHeadingLength?: number;
};

export type ValidatorConstructorOptions = LocaleOptions & {
  settings?: ValidatorSettings;
  validations?: readonly Validation[];
};

export type ValidatorRunOptions = {
  severities?: readonly ValidationSeverity[];
};
