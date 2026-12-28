import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { Validator } from '../../../validator.ts';
import { paragraphShouldNotResembleHeading } from '../should-not-resemble-heading/index.ts';
import { paragraphShouldNotBeEntirelyBold } from './index.ts';

const LONG = 'Deze alinea is volledig dikgedrukt en veel te lang om nog als een kop te kunnen doorgaan.';
const INTRO = '<p>Inleiding.</p>';

const { fragment, validate, validator } = initializeRuleTest([paragraphShouldNotBeEntirelyBold]);

describe('paragraphShouldNotBeEntirelyBold', () => {
  it('flags a long paragraph that is entirely bold', () => {
    const [violation] = validate(`${INTRO}<p><strong>${LONG}</strong></p>`);

    expect(violation?.rule).toBe('PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD');
    expect(violation?.severity).toBe('warning');
    expect(violation?.scope).toBe('document');
    expect(violation?.messages.title).toBe('Hele alinea is dikgedrukt');
    expect(violation?.messages.solutions?.join('')).toContain('alleen voor de woorden');
  });

  it('accepts an entirely bold first paragraph as a lead', () => {
    expect(validate(`<h1>Titel</h1><p><b class="nl-paragraph__lead">${LONG}</b></p><p>${LONG}</p>`)).toHaveLength(0);
  });

  it('accepts an entirely bold lead after a paragraph in the heading group', () => {
    expect(
      validate(
        `<hgroup><h1>Titel</h1><p><span>Community</span></p></hgroup><p><b class="nl-paragraph__lead">${LONG}</b></p>`,
      ),
    ).toHaveLength(0);
  });

  it('accepts an entirely bold first paragraph after every heading', () => {
    expect(
      validate(`<h1>Titel</h1><p><b>${LONG}</b></p><p>${LONG}</p><h2>Sectie</h2><p><b>${LONG}</b></p><p>${LONG}</p>`),
    ).toHaveLength(0);
  });

  it('flags an entirely bold paragraph after the first paragraph of a section', () => {
    expect(validate(`<h1>Titel</h1><p>${LONG}</p><h2>Sectie</h2><p>${LONG}</p><p><b>${LONG}</b></p>`)).toHaveLength(1);
  });

  it('flags an entirely bold paragraph after the first', () => {
    expect(validate(`<p><b>${LONG}</b></p><p><b>${LONG}</b></p>`)).toHaveLength(1);
  });

  it('accepts a paragraph with bold and plain text', () => {
    expect(validate(`<p><strong>Dik</strong> en gewoon, ${LONG}</p>`)).toHaveLength(0);
  });

  it('accepts an empty paragraph', () => {
    expect(validate('<p> </p>')).toHaveLength(0);
  });

  it('flags a paragraph whose bold text is wrapped in another inline element', () => {
    expect(validate(`${INTRO}<p><em><strong>${LONG}</strong></em></p>`)).toHaveLength(1);
  });

  it('ignores elements that are not paragraphs', () => {
    expect(validate(`<div><strong>${LONG}</strong></div>`)).toHaveLength(0);
  });

  it('unwraps the bold children when corrected', () => {
    const [violation] = validate(`${INTRO}<p><strong>${LONG}</strong> <b>${LONG}</b></p>`);
    violation?.corrections?.[0]?.execute();

    expect(fragment.querySelector('p:last-child')?.innerHTML).toBe(`${LONG} ${LONG}`);
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('offers removing the bold first, then converting to a heading at each level', () => {
    const [violation] = validate(`<h2>Sectie</h2>${INTRO}<p><strong>${LONG}</strong></p>`);

    expect(violation?.corrections?.map(({ label }) => label)).toEqual([
      'Dikgedrukt verwijderen',
      'Omzetten naar kopniveau 3',
      'Omzetten naar kopniveau 2',
    ]);
  });

  it('offers only removing the bold when no heading precedes it', () => {
    const [violation] = validate(`${INTRO}<p><strong>${LONG}</strong></p>`);

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Dikgedrukt verwijderen']);
  });

  it('converts the paragraph to a heading one level below the preceding heading', () => {
    const [violation] = validate(`<h2>Sectie</h2>${INTRO}<p><strong>${LONG}</strong></p>`);
    violation?.corrections?.[1]?.execute();

    expect(fragment.innerHTML).toBe(`<h2>Sectie</h2>${INTRO}<h3>${LONG}</h3>`);
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('accepts an entirely bold paragraph with the lead class', () => {
    expect(validate(`<h1>Titel</h1><p class="nl-paragraph nl-paragraph--lead"><b>${LONG}</b></p>`)).toHaveLength(0);
  });

  it('flags an entirely bold paragraph after a lead', () => {
    expect(
      validate(`<h1>Titel</h1><p class="nl-paragraph--lead"><b>${LONG}</b></p><p><b>${LONG}</b></p>`),
    ).toHaveLength(1);
  });

  it('recognises a lead by the leadParagraphSelector setting', () => {
    const custom = new Validator({
      config: { leadParagraphSelector: '.lead' },
      validations: [paragraphShouldNotBeEntirelyBold],
    });
    fragment.innerHTML = `${INTRO}<p class="lead"><b>${LONG}</b></p><p class="nl-paragraph--lead"><b>${LONG}</b></p>`;

    expect(custom.validate([fragment]).map(({ element }) => element.className)).toEqual(['nl-paragraph--lead']);
  });

  describe('leaves the heading-like paragraphs to paragraphShouldNotResembleHeading', () => {
    it('accepts a short paragraph that is entirely bold', () => {
      expect(validate('<p><strong>Wat neemt u mee?</strong></p>')).toHaveLength(0);
    });

    it('accepts a paragraph of exactly 60 characters', () => {
      expect(validate(`<p><strong>${'a'.repeat(60)}</strong></p>`)).toHaveLength(0);
    });

    it('flags a paragraph of exactly 61 characters', () => {
      expect(validate(`${INTRO}<p><strong>${'a'.repeat(61)}</strong></p>`)).toHaveLength(1);
    });

    it('reports one rule per bold paragraph when both rules run', () => {
      const both = new Validator({
        validations: [paragraphShouldNotBeEntirelyBold, paragraphShouldNotResembleHeading],
      });
      fragment.innerHTML = `<p><strong>Wat neemt u mee?</strong></p><p><strong>${LONG}</strong></p>`;

      expect(both.validate([fragment]).map((violation) => violation.rule)).toEqual([
        'PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING',
        'PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD',
      ]);
    });
  });
});
