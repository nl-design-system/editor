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
    position: relative;
  }

  .clippy-accessibility-notifications__panel {
    position: fixed;
    position-anchor: --clippy-notifications-trigger;
    position-area: block-end span-inline-start;
    position-try-fallbacks: flip-block;
    position-try-order: most-block-size;
    max-block-size: 100%;
    overflow-y: auto;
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
