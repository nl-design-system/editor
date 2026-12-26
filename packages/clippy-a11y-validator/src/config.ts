import type { ValidatorConfig } from './types/validator.ts';
import { selectors } from './consts/selectors.ts';

export const defaultConfig: Required<ValidatorConfig> = {
  ignores: selectors.IGNORE,
  maxHeadingLength: 60,
  topHeadingLevel: 2,
};
