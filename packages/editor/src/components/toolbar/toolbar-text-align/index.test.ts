import './index';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import { createTestEditor } from '@test/createTestEditor';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { initializeLocale } from '@/localization';
import type { ToolbarTextAlign } from './index';

const tag = 'clippy-toolbar-text-align';

describe('<clippy-toolbar-text-align>', () => {
  let user: ReturnType<typeof userEvent.setup>;

  const trigger = () => page.getByRole('button', { name: /^Tekstuitlijning:/ });
  const group = () => page.getByRole('group', { name: 'Tekstuitlijning' });
  const host = () => document.querySelector<ToolbarTextAlign>(tag)!;
  const focusedLabel = () => host().shadowRoot?.activeElement?.textContent?.trim();
  const focusIsInGroup = () => host().shadowRoot?.activeElement?.closest('[role="group"]') !== null;

  beforeEach(async () => {
    user = userEvent.setup();

    document.documentElement.lang = 'nl';
    await initializeLocale();
    document.body.innerHTML = `<div class="editor"></div><${tag}></${tag}>`;
    const editor = await createTestEditor('<p>Tekst</p>');
    editor.mount(document.querySelector('.editor')!);
    document.querySelector<ToolbarTextAlign>(tag)!.editor = editor;

    await expect.element(trigger()).toBeInTheDocument();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('names the button after its function, followed by the current alignment', async () => {
    await expect.element(trigger()).toHaveAccessibleName('Tekstuitlijning: Links uitlijnen');

    await user.click(trigger());
    await user.click(group().getByRole('button', { name: 'Centreren' }));

    await expect.element(trigger()).toHaveAccessibleName('Tekstuitlijning: Centreren');
  });

  it('opens a named group of alignment buttons instead of a menu', async () => {
    await user.click(trigger());

    await expect.element(group()).toBeVisible();
    expect(page.getByRole('menu').elements()).toHaveLength(0);
    for (const name of ['Links uitlijnen', 'Centreren', 'Rechts uitlijnen', 'Uitvullen']) {
      await expect.element(group().getByRole('button', { name })).toBeInTheDocument();
    }
  });

  it('exposes whether the group is expanded on the trigger', async () => {
    await expect.element(trigger()).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger());
    await expect.element(trigger()).toHaveAttribute('aria-expanded', 'true');

    await user.click(trigger());
    await expect.element(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    await user.click(trigger());
    await user.tab();
    await vi.waitFor(() => {
      expect(focusIsInGroup()).toBe(true);
      expect(focusedLabel()).toBe('Links uitlijnen');
    });

    await user.tab();
    await vi.waitFor(() => expect(focusedLabel()).toBe('Centreren'));

    await user.keyboard('{Escape}');
    await expect.element(group()).not.toBeInTheDocument();
    await vi.waitFor(() => {
      expect(focusIsInGroup()).toBe(false);
      expect(focusedLabel()).toBe('Tekstuitlijning: Links uitlijnen');
    });
  });

  it('applies the chosen alignment and closes the group', async () => {
    await user.click(trigger());
    await user.click(group().getByRole('button', { name: 'Centreren' }));

    await expect.element(group()).not.toBeInTheDocument();
    expect(document.querySelector('.editor p')).toHaveStyle({ textAlign: 'center' });
  });
});
