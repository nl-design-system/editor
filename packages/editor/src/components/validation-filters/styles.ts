import { css } from 'lit';

export default css`
  .clippy-validation-filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--basis-space-inline-md);
  }

  .clippy-validation-filters__filter {
    display: inline-flex;
  }

  .nl-number-badge {
    --nl-number-badge-background-color: var(--basis-color-default-bg-default);
    --nl-number-badge-color: var(--basis-color-default-color-default);
    --nl-number-badge-padding-block: var(--basis-space-none);
    --nl-number-badge-padding-inline: var(--basis-space-inline-sm);
  }
`;
