import type { Fragment } from './types/fragment.ts';
import type { Locale } from './types/messages.ts';
import type { Validation, Violation } from './types/validation.ts';
import type { ValidatorConstructorOptions, ValidatorRunOptions, ValidatorConfig } from './types/validator.ts';
import { defaultConfig } from './config.ts';
import { runValidations } from './run-validations.ts';

export class Validator {
  readonly #validations = new Map<string, Validation>();
  readonly #locale: Locale;
  readonly #fallbackLocale: Locale;
  readonly #config: Required<ValidatorConfig>;

  constructor({
    config = {},
    fallbackLocale = 'nl',
    locale = 'nl',
    validations = [],
  }: ValidatorConstructorOptions = {}) {
    this.#locale = locale;
    this.#fallbackLocale = fallbackLocale;
    this.#config = {
      ...defaultConfig,
      ...config,
      ignores: config.ignores ? `${defaultConfig.ignores}, ${config.ignores}` : defaultConfig.ignores,
    };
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
      config: this.#config,
      fallbackLocale: this.#fallbackLocale,
      locale: this.#locale,
      ...(severities === undefined ? {} : { severities }),
    });
  }
}
