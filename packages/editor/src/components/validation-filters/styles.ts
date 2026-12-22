import { css } from 'lit';

export default css`
  .clippy-validation-filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--basis-space-inline-md);
  }

  .clippy-validation-filters__filter {
    display: inline-flex;
    --nl-button-secondary-pressed-border-color: var(--basis-color-action-1-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-action-1-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-action-1-border-active);
  }

  .clippy-validation-filters__filter--error {
    --nl-button-secondary-color: var(--basis-color-negative-color-default);
    --nl-button-secondary-border-color: var(--basis-color-negative-border-default);
    --nl-button-secondary-hover-color: var(--basis-color-negative-color-hover);
    --nl-button-secondary-hover-border-color: var(--basis-color-negative-border-hover);
    --nl-button-secondary-hover-background-color: var(--basis-color-negative-bg-hover);
    --nl-button-secondary-active-color: var(--basis-color-negative-color-active);
    --nl-button-secondary-active-border-color: var(--basis-color-negative-border-active);
    --nl-button-secondary-active-background-color: var(--basis-color-negative-bg-active);
    --nl-button-secondary-pressed-color: var(--basis-color-negative-inverse-color-default);
    --nl-button-secondary-pressed-background-color: var(--basis-color-negative-inverse-bg-default);
    --nl-button-secondary-pressed-hover-color: var(--basis-color-negative-inverse-color-hover);
    --nl-button-secondary-pressed-hover-background-color: var(--basis-color-negative-inverse-bg-hover);
    --nl-button-secondary-pressed-active-color: var(--basis-color-negative-inverse-color-active);
    --nl-button-secondary-pressed-active-background-color: var(--basis-color-negative-inverse-bg-active);
    --nl-button-secondary-pressed-border-color: var(--basis-color-negative-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-negative-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-negative-border-active);
  }

  .clippy-validation-filters__filter--warning {
    --nl-button-secondary-color: var(--basis-color-warning-color-default);
    --nl-button-secondary-border-color: var(--basis-color-warning-border-default);
    --nl-button-secondary-hover-color: var(--basis-color-warning-color-hover);
    --nl-button-secondary-hover-border-color: var(--basis-color-warning-border-hover);
    --nl-button-secondary-hover-background-color: var(--basis-color-warning-bg-hover);
    --nl-button-secondary-active-color: var(--basis-color-warning-color-active);
    --nl-button-secondary-active-border-color: var(--basis-color-warning-border-active);
    --nl-button-secondary-active-background-color: var(--basis-color-warning-bg-active);
    --nl-button-secondary-pressed-color: var(--basis-color-warning-inverse-color-default);
    --nl-button-secondary-pressed-background-color: var(--basis-color-warning-inverse-bg-default);
    --nl-button-secondary-pressed-hover-color: var(--basis-color-warning-inverse-color-hover);
    --nl-button-secondary-pressed-hover-background-color: var(--basis-color-warning-inverse-bg-hover);
    --nl-button-secondary-pressed-active-color: var(--basis-color-warning-inverse-color-active);
    --nl-button-secondary-pressed-active-background-color: var(--basis-color-warning-inverse-bg-active);
    --nl-button-secondary-pressed-border-color: var(--basis-color-warning-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-warning-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-warning-border-active);
  }

  .clippy-validation-filters__filter--info {
    --nl-button-secondary-color: var(--basis-color-info-color-default);
    --nl-button-secondary-border-color: var(--basis-color-info-border-default);
    --nl-button-secondary-hover-color: var(--basis-color-info-color-hover);
    --nl-button-secondary-hover-border-color: var(--basis-color-info-border-hover);
    --nl-button-secondary-hover-background-color: var(--basis-color-info-bg-hover);
    --nl-button-secondary-active-color: var(--basis-color-info-color-active);
    --nl-button-secondary-active-border-color: var(--basis-color-info-border-active);
    --nl-button-secondary-active-background-color: var(--basis-color-info-bg-active);
    --nl-button-secondary-pressed-color: var(--basis-color-info-inverse-color-default);
    --nl-button-secondary-pressed-background-color: var(--basis-color-info-inverse-bg-default);
    --nl-button-secondary-pressed-hover-color: var(--basis-color-info-inverse-color-hover);
    --nl-button-secondary-pressed-hover-background-color: var(--basis-color-info-inverse-bg-hover);
    --nl-button-secondary-pressed-active-color: var(--basis-color-info-inverse-color-active);
    --nl-button-secondary-pressed-active-background-color: var(--basis-color-info-inverse-bg-active);
    --nl-button-secondary-pressed-border-color: var(--basis-color-info-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-info-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-info-border-active);
  }

  .nl-number-badge {
    --nl-number-badge-background-color: var(--basis-color-default-bg-default);
    --nl-number-badge-color: var(--basis-color-default-color-default);
    --nl-number-badge-padding-block: var(--basis-space-none);
    --nl-number-badge-padding-inline: var(--basis-space-inline-sm);
  }
`;
