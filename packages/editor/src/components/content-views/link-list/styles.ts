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

  .clippy-link-list__separator {
    --utrecht-separator-block-size: var(--basis-border-width-sm);

    align-self: stretch;
    margin-inline: var(--basis-space-none);
  }

  .clippy-link-list__list {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xl);
    list-style: none;
    margin-block: var(--basis-space-none);
    padding-block: var(--basis-space-none);
    padding-inline: var(--basis-space-none);
  }

  .clippy-link-list__item {
    --clippy-card-background-color: var(--basis-color-default-bg-subtle);
    --clippy-card-border-color: var(--basis-color-default-border-default);
    --clippy-card-color: var(--basis-color-default-color-document);
    --clippy-card-header-color: var(--nl-link-color);

    border-block-end-width: 0;
    border-block-start-width: var(--basis-border-width-md);
    border-inline-width: 0;
    column-gap: var(--basis-space-inline-lg);
    padding-block: var(--basis-space-inline-lg);
    padding-inline: var(--basis-space-inline-lg);

    &:hover {
      --clippy-card-background-color: var(--basis-color-default-bg-hover);
    }

    &.clippy-link-list__item--info {
      --clippy-card-background-color: var(--basis-color-info-bg-subtle);
      --clippy-card-border-color: var(--basis-color-info-color-default);
    }

    &.clippy-link-list__item--warning {
      --clippy-card-background-color: var(--basis-color-warning-bg-subtle);
      --clippy-card-border-color: var(--basis-color-warning-color-default);
    }

    &.clippy-link-list__item--error {
      --clippy-card-background-color: var(--basis-color-negative-bg-subtle);
      --clippy-card-border-color: var(--basis-color-negative-color-default);
    }

    &::part(header-body) {
      gap: var(--basis-space-block-xs);
      min-inline-size: 0;
    }
  }

  .clippy-link-list__text {
    -webkit-box-orient: vertical;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }

  .clippy-link-list__href {
    color: var(--basis-color-default-color-subtle, #666);
    font-size: var(--basis-font-size-sm, 0.875rem);
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
