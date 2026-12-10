import './index';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';

const tag = 'clippy-accessibility-notifications';

const trigger = () => page.getByRole('button', { name: 'Toon toegankelijkheidsmeldingen' });

const panel = () =>
  document.querySelector(tag)!.shadowRoot!.querySelector<HTMLElement>('.clippy-accessibility-notifications__panel');

describe('<clippy-accessibility-notifications>', () => {
  beforeEach(() => {
    document.documentElement.lang = 'nl';
    document.body.innerHTML = `<${tag}></${tag}>`;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('closes the menu when an item is chosen', async () => {
    await userEvent.click(trigger());
    await userEvent.click(page.getByRole('button', { name: 'Kopstructuur' }));

    await vi.waitFor(() => expect(panel()).toBeNull());
  });

  it('closes the menu with Escape', async () => {
    await userEvent.click(trigger());
    await userEvent.keyboard('{Escape}');

    await vi.waitFor(() => expect(panel()).toBeNull());
  });
});
