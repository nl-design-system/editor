import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ClippyAltTextWizard } from './index.ts';
import './index.ts';

describe('<clippy-alt-text-wizard>', () => {
  let wizard: ClippyAltTextWizard;

  const root = () => wizard.shadowRoot!;

  const questionId = () => root().querySelector<HTMLInputElement>('input[type="radio"]')?.name;

  const radio = (value: 'yes' | 'no') =>
    root().querySelector<HTMLInputElement>(`input[type="radio"][value="${value}"]`)!;

  const button = (name: string) =>
    [...root().querySelectorAll('clippy-button')].find((el) => el.textContent?.trim() === name)!;

  const expectQuestion = async (id: string) => {
    await vi.waitFor(() => expect(questionId()).toBe(id));
  };

  const answer = async (value: 'yes' | 'no') => {
    radio(value).click();
    await wizard.updateComplete;
    button('Next step').click();
    await wizard.updateComplete;
  };

  const goBack = async () => {
    button('Back').click();
    await wizard.updateComplete;
  };

  const selection = () => ({ no: radio('no').checked, yes: radio('yes').checked });

  beforeEach(async () => {
    wizard = document.createElement('clippy-alt-text-wizard');
    wizard.lang = 'en';
    document.body.append(wizard);
    await expectQuestion('informationLost');
  });

  afterEach(() => {
    wizard.remove();
  });

  it('restores the selected answer when going back a step', async () => {
    await answer('yes');
    await expectQuestion('isClickable');

    await goBack();

    await expectQuestion('informationLost');
    expect(selection()).toEqual({ no: false, yes: true });
  });

  it('restores each step’s own answer when going back several steps', async () => {
    await answer('yes');
    await answer('yes');
    await answer('no');
    await expectQuestion('containsText');

    await goBack();
    await expectQuestion('isLogoClickable');
    expect(selection()).toEqual({ no: true, yes: false });

    await goBack();
    await expectQuestion('isClickable');
    expect(selection()).toEqual({ no: false, yes: true });

    await goBack();
    await expectQuestion('informationLost');
    expect(selection()).toEqual({ no: false, yes: true });
  });

  it('remembers a changed answer after going back', async () => {
    await answer('yes');
    await answer('yes');
    await goBack();

    await answer('no');
    await expectQuestion('isLogo');

    await goBack();
    await expectQuestion('isClickable');
    expect(selection()).toEqual({ no: true, yes: false });
  });

  it('does not carry a selection over to a question that has not been answered yet', async () => {
    await answer('yes');
    await expectQuestion('isClickable');

    expect(selection()).toEqual({ no: false, yes: false });
  });

  it('forgets all answers when starting over', async () => {
    await answer('no');
    await vi.waitFor(() => expect(button('Start over')).toBeDefined());

    button('Start over').click();
    await wizard.updateComplete;

    await expectQuestion('informationLost');
    expect(selection()).toEqual({ no: false, yes: false });
  });

  it('moves focus to the first option of the next question', async () => {
    await answer('yes');
    await expectQuestion('isClickable');

    expect(root().activeElement).toBe(radio('yes'));
  });

  it('moves focus to the selected answer when going back to a question', async () => {
    await answer('no');
    await goBack();
    await expectQuestion('informationLost');

    expect(root().activeElement).toBe(radio('no'));
  });

  it('moves focus to the heading of a result', async () => {
    await answer('no');

    expect(root().activeElement?.matches('.clippy-wizard__result h3')).toBe(true);
  });

  it('moves focus to the first option when starting over', async () => {
    await answer('no');
    button('Start over').click();
    await wizard.updateComplete;
    await expectQuestion('informationLost');

    expect(root().activeElement).toBe(radio('yes'));
  });
});
