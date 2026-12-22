import { css } from 'lit';

export default css`
  .clippy-shortcuts__dialog {
    background-color: var(--basis-color-default-bg-document);
    border: 1px solid var(--basis-color-action-1-color-active);
    color: var(--basis-color-default-color-document);
    padding-block: var(--basis-space-block-xl);
    padding-inline: var(--basis-space-inline-xl);
    box-sizing: border-box;
    inline-size: 650px;
  }

  @media (max-width: 30em) {
    .clippy-shortcuts__dialog {
      padding-block: var(--basis-space-block-md);
      padding-inline: var(--basis-space-inline-md);
    }
  }

  .clippy-shortcuts__dialog :is(h2, th, td) {
    overflow-wrap: anywhere;
    hyphens: auto;
  }

  .clippy-shortcuts__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--basis-space-inline-md);
    & h1 {
      margin-block: var(--basis-space-inline-sm);
    }
  }

  hr {
    --utrecht-space-around: 1;
    --utrecht-separator-margin-block-start: 12px;
    --utrecht-separator-margin-block-end: 12px;
  }

  kbd {
    display: inline-block;
    border: 1px solid var(--basis-color-action-1-color-active);
    padding-block: var(--basis-space-block-sm);
    padding-inline: var(--basis-space-inline-sm);
    border-radius: 0.5em;
    background-color: var(--basis-color-default-bg-default);
  }
`;
