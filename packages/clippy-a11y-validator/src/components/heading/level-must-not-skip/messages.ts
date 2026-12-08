import type { ValidationMessagesByLocale } from '../../../types/messages.ts';

export const messages: ValidationMessagesByLocale = {
  nl: {
    explanation:
      '<p class="nl-paragraph">Kopniveau <strong>{headingLevel}</strong> volgt direct op kopniveau <strong>{precedingHeadingLevel}</strong></p>',
    href: 'https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#kopniveaus',
    solutions: [
      '<p class="nl-paragraph">Kies een kopniveau dat aansluit op kopniveau <strong>{precedingHeadingLevel}</strong>: één niveau dieper voor een onderliggende kop, of hetzelfde of een hoger niveau voor een nieuwe sectie.</p>',
    ],
  },
};
