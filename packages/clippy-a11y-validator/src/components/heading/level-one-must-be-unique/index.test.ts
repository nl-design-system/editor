import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { headingLevelOneMustBeUnique } from './index.ts';

const { fragment, validate, validator } = initializeRuleTest([headingLevelOneMustBeUnique]);

describe('headingLevelOneMustBeUnique', () => {
  it('flags a second level 1 heading', () => {
    const [violation] = validate('<h1>Eerste</h1><h1>Tweede</h1>');

    expect(violation?.rule).toBe('HEADING_LEVEL_ONE_MUST_BE_UNIQUE');
    expect(violation?.severity).toBe('error');
    expect(violation?.scope).toBe('document');
    expect(violation?.messages.title).toBe('Meer dan één kop van niveau 1 op de pagina');
    expect(violation?.messages.solutions?.join('')).toContain('aansluit op de kop ervoor');
  });

  it('labels its correction', () => {
    const [violation] = validate('<h1>Eerste</h1><h1>Tweede</h1>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Omzetten naar kopniveau 2']);
  });

  it('offers every level up to one below the preceding heading, nearest level 1 first', () => {
    const [violation] = validate('<h1>Eerste</h1><h2>Sectie</h2><h3>Subsectie</h3><h1>Tweede</h1>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual([
      'Omzetten naar kopniveau 2',
      'Omzetten naar kopniveau 3',
      'Omzetten naar kopniveau 4',
    ]);
  });

  it('offers no level beyond 6 when the preceding heading is level 6', () => {
    const [violation] = validate('<h1>Eerste</h1><h6>Diep</h6><h1>Tweede</h1>');

    expect(violation?.corrections?.map(({ label }) => label).at(-1)).toBe('Omzetten naar kopniveau 6');
  });

  it('reports the duplicate, not the first heading', () => {
    expect(validate('<h1>Eerste</h1><h1>Tweede</h1>')[0]?.element.textContent).toBe('Tweede');
  });

  it('flags every duplicate beyond the first', () => {
    expect(validate('<h1>Een</h1><p>tekst</p><h1>Twee</h1><h1>Drie</h1>')).toHaveLength(2);
  });

  it('accepts a document with exactly one level 1', () => {
    expect(validate('<h1>Titel</h1><h2>Kop</h2><p>tekst</p>')).toHaveLength(0);
  });

  it('accepts a document without any level 1', () => {
    expect(validate('<h2>Kop</h2><h3>Subkop</h3>')).toHaveLength(0);
  });

  it('ignores headings at other levels', () => {
    expect(validate('<h2>Een</h2><h2>Twee</h2>')).toHaveLength(0);
  });

  it('counts a level 1 nested in a container', () => {
    expect(validate('<h1>Titel</h1><section><h1>Nog een titel</h1></section>')).toHaveLength(1);
  });

  it('ignores a level 1 outside the validated fragment', () => {
    const outside = document.createElement('h1');
    outside.textContent = 'Paginatitel';
    document.body.replaceChildren(outside, fragment);
    fragment.innerHTML = '<h1>Titel</h1>';

    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('retags the duplicate to a level 2 when corrected', () => {
    const [violation] = validate('<h1>Eerste</h1><h1 id="tweede">Tweede</h1>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.innerHTML).toBe('<h1>Eerste</h1><h2 id="tweede">Tweede</h2>');
    expect(validator.validate([fragment])).toHaveLength(0);
  });
});
