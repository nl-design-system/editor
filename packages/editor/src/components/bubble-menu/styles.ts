import { css } from 'lit';

export default css`
  :host {
    position: absolute;
    z-index: 1000;
  }

  .bubble-menu {
    display: flex;
    column-gap: var(--basis-space-column-sm);
    row-gap: var(--basis-space-row-sm);
    padding-block: var(--basis-space-block-md);
    padding-inline: var(--basis-space-inline-md);
    background-color: var(--basis-color-default-bg-document);
    border-radius: var(--basis-border-radius-sm);
    box-shadow: var(--basis-box-shadow-md);

    &::after {
      content: ' ';
      position: absolute;
      top: 100%;
      left: 50%;
      margin-left: -5px;
      border-width: 5px;
      border-style: solid;
      border-color: var(--basis-color-default-bg-document) transparent transparent transparent;
    }
  }

  .bubble-menu__group {
    display: flex;
    column-gap: var(--basis-space-column-sm);
    align-items: center;

    &::after {
      content: '';
      display: block;
      align-self: stretch;
      inline-size: var(--basis-border-width-md);
      background: var(--basis-color-accent-1-border-subtle);
    }
  }

  clippy-toggletip {
    --clippy-toggletip-font-size: var(--basis-text-font-size-md);
    --clippy-toggletip-line-height: var(--basis-text-line-height-md);
  }
`;
