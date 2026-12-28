import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { Validator } from '../../../validator.ts';
import { paragraphShouldNotResembleHeading } from './index.ts';

const { fragment, validate, validator } = initializeRuleTest([paragraphShouldNotResembleHeading]);

describe('paragraphShouldNotResembleHeading', () => {
  it('flags a short, entirely bold paragraph', () => {
    const [violation] = validate('<p><strong>Wat neemt u mee?</strong></p>');

    expect(violation?.rule).toBe('PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING');
    expect(violation?.severity).toBe('info');
    expect(violation?.scope).toBe('document');
    expect(violation?.messages.title).toBe('Alinea ziet eruit als een kop');
    expect(violation?.messages.solutions?.join('')).toContain('Verander de alinea in een kop.');
  });

  it('offers one level below the preceding heading first, then the same level', () => {
    const [violation] = validate('<h2>Kosten</h2><p><strong>Wat neemt u mee?</strong></p>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual([
      'Omzetten naar kopniveau 3',
      'Omzetten naar kopniveau 2',
    ]);
  });

  it('offers no correction when no heading precedes it', () => {
    const [violation] = validate('<p><strong>Wat neemt u mee?</strong></p>');

    expect(violation?.rule).toBe('PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING');
    expect(violation?.corrections).toBeUndefined();
  });

  it('never offers level 1 after the title', () => {
    const [violation] = validate('<h1>Titel</h1><p><strong>Wat neemt u mee?</strong></p>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Omzetten naar kopniveau 2']);
  });

  it('treats b the same as strong', () => {
    expect(validate('<p><b>Wat neemt u mee?</b></p>')).toHaveLength(1);
  });

  it('flags bold text wrapped in another inline element', () => {
    expect(validate('<p><em><strong>Wat neemt u mee?</strong></em></p>')).toHaveLength(1);
  });

  it('flags a paragraph split across several bold elements', () => {
    expect(validate('<p><strong>Let op:</strong> <strong>neem uw paspoort mee.</strong></p>')).toHaveLength(1);
  });

  it('accepts a paragraph with mixed bold and plain text', () => {
    expect(validate('<p><strong>Dik</strong> en gewoon</p>')).toHaveLength(0);
  });

  it('accepts a long entirely bold paragraph', () => {
    const long = 'Dit is een lange alinea die volledig dikgedrukt is en daarom niet op een kop lijkt.';
    expect(long.length).toBeGreaterThan(60);
    expect(validate(`<p><strong>${long}</strong></p>`)).toHaveLength(0);
  });

  it('accepts a paragraph of exactly 61 characters', () => {
    expect(validate(`<p><strong>${'a'.repeat(61)}</strong></p>`)).toHaveLength(0);
  });

  it('flags a paragraph of exactly 60 characters', () => {
    expect(validate(`<p><strong>${'a'.repeat(60)}</strong></p>`)).toHaveLength(1);
  });

  it('accepts an empty paragraph', () => {
    expect(validate('<p> </p>')).toHaveLength(0);
  });

  it('ignores elements that are not paragraphs', () => {
    expect(validate('<div><strong>Wat neemt u mee?</strong></div>')).toHaveLength(0);
  });

  it('converts the paragraph to a heading one level below the preceding heading', () => {
    const [violation] = validate('<h2>Kosten</h2><p><strong>Wat neemt u mee?</strong></p>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.innerHTML).toBe('<h2>Kosten</h2><h3>Wat neemt u mee?</h3>');
    expect(validator.validate([fragment])).toHaveLength(0);
  });

  it('converts to the same level as the preceding heading with the second correction', () => {
    const [violation] = validate('<h2>Kosten</h2><p><strong>Wat neemt u mee?</strong></p>');
    violation?.corrections?.[1]?.execute();

    expect(fragment.innerHTML).toBe('<h2>Kosten</h2><h2>Wat neemt u mee?</h2>');
  });

  it('does not propose a level beyond 6', () => {
    const [violation] = validate('<h6>Diep</h6><p><strong>Nog dieper</strong></p>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.innerHTML).toBe('<h6>Diep</h6><h6>Nog dieper</h6>');
  });

  it('drops the bold formatting from the resulting heading', () => {
    const [violation] = validate('<h2>Kosten</h2><p><strong>Wat neemt u mee?</strong></p>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.querySelector('strong')).toBeNull();
  });

  it('accepts a short bold paragraph with the lead class', () => {
    const lead = '<p class="nl-paragraph nl-paragraph--lead"><b>Kort en krachtig.</b></p>';

    expect(validate(`<h1>Titel</h1>${lead}<p>Inleiding.</p>${lead}`)).toHaveLength(0);
  });

  it('flags a short bold paragraph without the lead class', () => {
    expect(validate('<h2>Kosten</h2><p><b>Wat neemt u mee?</b></p>')).toHaveLength(1);
  });

  it('recognises a lead by the leadParagraphSelector setting', () => {
    const custom = new Validator({
      config: { leadParagraphSelector: '.lead' },
      validations: [paragraphShouldNotResembleHeading],
    });
    fragment.innerHTML =
      '<p class="lead"><b>Kort en krachtig.</b></p><p class="nl-paragraph--lead"><b>Wat neemt u mee?</b></p>';

    expect(custom.validate([fragment]).map(({ element }) => element.className)).toEqual(['nl-paragraph--lead']);
  });
});
