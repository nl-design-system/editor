import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { Validator } from '../../../validator.ts';
import { headingLevelMustNotSkip } from './index.ts';

const { fragment, validate, validator } = initializeRuleTest([headingLevelMustNotSkip]);

describe('headingLevelMustNotSkip', () => {
  it('flags a heading that skips a level', () => {
    const [violation] = validate('<h1>Titel</h1><h3>Kop</h3>');

    expect(violation?.rule).toBe('HEADING_LEVEL_MUST_NOT_SKIP');
    expect(violation?.severity).toBe('warning');
    expect(violation?.scope).toBe('document');
    expect(violation?.messages.title).toBe('Koppen slaan een of meer niveaus over');
    expect(violation?.messages.explanation).toBe(
      '<p class="nl-paragraph">Kopniveau <strong>3</strong> volgt direct op kopniveau <strong>1</strong></p>',
    );
    expect(violation?.messages.solutions).toEqual([
      '<p class="nl-paragraph">Kies een kopniveau dat aansluit op kopniveau <strong>1</strong>: één niveau dieper voor een onderliggende kop, of hetzelfde of een hoger niveau voor een nieuwe sectie.</p>',
    ]);
  });

  it('offers one level below the preceding heading first, then the same level', () => {
    const [violation] = validate('<h2>Kosten</h2><h4>Kop</h4>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual([
      'Omzetten naar kopniveau 3',
      'Omzetten naar kopniveau 2',
    ]);
  });

  it('offers every level that closes a section, nearest the current level first', () => {
    const [violation] = validate('<h1>1</h1><h2>2</h2><h3>3</h3><h4>4</h4><h5>5</h5><h6>6</h6><h4>4</h4><h6>6</h6>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual([
      'Omzetten naar kopniveau 5',
      'Omzetten naar kopniveau 4',
      'Omzetten naar kopniveau 3',
      'Omzetten naar kopniveau 2',
    ]);
  });

  it('never offers level 1, so a skip below the title has a single correction', () => {
    const [violation] = validate('<h1>Titel</h1><h3>Kop</h3>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Omzetten naar kopniveau 2']);
  });

  it('labels its corrections in English', () => {
    const [violation] = new Validator({ locale: 'en', validations: [headingLevelMustNotSkip] }).validate([
      Object.assign(document.createElement('div'), { innerHTML: '<h2>Kosten</h2><h4>Kop</h4>' }),
    ]);

    expect(violation?.corrections?.map(({ label }) => label)).toEqual([
      'Change to heading level 3',
      'Change to heading level 2',
    ]);
  });

  it('reports the levels involved in the payload', () => {
    expect(validate('<h2>Kop</h2><h5>Diep</h5>')[0]?.payload).toEqual({
      headingLevel: 5,
      precedingHeadingLevel: 2,
    });
  });

  it('accepts a heading order that descends one level at a time', () => {
    expect(validate('<h1>Een</h1><h2>Twee</h2><h3>Drie</h3>')).toHaveLength(0);
  });

  it('accepts a heading that returns to a higher level', () => {
    expect(validate('<h1>Een</h1><h2>Twee</h2><h3>Drie</h3><h2>Vier</h2>')).toHaveLength(0);
  });

  it('accepts repeated headings at the same level', () => {
    expect(validate('<h2>Een</h2><h2>Twee</h2>')).toHaveLength(0);
  });

  it('never flags the first heading, whatever its level', () => {
    expect(validate('<h4>Kop</h4>')).toHaveLength(0);
  });

  it('compares against the nearest preceding heading, across containers', () => {
    expect(validate('<section><h2>Kosten</h2></section><h4>Kop</h4>')).toHaveLength(1);
  });

  it('accepts the first heading of a section, whatever the headings before the section', () => {
    expect(validate('<h2>Referenties</h2><section role="note"><h4>Belangrijk</h4></section>')).toHaveLength(0);
  });

  it('flags a skip within a section', () => {
    expect(validate('<h1>Titel</h1><section><h2>Kosten</h2><h4>Kop</h4></section>')).toHaveLength(1);
  });

  it('flags each skip separately', () => {
    expect(validate('<h1>Een</h1><h3>Twee</h3><h5>Drie</h5>')).toHaveLength(2);
  });

  it('ignores headings outside the validated fragment', () => {
    const outside = document.createElement('h1');
    outside.textContent = 'Paginatitel';
    document.body.replaceChildren(outside, fragment);
    fragment.innerHTML = '<h4>Kop</h4>';

    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('retags the heading to the same level as the preceding heading with the second correction', () => {
    const [violation] = validate('<h2>Kosten</h2><h4 id="kop">Kop</h4>');
    violation?.corrections?.[1]?.execute();

    expect(fragment.innerHTML).toBe('<h2>Kosten</h2><h2 id="kop">Kop</h2>');
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('retags the heading to the expected level when corrected', () => {
    const [violation] = validate('<h1>Titel</h1><h4 id="kop">Kop</h4>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.innerHTML).toBe('<h1>Titel</h1><h2 id="kop">Kop</h2>');
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('does not propose a level beyond 6', () => {
    expect(validate('<h6>Diep</h6><h6>Nog dieper</h6>')).toHaveLength(0);
  });
});
