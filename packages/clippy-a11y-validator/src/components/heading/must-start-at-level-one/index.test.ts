import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { Validator } from '../../../validator.ts';
import { headingMustStartAtLevelOne } from './index.ts';

const { fragment, validate, validator } = initializeRuleTest([headingMustStartAtLevelOne], { topHeadingLevel: 1 });

describe('headingMustStartAtLevelOne', () => {
  it('flags a document whose first heading is not a level 1', () => {
    const [violation] = validate('<h2>Kop</h2><p>tekst</p>');

    expect(violation?.rule).toBe('HEADING_MUST_START_AT_LEVEL_ONE');
    expect(violation?.severity).toBe('info');
    expect(violation?.scope).toBe('document');
    expect(violation?.messages.title).toBe('Het document begint niet met kopniveau 1');
    expect(violation?.messages.explanation).toBe(
      '<p class="nl-paragraph">Het document begint met kopniveau <strong>2</strong> in plaats van kopniveau 1.</p>',
    );
    expect(violation?.messages.solutions).toEqual(['<p class="nl-paragraph">Maak van deze kop een kopniveau 1.</p>']);
  });

  it('labels its correction', () => {
    const [violation] = validate('<h2>Kop</h2><p>tekst</p>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Omzetten naar kopniveau 1']);
  });

  it('reports the offending heading, not the first block', () => {
    const [violation] = validate('<p>inleiding</p><h3>Kop</h3>');

    expect(violation?.element.tagName).toBe('H3');
  });

  it('interpolates the level of the offending heading', () => {
    expect(validate('<h4>Kop</h4>')[0]?.messages.explanation).toContain('<strong>4</strong>');
  });

  it('accepts a document that starts with a level 1', () => {
    expect(validate('<h1>Titel</h1><h2>Kop</h2><p>tekst</p>')).toHaveLength(0);
  });

  it('accepts a level 1 that is preceded by other content', () => {
    expect(validate('<nav>menu</nav><p>inleiding</p><h1>Titel</h1>')).toHaveLength(0);
  });

  it('only reports the first heading', () => {
    expect(validate('<h2>Een</h2><h3>Twee</h3><h4>Drie</h4>')).toHaveLength(1);
  });

  it('looks through containers to find the first heading', () => {
    expect(validate('<section><h2>Kop</h2></section>')).toHaveLength(1);
  });

  it('does not report a document without any headings', () => {
    expect(validate('<p>alleen tekst</p><ul><li>item</li></ul>')).toHaveLength(0);
  });

  it("does not report content below the page's own level 1, the default", () => {
    const below = new Validator({ validations: [headingMustStartAtLevelOne] });
    fragment.innerHTML = '<h2>Kop</h2><p>tekst</p>';

    expect(below.validate([fragment])).toHaveLength(0);
  });

  it('retags the heading to a level 1 when corrected', () => {
    const [violation] = validate('<h2 id="kop">Kop</h2><p>tekst</p>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.innerHTML).toBe('<h1 id="kop">Kop</h1><p>tekst</p>');
    expect(validator.validate([fragment])).toHaveLength(0);
  });
});
