import { violation } from '@test/violation';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import type { ValidationItem } from '@/components/validations/validation-item';
import { CustomEvents } from '@/events';
import type { ValidationsList } from './index';
import './index';

let list: ValidationsList;

const show = async (titles: string[], getResult = (title: string): string | undefined => `${title} corrected`) => {
  list.violationsMap = new Map(
    titles.map((title) => {
      const corrections = [{ execute: () => {}, label: `Correct ${title}`, result: getResult(title) }];
      return [document.createRange(), violation({ corrections, messages: { title } })];
    }),
  );
  await list.updateComplete;
};

const correct = (title: string) => page.getByRole('button', { name: `Correct ${title}` }).click();

const closeResult = () => page.getByRole('button', { name: 'Close message' }).click();

const cardTitle = (card: Element) => ('result' in card ? card.result : (card as ValidationItem).heading);

const cards = () =>
  [...list.shadowRoot!.querySelectorAll('clippy-validation-item, clippy-correction-result')].map(cardTitle);

const focusedCard = () => {
  const card = list.shadowRoot!.activeElement;
  return card?.shadowRoot?.activeElement?.matches('[role="group"]') ? cardTitle(card) : undefined;
};

const closeDrawer = async (identifier: string) => {
  globalThis.dispatchEvent(
    new CustomEvent(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, { detail: { identifier, open: false } }),
  );
  await list.updateComplete;
};

beforeEach(async () => {
  list = document.body.appendChild(document.createElement('clippy-validations-list'));
  await show(['A', 'B', 'C']);
});

afterEach(() => {
  document.body.replaceChildren();
});

describe('<clippy-validations-list> after a correction', () => {
  it('focuses the result in the place of the corrected message, and the next message once it is closed', async () => {
    await correct('B');
    await show(['A', 'C']);
    await expect.poll(focusedCard).toBe('B corrected');
    expect(cards()).toEqual(['A', 'B corrected', 'C']);

    await closeResult();
    await expect.poll(focusedCard).toBe('C');
    expect(cards()).toEqual(['A', 'C']);
  });

  it('focuses the last message once a result at the end is closed', async () => {
    await correct('C');
    await show(['A', 'B']);
    await closeResult();

    await expect.poll(focusedCard).toBe('B');
  });

  it('shows the result with the empty message, which gets focus once the result is closed', async () => {
    await correct('A');
    await show([]);
    await expect.poll(focusedCard).toBe('A corrected');
    await expect.element(page.getByText('No validation issues found')).toBeVisible();

    await closeResult();
    await expect.poll(() => list.shadowRoot!.activeElement?.textContent).toContain('No validation issues found');
  });

  it('focuses the next message when the correction has no result', async () => {
    await show(['A', 'B', 'C'], () => undefined);
    await correct('B');
    await show(['A', 'C']);

    await expect.poll(focusedCard).toBe('C');
    expect(cards()).toEqual(['A', 'C']);
  });

  it('leaves focus where the user moved it in the meantime', async () => {
    const outside = document.body.appendChild(document.createElement('button'));
    await correct('A');
    outside.focus();
    await show(['B', 'C']);
    await new Promise(requestAnimationFrame);

    expect(document.activeElement).toBe(outside);
    expect(cards()).toEqual(['A corrected', 'B', 'C']);
  });

  it('replaces the corrected item, so a screen reader does not stay on its button', async () => {
    const corrected = list.shadowRoot!.querySelector('clippy-validation-item')!;
    await correct('A');
    await show(['B', 'C']);

    expect(corrected.isConnected).toBe(false);
  });
});

describe('<clippy-validations-list> when the result of a correction is outdated', () => {
  it('shows no result when the filter changes before the violations are updated', async () => {
    await correct('A');
    list.severity = 'error';
    await list.updateComplete;
    await show(['B', 'C']);

    expect(cards()).toEqual(['B', 'C']);
  });

  it('removes the result on a later validation, but not while it has focus', async () => {
    await correct('A');
    await show(['B', 'C']);
    await expect.poll(focusedCard).toBe('A corrected');

    await show(['B', 'C']);
    expect(cards()).toContain('A corrected');

    document.body.appendChild(document.createElement('button')).focus();
    await show(['B', 'C']);
    expect(cards()).toEqual(['B', 'C']);
  });

  it('removes the result when its own drawer closes', async () => {
    list.identifier = 'own';
    await correct('A');
    await show(['B', 'C']);

    await closeDrawer('other');
    expect(cards()).toContain('A corrected');

    await closeDrawer('own');
    expect(cards()).toEqual(['B', 'C']);
  });
});
