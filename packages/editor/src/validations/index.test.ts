import {
  coreValidationRules,
  coreValidations,
  defineValidation,
  type Validation,
  type ValidatorConfig,
  validationSeverity,
} from '@nl-design-system-community/clippy-a11y-validator';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ViolationsMap } from '@/types/validation';
import { CustomEvents } from '@/events';
import { runValidation } from './index';

let dom: HTMLElement;

const validate = (markup: string, validations?: readonly Validation[]): ViolationsMap => {
  dom.innerHTML = markup;
  let violations: ViolationsMap = new Map();
  runValidation(dom, validations, (reported) => {
    violations = reported;
  });
  return violations;
};

const rulesIn = (map: ViolationsMap): string[] => [...map.values()].map(({ rule }) => rule);

/**
 * A rule with copy in both locales, so the locale the editor derives from the document is visible
 * in the resolved message. No shipped validation carries English copy, hence a fixture of its own.
 */
const paragraphMustNotBeEmpty = defineValidation({
  condition: () => false,
  messages: {
    en: { title: 'This paragraph is empty.' },
    nl: { title: 'Deze alinea is leeg.' },
  },
  rule: 'PARAGRAPH_MUST_NOT_BE_EMPTY',
  scope: 'element',
  selector: 'p',
  severity: validationSeverity.WARNING,
});

/** A rule no core validation covers, to prove a host can bring its own. */
const paragraphMustNotShout = defineValidation({
  condition: (paragraph) => {
    const text = paragraph.textContent ?? '';
    // An empty paragraph is trivially uppercase; that is the core set's business, not this rule's.
    return text.trim() === '' || text !== text.toUpperCase();
  },
  messages: { nl: { title: 'Deze alinea staat volledig in hoofdletters.' } },
  rule: 'PARAGRAPH_MUST_NOT_SHOUT',
  scope: 'element',
  selector: 'p',
  severity: validationSeverity.WARNING,
});

beforeEach(() => {
  document.documentElement.lang = 'nl';
  dom = document.createElement('div');
  document.body.replaceChildren(dom);
});

describe('runValidation', () => {
  it('reports the violations of the validator package', () => {
    const map = validate('<h1>Titel</h1><p></p>');

    expect(rulesIn(map)).toContain(coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY);
  });

  it('keys every result by a range that selects the offending element', () => {
    const map = validate('<h1>Titel</h1><p></p>');
    const [range, result] = [...map.entries()][0]!;

    expect(range.startContainer).toBe(dom);
    expect(result.range).toBe(range);
    expect(result.element.tagName).toBe('P');
  });

  // Skipped while HEADING_MUST_START_AT_LEVEL_ONE is disabled (#732): without the rule this test asserts nothing.
  it.skip('accepts a document that opens at heading level 1', () => {
    const map = validate('<h1>Titel</h1><p>tekst</p>');

    expect(rulesIn(map)).not.toContain('HEADING_MUST_START_AT_LEVEL_ONE');
  });

  it('passes the config to the rules', () => {
    dom.innerHTML = `<h2>${'a'.repeat(61)}</h2>`;
    const rulesWith = (config?: ValidatorConfig) => {
      let rules: string[] = [];
      runValidation(
        dom,
        [coreValidations.HEADING_SHOULD_NOT_BE_TOO_LONG],
        (reported) => {
          rules = rulesIn(reported);
        },
        config,
      );
      return rules;
    };

    expect(rulesWith()).toEqual([coreValidationRules.HEADING_SHOULD_NOT_BE_TOO_LONG]);
    expect(rulesWith({ maxHeadingLength: 90 })).toEqual([]);
  });

  it('validates nothing when given an empty set', () => {
    expect(validate('<p></p>', []).size).toBe(0);
  });

  it('runs only the named core validations', () => {
    const map = validate('<h1>Titel</h1><h1>Nog een titel</h1><p></p>', [
      coreValidations.HEADING_LEVEL_ONE_MUST_BE_UNIQUE,
    ]);

    expect(rulesIn(map)).toEqual([coreValidationRules.HEADING_LEVEL_ONE_MUST_BE_UNIQUE]);
  });

  it('reports a validation the host brought itself', () => {
    const map = validate('<h1>Titel</h1><p>LET OP</p>', [paragraphMustNotShout]);
    const [violation] = [...map.values()];

    expect(rulesIn(map)).toEqual(['PARAGRAPH_MUST_NOT_SHOUT']);
    expect(violation?.messages.title).toBe('Deze alinea staat volledig in hoofdletters.');
    expect(violation?.range).toBeInstanceOf(Range);
  });

  it('resolves Dutch messages for a document language Clippy has no copy in', () => {
    document.documentElement.lang = 'en';
    const map = validate('<p></p>', [paragraphMustNotBeEmpty]);

    expect([...map.values()][0]?.messages.title).toBe('Deze alinea is leeg.');
  });

  it('runs only the given validations, not the core set as well', () => {
    // The empty paragraph would trip PARAGRAPH_SHOULD_NOT_BE_EMPTY if the core set were included.
    const map = validate('<h1>Titel</h1><p></p>', [paragraphMustNotShout]);

    expect(map.size).toBe(0);
  });

  it('applies the correction of the validator package', () => {
    const map = validate('<h1>Titel</h1><p><b></b></p>');
    [...map.values()]
      .find(({ rule }) => rule === coreValidationRules.PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING)
      ?.corrections?.[0]?.execute();

    expect(dom.innerHTML).toBe('<h1>Titel</h1><p></p>');
  });

  it('opens the image dialog instead of editing the DOM for a missing alt text', () => {
    const opened = vi.fn();
    globalThis.addEventListener(CustomEvents.OPEN_IMAGE_DIALOG, opened);

    const map = validate('<h1>Titel</h1><p><img src="paspoort.png" alt=""></p>');
    const result = [...map.values()].find(({ rule }) => rule === coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT);
    result?.corrections?.[0]?.execute();

    globalThis.removeEventListener(CustomEvents.OPEN_IMAGE_DIALOG, opened);

    expect(result?.corrections?.[0]?.label).toBeTruthy();
    expect(opened).toHaveBeenCalledOnce();
    expect(dom.querySelector('img')).not.toBeNull();
  });

  it('offers to mark an image as decorative after adding an alt text', () => {
    const map = validate('<h1>Titel</h1><p><img src="lijn.png" alt=""></p>');
    const result = [...map.values()].find(({ rule }) => rule === coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT);

    expect(result?.corrections).toHaveLength(2);
    expect(result?.corrections?.[1]?.label).toBe('Markeer als decoratief');
    result?.corrections?.[1]?.execute();
    expect(dom.querySelector('img')).toHaveAttribute('role', 'none');
  });

  it('keeps the alternative corrections of the validator package after the primary one', () => {
    const map = validate('<h1>Titel</h1><p><em>Volledig schuingedrukt.</em></p>');
    const result = [...map.values()].find(
      ({ rule }) => rule === coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC,
    );
    result?.corrections?.[1]?.execute();

    expect(result?.corrections).toHaveLength(2);
    expect(dom.innerHTML).toBe('<h1>Titel</h1><blockquote><p>Volledig schuingedrukt.</p></blockquote>');
  });

  /** Hosts branch on the key being absent, so an uncorrectable violation must not carry one. */
  it('carries no correction for a violation neither side can fix', () => {
    const map = validate('<h1>Titel</h1><p></p>');
    const result = [...map.values()].find(({ rule }) => rule === coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY);

    expect(result).toBeDefined();
    expect(result).not.toHaveProperty('corrections');
  });

  /**
   * Removing the cell would leave the row short and nobody can guess its content, so there is
   * nothing to correct. The author is sent there by the Focus action instead.
   */
  it('offers no correction for an empty table cell', () => {
    const map = validate('<h1>Titel</h1><table><tr><th>Kop</th></tr><tr><td></td></tr></table>');
    const result = [...map.values()].find(({ rule }) => rule === coreValidationRules.TABLE_CELL_SHOULD_NOT_BE_EMPTY);

    expect(result).toBeDefined();
    expect(result).not.toHaveProperty('corrections');
  });
});

describe('violation display', () => {
  const displayOf = (map: ViolationsMap, rule: string): string | undefined =>
    [...map.values()].find((violation) => violation.rule === rule)?.display;

  it('resolves a violation on a link as inline', () => {
    const map = validate('<h1>Titel</h1><p>Ga naar <a href="#">lees meer</a>.</p>');

    expect(displayOf(map, coreValidationRules.LINK_SHOULD_NOT_BE_TOO_GENERIC)).toBe('inline');
  });

  it('resolves a violation on underlined text as inline', () => {
    const map = validate('<h1>Titel</h1><p>Dit is <u>onderstreept</u>.</p>');

    expect(displayOf(map, coreValidationRules.PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT)).toBe('inline');
  });

  it('resolves a violation on a paragraph as block', () => {
    const map = validate('<h1>Titel</h1><p></p>');

    expect(displayOf(map, coreValidationRules.PARAGRAPH_SHOULD_NOT_BE_EMPTY)).toBe('block');
  });

  /** An image is inline-level but holds no text, so it keeps the gutter band instead of a highlight. */
  it('resolves a violation on an image as block', () => {
    const map = validate('<h1>Titel</h1><p><img src="data:," /></p>');

    expect(displayOf(map, coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT)).toBe('block');
  });
});
