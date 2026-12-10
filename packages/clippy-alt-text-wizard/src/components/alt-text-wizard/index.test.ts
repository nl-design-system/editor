import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ClippyAltTextWizard } from './index.ts';
import './index.ts';

describe('<clippy-alt-text-wizard>', () => {
  let wizard: ClippyAltTextWizard;

  const root = () => wizard.shadowRoot!;

  const questionText = () => root().querySelector('[role="radiogroup"] label')?.textContent?.trim();

  const radio = (value: 'yes' | 'no') =>
    root().querySelector<HTMLInputElement>(`input[type="radio"][value="${value}"]`)!;

  const button = (name: string) =>
    [...root().querySelectorAll('clippy-button')].find((el) => el.textContent?.trim() === name)!;

  const expectQuestion = async (text: string) => {
    await vi.waitFor(() => expect(questionText()).toBe(text));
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
    await expectQuestion('If I remove the image, will information be lost?');
  });

  afterEach(() => {
    wizard.remove();
  });

  it('restores the selected answer when going back a step', async () => {
    await answer('yes');
    await expectQuestion('Is the image clickable (link, button)?');

    await goBack();

    await expectQuestion('If I remove the image, will information be lost?');
    expect(selection()).toEqual({ no: false, yes: true });
  });

  it('restores each step’s own answer when going back several steps', async () => {
    await answer('yes');
    await answer('yes');
    await answer('no');
    await expectQuestion('Does the image contain text?');

    await goBack();
    await expectQuestion('Is the image a logo?');
    expect(selection()).toEqual({ no: true, yes: false });

    await goBack();
    await expectQuestion('Is the image clickable (link, button)?');
    expect(selection()).toEqual({ no: false, yes: true });

    await goBack();
    await expectQuestion('If I remove the image, will information be lost?');
    expect(selection()).toEqual({ no: false, yes: true });
  });

  it('remembers a changed answer after going back', async () => {
    await answer('yes');
    await answer('yes');
    await goBack();

    await answer('no');
    await expectQuestion('Is it a logo?');

    await goBack();
    await expectQuestion('Is the image clickable (link, button)?');
    expect(selection()).toEqual({ no: true, yes: false });
  });

  it('does not carry a selection over to a question that has not been answered yet', async () => {
    await answer('yes');
    await expectQuestion('Is the image clickable (link, button)?');

    expect(selection()).toEqual({ no: false, yes: false });
  });

  it('forgets all answers when starting over', async () => {
    await answer('no');
    await vi.waitFor(() => expect(button('Start over')).toBeDefined());

    button('Start over').click();
    await wizard.updateComplete;

    await expectQuestion('If I remove the image, will information be lost?');
    expect(selection()).toEqual({ no: false, yes: false });
  });
});
