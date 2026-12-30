import { css } from 'lit';

export default css`
  .clippy-correction-result {
    align-items: center;
    background-color: var(--basis-color-positive-bg-subtle);
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-positive-color-default);
    display: flex;
    gap: var(--basis-space-inline-lg);
    min-inline-size: min(320px, 100%);
    padding-block: var(--basis-space-inline-lg);
    padding-inline: var(--basis-space-inline-lg);

    &:focus {
      outline: var(--basis-color-positive-border-default) solid 1px;
    }
  }

  .clippy-correction-result__icon {
    color: var(--basis-color-positive-border-default);
  }

  .clippy-correction-result__close-button {
    margin-inline-start: auto;
  }
`;
