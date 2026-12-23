import './index';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import type { Violation } from '@/types/validation';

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

  it('includes the number of messages in the accessible name of the trigger', async () => {
    const button = (name: string) => page.getByRole('button', { name, exact: true });
    const element = document.querySelector(tag)!;
    await expect.element(button('Toon toegankelijkheidsmeldingen')).toBeVisible();

    const violation = {} as Violation;
    element.violationsMap = new Map([[new Range(), violation]]);
    await expect.element(button('Toon 1 toegankelijkheidsmelding')).toBeVisible();

    element.violationsMap = new Map([
      [new Range(), violation],
      [new Range(), violation],
    ]);
    await expect.element(button('Toon 2 toegankelijkheidsmeldingen')).toBeVisible();

    element.violationsMap = new Map();
    await expect.element(button('Toon toegankelijkheidsmeldingen')).toBeVisible();
  });

  it('groups the validations under "Validaties"', async () => {
    await userEvent.click(trigger());

    const group = page.getByRole('group', { name: 'Validaties' });
    await expect.element(group.getByRole('button', { name: /Fouten, waarschuwingen/ })).toBeVisible();
    await expect.element(group.getByRole('button', { name: 'Kopstructuur' })).not.toBeInTheDocument();
  });

  it('groups the content views under "Documentoverzichten"', async () => {
    await userEvent.click(trigger());

    const group = page.getByRole('group', { name: 'Documentoverzichten' });
    await expect.element(group.getByRole('button', { name: 'Kopstructuur' })).toBeVisible();
    await expect.element(group.getByRole('button', { name: 'Links' })).toBeVisible();
    await expect.element(group.getByRole('button', { name: 'Taalwisselingen' })).toBeVisible();
    await expect.element(group.getByRole('button', { name: /Fouten, waarschuwingen/ })).not.toBeInTheDocument();
  });

  it('closes the menu when an item is chosen', async () => {
    await userEvent.click(trigger());
    await userEvent.click(page.getByRole('button', { name: 'Kopstructuur' }));

    await vi.waitFor(() => expect(panel()).toBeNull());
  });

  it('tells assistive technology whether the menu is open', async () => {
    await expect.element(trigger()).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger());
    await expect.element(trigger()).toHaveAttribute('aria-expanded', 'true');

    await userEvent.keyboard('{Escape}');
    await expect.element(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the menu with Escape', async () => {
    await userEvent.click(trigger());
    await userEvent.keyboard('{Escape}');

    await vi.waitFor(() => expect(panel()).toBeNull());
  });

  it('closes the menu when Tab moves focus past the last item, but not between items', async () => {
    document.body.insertAdjacentHTML('beforeend', '<button>Erna</button>');
    await userEvent.click(trigger());
    await expect.element(page.getByRole('button', { name: 'Taalwisselingen' })).toBeVisible();

    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    expect(document.querySelector(tag)!.shadowRoot!.activeElement?.textContent).toContain('Taalwisselingen');

    await userEvent.tab();
    await expect.element(page.getByRole('button', { name: 'Erna' })).toHaveFocus();
    await vi.waitFor(() => expect(panel()).toBeNull());
  });
});
