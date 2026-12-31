import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { imageMustHaveAltText } from './index.ts';

const { fragment, validate } = initializeRuleTest([imageMustHaveAltText]);

describe('imageMustHaveAltText', () => {
  it('flags an image without an alt attribute', () => {
    const [violation] = validate('<p><img src="paspoort.png"></p>');

    expect(violation?.rule).toBe('IMAGE_MUST_HAVE_ALT_TEXT');
    expect(violation?.severity).toBe('info');
    expect(violation?.scope).toBe('element');
    expect(violation?.messages.title).toBe('Deze afbeelding heeft geen alternatieve tekst.');
    expect(violation?.messages.solutions?.join('')).toContain('Beschrijf in de alternatieve tekst');
  });

  it('flags an image with an empty alt attribute', () => {
    expect(validate('<p><img src="paspoort.png" alt=""></p>')).toHaveLength(1);
  });

  it('flags an image whose alt attribute is only whitespace', () => {
    expect(validate('<p><img src="paspoort.png" alt="  "></p>')).toHaveLength(1);
  });

  it('accepts an image with a descriptive alt attribute', () => {
    expect(validate('<p><img src="paspoort.png" alt="Een Nederlands paspoort"></p>')).toHaveLength(0);
  });

  it('flags every image without alt text', () => {
    expect(
      validate('<p><img src="a.png"><img src="b.png" alt="Beschrijving"><img src="c.png" alt=""></p>'),
    ).toHaveLength(2);
  });

  it('ignores elements that are not images', () => {
    expect(validate('<p><svg></svg></p>')).toHaveLength(0);
  });

  it.each(['role="none"', 'aria-hidden="true"'])('accepts a decorative image with %s', (attribute) => {
    expect(validate(`<p><img src="lijn.png" ${attribute}></p>`)).toHaveLength(0);
    expect(validate(`<p><img src="lijn.png" alt="" ${attribute}></p>`)).toHaveLength(0);
  });

  it.each(['role="img"', 'aria-hidden="false"'])('flags an image without alt text with %s', (attribute) => {
    expect(validate(`<p><img src="paspoort.png" ${attribute}></p>`)).toHaveLength(1);
  });

  it('offers to mark the image as decorative', () => {
    const [violation] = validate('<p><img src="lijn.png"></p>');
    expect(violation?.corrections).toHaveLength(1);
    expect(violation?.corrections?.[0]?.label).toBe('Markeer als decoratief');

    violation?.corrections?.[0]?.execute();

    const image = fragment.querySelector('img');
    expect(image?.getAttribute('role')).toBe('none');
    expect(image?.getAttribute('alt')).toBe('');
    expect(validate(fragment.innerHTML)).toHaveLength(0);
  });
});
