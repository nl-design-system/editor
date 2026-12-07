import { describe, expect, it } from 'vitest';
import fixture from '../cli/fixtures/document.html?raw';
import { coreValidations } from './components/index.ts';
import { defaultSettings } from './settings.ts';

const fixtureDocument = new DOMParser().parseFromString(fixture, 'text/html');

const elementValidations = Object.values(coreValidations).filter((validation) => validation.scope === 'element');

// An element validation reads only its element and what it contains.
describe('element scope', () => {
  it.each(elementValidations.map((validation) => [validation.rule, validation] as const))(
    '%s judges an element the same when it is detached from the document',
    (_rule, validation) => {
      const elements = [...fixtureDocument.body.querySelectorAll<HTMLElement>(validation.selector)];

      expect(elements.length).toBeGreaterThan(0);
      const context = { settings: defaultSettings };

      expect(elements.map((element) => validation.condition(element.cloneNode(true) as HTMLElement, context))).toEqual(
        elements.map((element) => validation.condition(element, context)),
      );
    },
  );
});
