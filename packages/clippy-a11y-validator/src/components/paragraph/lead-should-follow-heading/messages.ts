import type { ValidationMessagesByLocale } from '../../../types/messages.ts';

export const messages: ValidationMessagesByLocale = {
  nl: {
    explanation:
      '<p class="nl-paragraph">Een Lead Paragraph is de inleiding van de tekst onder een kop. Tussen de kop en deze alinea staat nog andere inhoud.</p>',
    href: 'https://nldesignsystem.nl/paragraph/',
    solutions: [
      '<p class="nl-paragraph">Zet de Lead Paragraph direct onder de kop.</p>',
      '<p class="nl-paragraph">Is deze alinea geen inleiding? Maak er dan een gewone alinea van.</p>',
    ],
    title: 'Lead Paragraph staat niet direct onder een kop',
  },
};
