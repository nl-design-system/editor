import type { ValidatorConfig } from './types/validator.ts';

export const defaultConfig: Required<ValidatorConfig> = {
  leadParagraphSelector: '.nl-paragraph--lead',
  maxHeadingLength: 60,
  topHeadingLevel: 2,
};
