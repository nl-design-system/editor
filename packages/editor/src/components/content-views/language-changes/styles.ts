import { css } from 'lit';

export default css`
  :host {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .nl-heading,
  .nl-paragraph {
    margin-block: var(--basis-space-none);
  }

  .clippy-language-changes__separator {
    --utrecht-separator-block-size: var(--basis-border-width-sm);

    align-self: stretch;
    margin-inline: var(--basis-space-none);
  }

  .clippy-language-changes__list {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xl);
    list-style: none;
    margin-block: var(--basis-space-none);
    padding-block: var(--basis-space-none);
    padding-inline: var(--basis-space-none);
  }

  .clippy-language-changes__item {
    --clippy-card-background-color: var(--basis-color-default-bg-subtle);
    --clippy-card-border-color: var(--basis-color-default-border-default);
    --clippy-card-color: var(--basis-color-default-color-document);
    --clippy-card-header-text-decoration: none;

    border-block-end-width: 0;
    border-block-start-width: var(--basis-border-width-md);
    border-inline-width: 0;
    padding-block: var(--basis-space-inline-lg);
    padding-inline: var(--basis-space-inline-lg);

    &:hover {
      --clippy-card-background-color: var(--basis-color-default-bg-hover);
    }

    &::part(header-body) {
      gap: var(--basis-space-block-xs);
      min-inline-size: 0;
    }
  }

  .clippy-language-changes__quote {
    -webkit-box-orient: vertical;
    display: -webkit-box;
    flex-grow: 1;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    text-align: start;
  }

  .clippy-language-changes__description {
    color: var(--basis-color-default-color-subtle, #666);
    font-size: var(--basis-font-size-sm, 0.875rem);
  }
`;
