import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { Validator } from '../../../validator.ts';
import { paragraphShouldNotResembleHeading } from '../should-not-resemble-heading/index.ts';
import { paragraphShouldNotBeEntirelyBold } from './index.ts';

const LONG = 'Deze alinea is volledig dikgedrukt en veel te lang om nog als een kop te kunnen doorgaan.';

const { fragment, validate, validator } = initializeRuleTest([paragraphShouldNotBeEntirelyBold]);

describe('paragraphShouldNotBeEntirelyBold', () => {
  it('flags a long paragraph that is entirely bold', () => {
    const [violation] = validate(`<p>Inleiding.</p><p><strong>${LONG}</strong></p>`);

    expect(violation?.rule).toBe('PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD');
    expect(violation?.severity).toBe('warning');
    expect(violation?.scope).toBe('document');
    expect(violation?.messages.title).toBe('Hele alinea is dikgedrukt');
    expect(violation?.messages.solutions?.join('')).toContain('alleen voor de woorden');
  });

  it('accepts a paragraph with bold and plain text', () => {
    expect(validate(`<p><strong>Dik</strong> en gewoon, ${LONG}</p>`)).toHaveLength(0);
  });

  it('accepts an empty paragraph', () => {
    expect(validate('<p> </p>')).toHaveLength(0);
  });

  it('flags a paragraph whose bold text is wrapped in another inline element', () => {
    expect(validate(`<p>Inleiding.</p><p><em><strong>${LONG}</strong></em></p>`)).toHaveLength(1);
  });

  it('ignores elements that are not paragraphs', () => {
    expect(validate(`<div><strong>${LONG}</strong></div>`)).toHaveLength(0);
  });

  it('accepts a bold lead as the first paragraph', () => {
    expect(
      validate(
        `<h1>Titel</h1><p class="nl-paragraph nl-paragraph--lead"><b class="nl-paragraph__lead">${LONG}</b></p>`,
      ),
    ).toHaveLength(0);
  });

  it('unwraps the bold children when corrected', () => {
    const [violation] = validate(`<p>Inleiding.</p><p><strong>${LONG}</strong> <b>${LONG}</b></p>`);
    violation?.corrections?.[0]?.execute();

    expect(fragment.querySelector('p:last-of-type')?.innerHTML).toBe(`${LONG} ${LONG}`);
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('offers removing the bold first and converting to a heading second', () => {
    const [violation] = validate(`<p>Inleiding.</p><p><strong>${LONG}</strong></p>`);

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Dikgedrukt verwijderen', 'Omzetten naar kop']);
  });

  it('converts the paragraph to a heading one level below the preceding heading', () => {
    const [violation] = validate(`<p>Inleiding.</p><h2>Sectie</h2><p><strong>${LONG}</strong></p>`);
    violation?.corrections?.[1]?.execute();

    expect(fragment.innerHTML).toBe(`<p>Inleiding.</p><h2>Sectie</h2><h3>${LONG}</h3>`);
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  describe('leaves the heading-like paragraphs to paragraphShouldNotResembleHeading', () => {
    it('accepts a short paragraph that is entirely bold', () => {
      expect(validate('<p><strong>Wat neemt u mee?</strong></p>')).toHaveLength(0);
    });

    it('accepts a paragraph of exactly 60 characters', () => {
      expect(validate(`<p><strong>${'a'.repeat(60)}</strong></p>`)).toHaveLength(0);
    });

    it('flags a paragraph of exactly 61 characters', () => {
      expect(validate(`<p>Inleiding.</p><p><strong>${'a'.repeat(61)}</strong></p>`)).toHaveLength(1);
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
