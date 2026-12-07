import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { tableCellShouldNotBeEmpty } from './index.ts';

const { validate } = initializeRuleTest([tableCellShouldNotBeEmpty]);

describe('tableCellShouldNotBeEmpty', () => {
  it('flags an empty body cell', () => {
    const [violation] = validate('<table><tbody><tr><td></td></tr></tbody></table>');

    expect(violation?.rule).toBe('TABLE_CELL_SHOULD_NOT_BE_EMPTY');
    expect(violation?.severity).toBe('info');
    expect(violation?.scope).toBe('element');
    expect(violation?.messages.title).toBe('Tabelcel is leeg');
  });

  it('flags an empty header cell', () => {
    expect(validate('<table><tbody><tr><th></th></tr></tbody></table>')).toHaveLength(1);
  });

  it('flags a cell holding only whitespace', () => {
    expect(validate('<table><tbody><tr><td> </td></tr></tbody></table>')).toHaveLength(1);
  });

  it('flags every empty cell in the table', () => {
    expect(
      validate('<table><tbody><tr><th>H1</th><th></th></tr><tr><td> </td><td>C2</td></tr></tbody></table>'),
    ).toHaveLength(2);
  });

  it('accepts a cell with content', () => {
    expect(validate('<table><tbody><tr><td>C1</td><th>H1</th></tr></tbody></table>')).toHaveLength(0);
  });

  it('accepts a cell that contains only an element with the img role', () => {
    expect(
      validate('<table><tbody><tr><td><div role="img" aria-label="Kleurblok"></div></td></tr></tbody></table>'),
    ).toHaveLength(0);
  });

  it('ignores elements that are not cells', () => {
    expect(validate('<table><caption></caption><tbody><tr></tr></tbody></table>')).toHaveLength(0);
  });

  it('offers no correction, because removing a cell would break the row', () => {
    expect(validate('<table><tbody><tr><td></td></tr></tbody></table>')[0]).not.toHaveProperty('corrections');
  });
});
