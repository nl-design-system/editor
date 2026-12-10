import { css } from 'lit';

export default css`
  :host([floating]) {
    background-color: var(--basis-color-default-bg-document, Canvas);
    inset-block-end: var(--basis-space-block-md);
    inset-inline-end: var(--basis-space-inline-md);
    position: fixed;
    z-index: 2147482000;
  }

  :host([floating][floating-position='top-right']) {
    inset-block-end: auto;
    inset-block-start: var(--basis-space-block-md);
  }

  .clippy-accessibility-notifications {
    anchor-name: --clippy-notifications-trigger;
    display: inline-flex;
    position: relative;
  }

  .clippy-accessibility-notifications__panel {
    position: fixed;
    position-anchor: --clippy-notifications-trigger;
    inset-block-start: anchor(--clippy-notifications-trigger bottom);
    inset-inline-end: anchor(--clippy-notifications-trigger right);
    position-try-fallbacks: flip-block;
    display: flex;
    flex-direction: column;
    min-inline-size: max-content;
    border-radius: var(--nl-button-border-radius);
    box-shadow: var(--basis-box-shadow-lg);
    background-color: var(--basis-color-default-bg-document);
    z-index: 1000;

    & .nl-button {
      --nl-button-border-radius: 0;
      inline-size: 100%;
      justify-content: flex-start;
    }
  }

  .clippy-accessibility-notifications__panel > :not(:first-child),
  .clippy-accessibility-notifications__group > .nl-button:not(:first-of-type) {
    border-block-start: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
  }

  .clippy-accessibility-notifications__group {
    display: flex;
    flex-direction: column;
  }

  .clippy-accessibility-notifications__group-label {
    color: var(--basis-color-default-color-subtle);
    font-size: var(--basis-text-font-size-sm);
    font-weight: var(--basis-text-font-weight-bold);
    padding-block: var(--basis-space-block-md);
    padding-inline: var(--nl-button-padding-inline-start, var(--basis-space-inline-md));
  }

  .clippy-accessibility-notifications__dot-badge {
    --clippy-notifications-dot-badge-size: var(--basis-space-inline-md);
    --clippy-notifications-dot-badge-inset: var(--basis-space-inline-sm);

    position: absolute;
    inset-block-start: var(--clippy-notifications-dot-badge-inset);
    inset-inline-end: var(--clippy-notifications-dot-badge-inset);
    inline-size: var(--clippy-notifications-dot-badge-size);
    block-size: var(--clippy-notifications-dot-badge-size);
    border-radius: var(--basis-border-radius-round);
    background-color: var(--basis-color-negative-inverse-bg-default);
    pointer-events: none;
  }
`;
