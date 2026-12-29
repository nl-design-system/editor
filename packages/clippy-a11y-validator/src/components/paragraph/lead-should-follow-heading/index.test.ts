import { describe, expect, it } from 'vitest';
import { initializeRuleTest } from '../../../test-helpers/initialize-rule-test.ts';
import { Validator } from '../../../validator.ts';
import { paragraphLeadShouldFollowHeading } from './index.ts';

const LEAD = '<p class="nl-paragraph nl-paragraph--lead">Een paspoort vraag je aan bij de gemeente.</p>';
const TEXT = '<p>Neem je pasfoto mee.</p>';

const { fragment, validate } = initializeRuleTest([paragraphLeadShouldFollowHeading]);

describe('paragraphLeadShouldFollowHeading', () => {
  it('flags a lead with text between it and the heading', () => {
    const [violation] = validate(`<h1>Paspoort</h1>${TEXT}${LEAD}`);

    expect(violation?.rule).toBe('PARAGRAPH_LEAD_SHOULD_FOLLOW_HEADING');
    expect(violation?.severity).toBe('info');
    expect(violation?.scope).toBe('document');
    expect(violation?.element).toBe(fragment.querySelector('.nl-paragraph--lead'));
    expect(violation?.messages.title).toBe('Lead Paragraph staat niet direct onder een kop');
    expect(violation?.corrections).toBeUndefined();
  });

  it.each(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])('accepts a lead directly after an %s', (heading) => {
    expect(validate(`<${heading}>Paspoort</${heading}>${LEAD}`)).toHaveLength(0);
  });

  it.each([
    ['a decorative image', '<div><figure><img alt="" src="x.png"></figure></div>'],
    ['an empty paragraph', '<p> </p>'],
  ])('accepts a lead after a heading and %s', (_scenario, html) => {
    expect(validate(`<h1>Paspoort</h1>${html}${LEAD}`)).toHaveLength(0);
  });

  it.each([
    ['an image with alt text', '<img alt="Een pasfoto" src="x.png">'],
    ['a table of contents', '<aside><h2>Op deze pagina</h2><ul><li><a href="#kosten">Kosten</a></li></ul></aside>'],
  ])('flags a lead after a heading and %s', (_scenario, html) => {
    expect(validate(`<h1>Paspoort</h1>${html}${LEAD}`)).toHaveLength(1);
  });

  it('accepts a lead after a heading group with a subtitle', () => {
    expect(validate(`<hgroup><h1>Paspoort</h1><p>Reisdocumenten</p></hgroup>${LEAD}`)).toHaveLength(0);
  });

  it('accepts a heading and a lead that are nested in different containers', () => {
    expect(validate(`<header><div><h1>Paspoort</h1></div></header><section><div>${LEAD}</div></section>`)).toHaveLength(
      0,
    );
  });

  it('accepts a lead when no heading precedes it', () => {
    expect(validate(`${TEXT}${LEAD}<h2>Kosten</h2>`)).toHaveLength(0);
  });

  it('flags only the second of two leads after a heading', () => {
    const violations = validate(`<h1>Paspoort</h1>${LEAD}${LEAD}`);

    expect(violations.map(({ element }) => element)).toEqual([
      fragment.querySelectorAll('.nl-paragraph--lead').item(1),
    ]);
  });

  it('recognises a lead by the leadParagraphSelector setting', () => {
    const custom = new Validator({
      config: { leadParagraphSelector: '.lead' },
      validations: [paragraphLeadShouldFollowHeading],
    });
    fragment.innerHTML = `<h1>Paspoort</h1>${TEXT}${LEAD}<p class="lead">Inleiding.</p>`;

    expect(custom.validate([fragment]).map(({ element }) => element.className)).toEqual(['lead']);
  });
});
