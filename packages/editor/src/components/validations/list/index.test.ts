import { violation } from '@test/violation';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import type { ValidationsList } from './index';
import './index';

let list: ValidationsList;

const show = async (...titles: string[]) => {
  list.violationsMap = new Map(
    titles.map((title) => {
      const corrections = [{ execute: () => {}, label: `Herstel ${title}`, result: `${title} hersteld` }];
      return [document.createRange(), violation({ corrections, messages: { title } })];
    }),
  );
  await list.updateComplete;
};

const correct = (title: string) => page.getByRole('button', { name: `Herstel ${title}` }).click();

const focusedCard = () =>
  [...list.shadowRoot!.querySelectorAll('clippy-validation-item')].find((item) =>
    item.shadowRoot?.activeElement?.matches('[role="group"]'),
  )?.heading;

beforeEach(async () => {
  list = document.body.appendChild(document.createElement('clippy-validations-list'));
  await show('A', 'B', 'C');
});

afterEach(() => {
  document.body.replaceChildren();
});

describe('<clippy-validations-list> after a correction', () => {
  it('moves focus to the card of the next message', async () => {
    await correct('B');
    await show('A', 'C');

    await expect.poll(focusedCard).toBe('C');
  });

  it('moves focus to the last card when the last message is corrected', async () => {
    await correct('C');
    await show('A', 'B');

    await expect.poll(focusedCard).toBe('B');
  });

  it('moves focus to the empty message when nothing is left', async () => {
    await correct('A');
    await show();

    await expect.poll(() => list.shadowRoot!.activeElement?.textContent).toContain('A hersteld.');
  });

  it('leaves focus where the user moved it in the meantime', async () => {
    const outside = document.body.appendChild(document.createElement('button'));
    await correct('A');
    outside.focus();
    await show('B', 'C');
    await new Promise(requestAnimationFrame);

    expect(document.activeElement).toBe(outside);
  });

  it('replaces the corrected item, so a screen reader does not stay on its button', async () => {
    const corrected = list.shadowRoot!.querySelector('clippy-validation-item')!;
    await correct('A');
    await show('B', 'C');

    expect(corrected.isConnected).toBe(false);
  });

  it('starts the name of the next card with the result, until focus leaves it', async () => {
    const result = () =>
      list.shadowRoot!.querySelector('clippy-validation-item')?.shadowRoot?.querySelector('[role="group"] > [hidden]')
        ?.textContent;
    await correct('A');
    await show('B', 'C');
    await expect.poll(focusedCard).toBe('B');
    expect(result()).toBe('A hersteld.');

    await correct('C');
    await expect.poll(result).toBe('');
  });
});
