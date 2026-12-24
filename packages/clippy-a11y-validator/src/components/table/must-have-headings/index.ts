import { selectors, validationSeverity } from '../../../consts/index.ts';
import { defineValidation } from '../../../define-validation.ts';
import { changeTagName } from '../../../utils/dom.ts';
import { tableValidationRules } from '../constants.ts';
import { hasHeaderColumn, hasHeaderRow, tableRows } from '../utils.ts';
import { messages } from './messages.ts';

export const tableMustHaveHeadings = defineValidation({
  condition: (table) => tableRows(table).length === 0 || hasHeaderRow(table) || hasHeaderColumn(table),
  corrections: [
    {
      execute: (table) => () => {
        const [firstRow] = tableRows(table);
        if (!firstRow) return;
        // `changeTagName` swaps each cell in place, so the live collection keeps its length while iterating.
        for (const cell of firstRow.children) changeTagName(cell, 'th');
      },
      label: { en: 'Make first row a header row', nl: 'Eerste rij omzetten naar koprij' },
      result: { en: 'First row made a header row', nl: 'Eerste rij omgezet naar koprij' },
    },
  ],
  documentationId: 'ce51022e-eff9-454c-97ec-9c19ff86c18b',
  messages,
  rule: tableValidationRules.TABLE_MUST_HAVE_HEADINGS,
  scope: 'element',
  selector: selectors.TABLE,
  severity: validationSeverity.WARNING,
});
