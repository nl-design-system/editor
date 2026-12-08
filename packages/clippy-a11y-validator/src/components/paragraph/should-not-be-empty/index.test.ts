import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { paragraphShouldNotBeEmpty } from './index.ts';

const { validate } = initializeRuleTest([paragraphShouldNotBeEmpty]);

describe('paragraphShouldNotBeEmpty', () => {
  it('flags an empty paragraph', () => {
    const [violation] = validate('<p></p>');

    expect(violation?.rule).toBe('PARAGRAPH_SHOULD_NOT_BE_EMPTY');
    expect(violation?.severity).toBe('info');
    expect(violation?.scope).toBe('element');
    expect(violation?.messages.title).toBe('Alinea heeft geen inhoud');
    expect(violation?.messages.solutions).toEqual(['<p class="nl-paragraph">Verwijder de lege alinea.</p>']);
  });

  it('flags a paragraph that contains only whitespace', () => {
    expect(validate('<p>   </p>')).toHaveLength(1);
  });

  it('flags a paragraph that contains only a line break', () => {
    expect(validate('<p><br></p>')).toHaveLength(1);
  });

  it('accepts a paragraph with text', () => {
    expect(validate('<p>tekst</p>')).toHaveLength(0);
  });

  it('accepts a paragraph whose text is nested in an inline element', () => {
    expect(validate('<p><strong>tekst</strong></p>')).toHaveLength(0);
  });

  it('accepts a paragraph that contains only an image', () => {
    expect(validate('<p><img src="foto.png" alt="Foto"></p>')).toHaveLength(0);
  });

  it('accepts a paragraph that contains only a form control', () => {
    expect(validate('<p><input type="email"></p>')).toHaveLength(0);
    expect(validate('<p><textarea></textarea></p>')).toHaveLength(0);
  });

  it('ignores elements that are not paragraphs', () => {
    expect(validate('<div></div>')).toHaveLength(0);
  });

  it('offers no correction', () => {
    expect(validate('<p></p>')[0]).not.toHaveProperty('corrections');
  });
});
