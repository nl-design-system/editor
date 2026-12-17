import type { Fragment } from './types/fragment.ts';
import type { Locale } from './types/messages.ts';
import type { Validation, Violation } from './types/validation.ts';
import type { ValidatorConstructorOptions, ValidatorRunOptions, ValidatorSettings } from './types/validator.ts';
import { runValidations } from './run-validations.ts';
import { defaultSettings } from './settings.ts';

export class Validator {
  readonly #validations = new Map<string, Validation>();
  readonly #locale: Locale;
  readonly #fallbackLocale: Locale;
  readonly #settings: Required<ValidatorSettings>;

  constructor({
    fallbackLocale = 'nl',
    locale = 'nl',
    settings = {},
    validations = [],
  }: ValidatorConstructorOptions = {}) {
    this.#locale = locale;
    this.#fallbackLocale = fallbackLocale;
    this.#settings = { ...defaultSettings, ...settings };
    validations.forEach((validation) => this.register(validation));
  }

  register(validation: Validation): () => void {
    this.#validations.set(validation.rule, validation);

    return () => {
      if (this.#validations.get(validation.rule) === validation) {
        this.#validations.delete(validation.rule);
      }
    };
  }

  validate(documentContent: readonly Fragment[], { severities }: ValidatorRunOptions = {}): Violation[] {
    return runValidations(documentContent, [...this.#validations.values()], {
      fallbackLocale: this.#fallbackLocale,
      locale: this.#locale,
      settings: this.#settings,
      ...(severities === undefined ? {} : { severities }),
    });
  }
}
