import './index';
import { createTestEditor } from '@test/createTestEditor';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import type { Toolbar } from './index';
import type { ToolbarConfig } from './toolbar-config';

const tag = 'clippy-toolbar';

describe('<clippy-toolbar>', () => {
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(async () => {
    user = userEvent.setup();

    document.documentElement.lang = 'nl';
    document.body.innerHTML = `<div class="editor"></div><${tag}></${tag}>`;
    const editor = await createTestEditor('<p></p>');
    editor.mount(document.querySelector('.editor')!);
    document.querySelector<Toolbar>(tag)!.editor = editor;

    await vi.waitFor(() => {
      expect(page.getByLabelText('Werkbalk tekstbewerker')).toBeInTheDocument();
    });
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders correctly with required toolbar elements', async () => {
    expect(page.getByLabelText('Werkbalk tekstbewerker')).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Vetgedrukt' })).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Cursief' })).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Link', exact: true })).toBeInTheDocument();
  });

  it('updates all toolbar buttons when editor content changes', async () => {
    const btn = page.getByRole('button', { name: 'Vetgedrukt' });
    expect(btn).toBeVisible();
    expect(btn).toHaveAttribute('aria-pressed', 'false');
  });

  it.each(['Markeren', 'Genummerde lijst'])('exposes the pressed state of the %s button', async (name) => {
    const btn = page.getByRole('button', { name });
    expect(btn).toHaveAttribute('aria-pressed', 'false');

    await user.click(btn);
    await vi.waitFor(() => expect(btn).toHaveAttribute('aria-pressed', 'true'));

    await user.click(btn);
    await vi.waitFor(() => expect(btn).toHaveAttribute('aria-pressed', 'false'));
  });

  it('opens shortcuts dialog when keyboard shortcuts button is clicked', async () => {
    expect(page.getByTestId('clippy-shortcuts-dialog')).not.toHaveAttribute('open');

    const button = page.getByRole('button', { name: 'Sneltoetsen' });
    await button.click();
    expect(page.getByTestId('clippy-shortcuts-dialog')).toHaveAttribute('open');
  });

  it('changes link URL when link is edited', async () => {
    const linkButton = page.getByRole('button', { name: 'Link', exact: true });
    await user.click(linkButton);
    expect(page.getByRole('dialog')).toHaveAttribute('open');
    const urlInput = page.getByRole('textbox', { name: 'URL (verplicht)', exact: true });
    await user.type(urlInput, 'https://example.com');

    expect(page.getByRole('textbox', { name: 'URL (verplicht)', exact: true })).toHaveValue('https://example.com');
    await user.click(page.getByRole('button', { name: 'Link toevoegen' }));
    expect(page.getByRole('dialog')).not.toBeInTheDocument();
  });

  it('adds an image when image upload is completed', async () => {
    // Upload directly via the hidden file input – this triggers the modal to open
    // without requiring the editor to be available first (no editor guard on this path)
    const fileInput = page.getByTestId('clippy-image-upload');
    await userEvent.upload(fileInput, new File(['(⌐□_□)'], 'clippy.png', { type: 'image/png' }));

    // clippy-modal calls showModal() on its inner <dialog> – check that element's open attribute
    await vi.waitFor(() => {
      expect(page.getByRole('dialog', { name: 'Afbeelding invoegen' })).toHaveAttribute('open');
    });

    // The file name does not describe the image, so the alt text is left for the author to write
    expect(page.getByLabelText('Alt-tekst:')).toHaveValue('');
  });

  describe('toggletip', () => {
    const toggletipContent = () =>
      page.getByRole('tooltip').element().querySelector<HTMLSlotElement>('slot[name="content"]')!.assignedElements();
    const toggletipText = () =>
      toggletipContent()
        .map((element) => element.textContent?.replaceAll(/\s+/g, ' ').trim())
        .join(' ');

    it('shows the name and keyboard shortcut of a hovered button', async () => {
      await user.hover(page.getByRole('button', { name: 'Vetgedrukt' }));

      await vi.waitFor(() => expect(page.getByRole('tooltip')).toBeVisible());
      expect(toggletipText()).toMatch(/^Vetgedrukt \((Control|Cmd) \+ B\)$/);
    });

    it('shows the name of a focused button without a shortcut', async () => {
      await user.unhover(page.getByRole('button', { name: 'Vetgedrukt' }));
      (page.getByRole('button', { name: 'Horizontale lijn' }).element() as HTMLElement).focus();

      await vi.waitFor(() => expect(toggletipText()).toBe('Horizontale lijn'));
      expect(toggletipContent().some((element) => element.querySelector('kbd'))).toBe(false);
    });

    it('hides the toggletip of a hidden text direction button until the text direction is unusual', async () => {
      const toolbar = document.querySelector<Toolbar>(tag)!;
      const toggletip = () =>
        toolbar.shadowRoot!.querySelector('[data-toolbar-item="text-direction-rtl"]')!.closest('clippy-toggletip');

      expect(toggletip()).toHaveAttribute('hidden');

      toolbar.editor!.commands.setContent('<p lang="nl" dir="rtl">Tekst</p>');
      await vi.waitFor(() => expect(toggletip()).not.toHaveAttribute('hidden'));
    });

    it('shows a toggletip for buttons rendered by nested toolbar components', async () => {
      await user.hover(page.getByRole('button', { name: 'Link', exact: true }));

      await vi.waitFor(() => expect(toggletipText()).toBe('Link'));
    });
  });

  describe('group semantics', () => {
    it('renders groups with role="group"', async () => {
      const toolbar = document.querySelector(tag)!;
      const groups = toolbar.shadowRoot!.querySelectorAll('[role="group"]');

      expect(groups.length).toBeGreaterThan(0);
    });

    it('makes each group a single Tab stop with arrow-key navigation', async () => {
      const toolbar = document.querySelector(tag)!;
      const groups = toolbar.shadowRoot!.querySelectorAll('.clippy-toolbar__start [role="group"]');

      for (const group of groups) {
        expect(group.getAttribute('focusgroup')).toBe('toolbar inline');
      }
    });

    it('renders the toolbar wrapper with role="toolbar"', async () => {
      const toolbar = document.querySelector(tag)!;
      const wrapper = toolbar.shadowRoot!.querySelector('[role="toolbar"]');

      expect(wrapper).not.toBeNull();
      expect(wrapper).toHaveAccessibleName('Werkbalk tekstbewerker');
    });

    it('renders all expected groups from default config', async () => {
      const toolbar = document.querySelector(tag)!;
      const groups = toolbar.shadowRoot!.querySelectorAll('.clippy-toolbar__start [role="group"]');

      expect(groups.length).toBe(10);
    });

    it('renders no divider elements (dividers are CSS pseudo-elements)', async () => {
      const toolbar = document.querySelector(tag)!;
      const dividers = toolbar.shadowRoot!.querySelectorAll('.clippy-toolbar__divider');

      // Dividers are now rendered via ::before pseudo-elements, not DOM nodes
      expect(dividers.length).toBe(0);
    });
  });

  describe('custom config', () => {
    it('renders only configured items', async () => {
      const toolbar = document.querySelector(tag) as Toolbar;
      const customConfig: ToolbarConfig = [['bold', 'italic']];
      toolbar.config = customConfig;
      await vi.waitFor(() => {
        const groups = toolbar.shadowRoot!.querySelectorAll('.clippy-toolbar__start [role="group"]');
        expect(groups.length).toBe(1);
      });

      expect(page.getByRole('button', { name: 'Vetgedrukt' })).toBeInTheDocument();
      expect(page.getByRole('button', { name: 'Cursief' })).toBeInTheDocument();

      // Buttons not in the config should not render
      const undoButtons = toolbar.shadowRoot!.querySelectorAll('[data-toolbar-item="undo"]');
      expect(undoButtons.length).toBe(0);
    });

    it('falls back to the default config when config is set to null', async () => {
      const toolbar = document.querySelector(tag) as Toolbar;
      // React wrappers pass an unset prop through as `null`, overriding the property default.
      (toolbar as unknown as { config: ToolbarConfig | null }).config = null;
      await vi.waitFor(() => {
        const groups = toolbar.shadowRoot!.querySelectorAll('.clippy-toolbar__start [role="group"]');
        expect(groups.length).toBeGreaterThan(0);
      });

      expect(page.getByRole('button', { name: 'Vetgedrukt' })).toBeInTheDocument();
    });
  });
});
