import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { linkShouldNotBeEmpty } from './index.ts';

const { fragment, validate, validator } = initializeRuleTest([linkShouldNotBeEmpty]);

describe('linkShouldNotBeEmpty', () => {
  it('flags a link without link text', () => {
    const [violation] = validate('<p><a href="/paspoort"></a></p>');

    expect(violation?.rule).toBe('LINK_SHOULD_NOT_BE_EMPTY');
    expect(violation?.severity).toBe('warning');
    expect(violation?.scope).toBe('element');
    expect(violation?.messages.title).toBe('Er is geen linktekst voor hulpsoftware beschikbaar');
    expect(violation?.messages.solutions).toEqual([
      '<p class="nl-paragraph">Verwijder de link.</p>',
      '<p class="nl-paragraph">Voeg een linktekst toe.</p>',
    ]);
  });

  it('labels its correction', () => {
    const [violation] = validate('<p><a href="/paspoort"></a></p>');

    expect(violation?.corrections?.map(({ label }) => label)).toEqual(['Lege link verwijderen']);
  });

  it('flags a link holding only whitespace', () => {
    expect(validate('<p><a href="/paspoort"> </a></p>')).toHaveLength(1);
  });

  it('accepts a link with text', () => {
    expect(validate('<p><a href="/paspoort">Paspoort aanvragen</a></p>')).toHaveLength(0);
  });

  it('accepts a link whose text is nested in an inline element', () => {
    expect(validate('<p><a href="/paspoort"><strong>Paspoort aanvragen</strong></a></p>')).toHaveLength(0);
  });

  it('ignores elements that are not links', () => {
    expect(validate('<p><span></span></p>')).toHaveLength(0);
  });

  /** name, link content, expected violations — an image names its link through its alt text. */
  const images: [string, string, number][] = [
    [
      'accepts a link whose image alt text names the destination',
      '<img src="badge.png" alt="Paspoort aanvragen" />',
      0,
    ],
    ['accepts a link that pairs an image with text', '<img src="badge.png" alt="" />Paspoort aanvragen', 0],
    ['flags a link whose image has no alt attribute', '<img src="badge.png" />', 1],
    ['flags a link whose image has empty alt text', '<img src="badge.png" alt="" />', 1],
    ['flags a link whose image alt text is only whitespace', '<img src="badge.png" alt="   " />', 1],
  ];

  it.each(images)('%s', (_name, content, expected) => {
    expect(validate(`<p><a href="/paspoort">${content}</a></p>`)).toHaveLength(expected);
  });

  /** name, link markup, expected violations — ARIA names a link that has no text of its own. */
  const ariaNames: [string, string, number][] = [
    [
      'accepts an icon link named by aria-label',
      '<a href="/linkedin" aria-label="LinkedIn"><svg role="presentation"></svg></a>',
      0,
    ],
    ['flags a link whose aria-label is only whitespace', '<a href="/linkedin" aria-label="  "></a>', 1],
    [
      'accepts a link named by aria-labelledby',
      '<span id="linkedin-label">LinkedIn</span><a href="/linkedin" aria-labelledby="linkedin-label"></a>',
      0,
    ],
    [
      'flags a link whose aria-labelledby points to an empty element',
      '<span id="linkedin-label"></span><a href="/linkedin" aria-labelledby="linkedin-label"></a>',
      1,
    ],
    ['flags a link whose aria-labelledby points to nothing', '<a href="/linkedin" aria-labelledby="missing"></a>', 1],
  ];

  it.each(ariaNames)('%s', (_name, markup, expected) => {
    expect(validate(`<p>${markup}</p>`)).toHaveLength(expected);
  });

  it('accepts a link named by aria-labelledby inside a detached element', () => {
    fragment.remove();

    expect(
      validate(
        '<p><span id="linkedin-label">LinkedIn</span><a href="/linkedin" aria-labelledby="linkedin-label"></a></p>',
      ),
    ).toHaveLength(0);
  });

  it('removes the link when corrected', () => {
    const [violation] = validate('<p>Zie <a href="/paspoort"></a>hier</p>');
    violation?.corrections?.[0]?.execute();

    expect(fragment.querySelector('p')?.innerHTML).toBe('Zie hier');
    expect(validator.validate([fragment])).toHaveLength(0);
  });
});
