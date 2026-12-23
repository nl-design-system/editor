import { css } from 'lit';

export const linkDialogStyles = css`
  .toolbar-link__preview {
    display: inline-flex;
    align-items: center;
    padding-inline: var(--basis-space-inline-lg);
    padding-block: var(--basis-space-block-md);
    border: 2px solid var(--basis-color-accent-1-border-default);
    margin-block-end: var(--basis-space-block-sm);
  }

  .toolbar-link__preview-text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .toolbar-link__preview-icon {
    margin-inline-start: var(--basis-space-inline-sm);
    vertical-align: middle;
  }

  .toolbar-link__actions {
    display: flex;
    gap: 0.625rem;
    justify-content: flex-end;
    margin-block-start: var(--basis-space-block-xl);
    padding-block-start: var(--basis-space-block-xl);
    border-top: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
  }

  .ams-dialog__footer {
    display: none;
  }

  clippy-toggletip {
    --clippy-toggletip-font-size: var(--basis-text-font-size-md);
    --clippy-toggletip-line-height: var(--basis-text-line-height-md);
  }
`;
