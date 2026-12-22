import { css } from 'lit';

export default css`
  .clippy-toolbar-text-align__trigger {
    anchor-name: --clippy-text-align-trigger;
    display: inline-flex;
  }

  .clippy-icon__dropdown {
    inline-size: 12px;
  }

  .clippy-toolbar-text-align__menu {
    position: fixed;
    position-anchor: --clippy-text-align-trigger;
    position-area: block-end span-inline-end;
    position-try-fallbacks: flip-block;
    box-sizing: border-box;
    max-inline-size: 100vw;
    margin-block: var(--basis-space-block-sm);
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--basis-space-column-sm);
    row-gap: var(--basis-space-row-sm);
    padding-block: var(--basis-space-block-md);
    padding-inline: var(--basis-space-inline-md);
    background-color: var(--basis-color-default-bg-document);
    border-radius: var(--basis-border-radius-sm);
    box-shadow: var(--basis-box-shadow-md);
    z-index: 1000;

    clippy-button {
      display: block;
    }
  }

  clippy-toggletip {
    --clippy-toggletip-font-size: var(--basis-text-font-size-md);
    --clippy-toggletip-line-height: var(--basis-text-line-height-md);
  }
`;
