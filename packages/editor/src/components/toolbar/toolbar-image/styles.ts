import { css } from 'lit';

export const imageDialogStyles = css`
  .toolbar-image__preview {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--basis-space-block-md);
    border: 2px solid var(--basis-color-accent-1-border-default);
    margin-block-end: var(--basis-space-block-sm);
    background-color: var(--basis-color-default-background-subtle);
    min-block-size: var(--basis-size-xl);
  }

  .toolbar-image__preview-img {
    max-inline-size: 100%;
    max-block-size: var(--basis-size-3xl);
    object-fit: contain;
  }

  .toolbar-image__source-row {
    display: flex;
    gap: var(--basis-space-inline-sm);
    align-items: center;
  }

  .toolbar-image__source-row .utrecht-textbox {
    flex: 1;
  }

  .toolbar-image__alt-row {
    display: flex;
    gap: var(--basis-space-inline-sm);
    align-items: center;
  }

  .toolbar-image__alt-row .utrecht-textbox {
    flex: 1;
  }

  .toolbar-image__decorative-row {
    --ams-switch-background-color: var(--basis-color-default-color-subtle);
    --ams-switch-checked-background-color: var(--basis-color-action-1-inverse-bg-default);
    --ams-switch-cursor: var(--basis-action-activate-cursor);
    --ams-switch-inline-size: var(--basis-size-md);
    --ams-switch-label-border-width: var(--basis-border-width-md);
    --ams-switch-outline-offset: var(--basis-focus-outline-offset);
    --ams-switch-thumb-background-color: var(--basis-color-default-bg-document);
    --ams-switch-thumb-block-size: var(--basis-size-xs);
    --ams-switch-thumb-hover-box-shadow: none;
    --ams-switch-thumb-inline-size: var(--basis-size-xs);

    align-items: center;
    display: flex;
    gap: var(--basis-space-inline-md);
  }

  .toolbar-image__decorative-row .ams-switch {
    display: flex;
  }

  .toolbar-image__decorative-row .ams-switch__input:focus-visible + .ams-switch__label {
    outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
  }

  .toolbar-image__dimensions-fieldset {
    border: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
    padding: var(--basis-space-block-md) var(--basis-space-inline-lg);
    margin-block-start: var(--basis-space-block-lg);
  }

  .toolbar-image__dimensions-legend {
    font-weight: bold;
    padding-inline: var(--basis-space-inline-sm);
  }

  .toolbar-image__dimensions-row {
    display: flex;
    gap: var(--basis-space-inline-md);
    align-items: flex-end;
  }

  .toolbar-image__dimensions-row .utrecht-form-field {
    flex: 1;
  }

  .toolbar-image__actions {
    display: flex;
    gap: 0.625rem;
    justify-content: flex-end;
    margin-block-start: var(--basis-space-block-xl);
    padding-block-start: var(--basis-space-block-xl);
    border-top: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
  }

  .toolbar-image__lock-button {
    margin-block-end: var(--basis-space-block-lg);
  }

  .toolbar-image__remove-button {
    margin-inline-end: auto;
  }

  clippy-toggletip {
    --clippy-toggletip-font-size: var(--basis-text-font-size-md);
    --clippy-toggletip-line-height: var(--basis-text-line-height-md);
  }
`;
