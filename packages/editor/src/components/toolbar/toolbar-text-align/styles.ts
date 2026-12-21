import { css } from 'lit';

export default css`
  .clippy-toolbar-text-align__trigger {
    anchor-name: --clippy-text-align-trigger;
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
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding-block: 0.5rem;
    padding-inline: 0.5rem;
    background-color: var(--basis-color-default-bg-document);
    border-color: var(--basis-color-default-border-default);
    border-style: solid;
    border-width: var(--basis-border-width-sm);
    border-radius: var(--nl-button-border-radius);
    box-shadow: var(--basis-box-shadow-lg);
    z-index: 1000;

    clippy-button {
      display: block;
    }
  }
`;
