import * as documentationComponentRules from '@nl-design-system-unstable/documentation/dist/component-rules.json' with { type: 'json' };
import { describe, expect, it } from 'vitest';
import type { Validation } from '../types/validation.ts';
import { DocumentContext } from '../document-context.ts';
import { coreValidationRules, coreValidations } from './index.ts';

const solutionIdsByRuleId = new Map(
  documentationComponentRules.rules.map(({ id, solutions }) => [id, solutions.map((solution) => solution.id)]),
);

/** Corrections that depend on the document are resolved after a run of headings, so each heading level is offered. */
const correctionsOf = ({ corrections }: Validation) => {
  if (typeof corrections !== 'function') return corrections ?? [];

  const fragment = document.createElement('div');
  fragment.innerHTML = '<h1>a</h1><h2>b</h2><h3>c</h3><p>d</p>';
  const element = fragment.lastElementChild as HTMLElement;
  return corrections(element, new DocumentContext([fragment]).for(element));
};

describe('the core registry', () => {
  it('implements every declared rule', () => {
    expect(Object.keys(coreValidations).sort()).toEqual(Object.keys(coreValidationRules).sort());
  });

  /**
   * Components spread their rules into one flat object, so two different validations claiming the same key
   * would silently drop one of them. `list-item-should-not-be-empty` is deliberately shared between the two
   * list components — that collapses to a single entry because it is the same validation object.
   */
  it('keys every validation by its own rule', () => {
    const mismatched = Object.entries(coreValidations).filter(([key, validation]) => validation.rule !== key);

    expect(mismatched).toEqual([]);
  });

  it('points every correction that names a solution at one of its own rule', () => {
    const misplaced = Object.values(coreValidations).flatMap((validation) => {
      const { documentationId, rule } = validation;
      return documentationId === undefined
        ? []
        : correctionsOf(validation)
            .filter(({ solutionId }) => solutionId !== undefined)
            .filter(({ solutionId }) => !solutionIdsByRuleId.get(documentationId)?.includes(solutionId!))
            .map(({ solutionId }) => ({ rule, solutionId }));
    });

    expect(misplaced).toEqual([]);
  });
});
