import { localized, msg } from '@lit/localize';
import { safeCustomElement } from '@nl-design-system-community/clippy-components/lib/decorators';
import X from '@tabler/icons/outline/x.svg?raw';
import { html, LitElement, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import '@nl-design-system-community/clippy-components/clippy-button';
import '@nl-design-system-community/clippy-components/clippy-icon';
import { localizeHost } from '@/localization';
import { DrawerController, type DrawerMode } from './DrawerController';
import drawerStyles from './styles';

const tag = 'clippy-sidebar';

const focusedElementIn = (host: HTMLElement): HTMLElement | null => {
  let active = (host.getRootNode() as Document | ShadowRoot).activeElement;
  if (!active || !host.contains(active)) return null;
  while (active.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active as HTMLElement;
};

/**
 * Panel docked at the end side of the screen, with a header, a body and an optional footer.
 * While it is open, the page narrows by its width, and another open drawer on the page closes.
 * It has the dialog role. It is modal when the page would get too narrow beside it: then it covers the page, which cannot be reached.
 * It knows nothing about what is slotted into it.
 *
 * @tag clippy-sidebar
 *
 * @slot header - Shown on one line with the close button. Defaults to a heading with the `label`.
 * @slot - The body, which scrolls.
 * @slot footer - Optional; the footer is hidden while nothing is slotted into it.
 *
 * @fires {Event} close - When the close button or Escape closes the drawer.
 * @fires {ToggleEvent} toggle - Once the drawer shows that it opened or closed.
 *
 * @example
 * ```html
 * <clippy-sidebar label="Fouten, waarschuwingen of tips" open>
 *   <h3 slot="header">Fouten, waarschuwingen of tips</h3>
 *   ...
 * </clippy-sidebar>
 * ```
 */
@localized()
@safeCustomElement(tag)
export class Drawer extends LitElement {
  static override readonly styles = [drawerStyles];

  constructor() {
    super();
    this.addController(new DrawerController(this));
  }

  #open = false;

  /** Closing makes the page reachable at once, so a caller can move focus to it right after. */
  @property({ reflect: true, type: Boolean })
  get open(): boolean {
    return this.#open;
  }

  set open(value: boolean) {
    this.#open = value;
    if (!value) this.dialog?.close();
  }

  /** Accessible name of the drawer, and its heading unless a header is slotted. */
  @property()
  label = '';

  @state()
  private hasFooter = false;

  @query('dialog')
  private readonly dialog!: HTMLDialogElement | null;

  /** Docked beside the page, or Modal when the page would get too narrow beside it; the drawer sets this itself. */
  @property({ attribute: false })
  mode: DrawerMode = 'docked';

  /** Focus the heading with the `label`, shown while nothing is slotted into the header. */
  override focus() {
    this.shadowRoot?.querySelector<HTMLElement>('.clippy-drawer__heading')?.focus();
  }

  override connectedCallback() {
    super.connectedCallback();
    localizeHost(this);
  }

  readonly #close = () => {
    this.focus();
    this.open = false;
    this.dispatchEvent(new Event('close', { bubbles: true, composed: true }));
  };

  readonly #handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.#close();
    }
  };

  /** A close request without Escape, such as the back gesture on Android, also closes the drawer. */
  readonly #handleCancel = (event: Event) => {
    event.preventDefault();
    this.#close();
  };

  /** A close request that cannot be cancelled closes the dialog itself, so the drawer follows. */
  readonly #handleDialogClose = (event: Event) => {
    // After a switch between modal and non-modal, the dialog is open again by now.
    if (this.open && !(event.target as HTMLDialogElement).open) this.#close();
  };

  /** Shows the dialog before the `toggle` event, so a listener can move focus into it. */
  protected override update(changed: PropertyValues<this>): void {
    super.update(changed);
    this.#showDialog();
  }

  /** Shows the dialog as modal or not, as the drawer's mode is, keeping focus where it is when it was open already. */
  #showDialog(): void {
    const { dialog } = this;
    if (!dialog || !this.open) return;
    // A modal dialog that moved with the drawer is still open, but no longer modal.
    const shownAsNeeded = dialog.open && dialog.matches(':modal') === (this.mode === 'modal');
    if (shownAsNeeded) return;
    const focused = focusedElementIn(this);
    dialog.close();
    if (this.mode === 'modal') dialog.showModal();
    else dialog.show();
    focused?.focus();
  }

  readonly #handleFooterSlotChange = (event: Event) => {
    this.hasFooter = (event.target as HTMLSlotElement).assignedElements().length > 0;
  };

  override render() {
    return html`
      <dialog
        class="clippy-drawer"
        aria-label=${this.label}
        @cancel=${this.#handleCancel}
        @close=${this.#handleDialogClose}
        @keydown=${this.#handleKeydown}
      >
        <div class="clippy-drawer__header">
          <div class="clippy-drawer__header-content">
            <slot name="header"><h3 class="clippy-drawer__heading" tabindex="-1">${this.label}</h3></slot>
          </div>
          <clippy-button class="clippy-drawer__close-button" icon-only purpose="subtle" @click=${this.#close}>
            <clippy-icon slot="iconStart">${unsafeSVG(X)}</clippy-icon>
            ${msg('Close')}
          </clippy-button>
        </div>
        <div class="clippy-drawer__body"><slot></slot></div>
        <div class="clippy-drawer__footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.#handleFooterSlotChange}></slot>
        </div>
      </dialog>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [tag]: Drawer;
  }
}
