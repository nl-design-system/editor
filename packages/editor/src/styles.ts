import { css } from 'lit';

export default css`
  :host {
    display: block;
  }

  .ProseMirror-selectednode {
    anchor-name: --bubble-menu;
    display: inline-block !important;
  }
  .clippy-bubble-menu {
    position-anchor: --bubble-menu;
    position-area: top center;
  }
  .clippy-editor-container {
    background: var(--basis-color-default-bg-document);
    position: relative;
    isolation: isolate;
    padding-inline-end: var(--basis-space-inline-5xl);
  }

  p.is-editor-empty:first-child::before {
    color: var(--basis-color-default-color-subtle);
    content: attr(data-placeholder);
    float: left;
    height: 0;
    pointer-events: none;
  }

  .clippy-content:focus-visible {
    outline-style: dashed;
    outline-color: var(--basis-color-accent-1-border-default);
    outline-offset: -1px;
  }

  img {
    height: auto;
    max-width: 100%;

    &.ProseMirror-selectednode {
      outline: 3px solid var(--basis-color-accent-1-border-default);
    }
  }

  .clippy-content[contenteditable='false'] img.ProseMirror-selectednode {
    outline: none;
  }

  img[data-alignment='center'] {
    display: block;
    margin-inline: auto;
  }

  img[data-alignment='end'] {
    display: block;
    margin-inline-start: auto;
  }

  [data-resize-container]:has(img[data-alignment='center'], img[data-alignment='end']) {
    display: flex !important;
    inline-size: fit-content;
  }

  [data-resize-container]:has(img[data-alignment='center']) {
    margin-inline: auto;
  }

  [data-resize-container]:has(img[data-alignment='end']) {
    margin-inline-start: auto;
  }

  :not([data-resize-wrapper]) > img[data-alignment='float-start'],
  [data-resize-container]:has(img[data-alignment='float-start']) {
    float: inline-start;
    margin-block-end: var(--basis-space-block-md);
    margin-inline-end: var(--basis-space-inline-lg);
  }

  :not([data-resize-wrapper]) > img[data-alignment='float-end'],
  [data-resize-container]:has(img[data-alignment='float-end']) {
    float: inline-end;
    margin-block-end: var(--basis-space-block-md);
    margin-inline-start: var(--basis-space-inline-lg);
  }

  [data-resizer] {
    background-color: transparent;
  }

  .ProseMirror-selectednode {
    [data-resize-handle] {
      position: absolute;
      background: var(--basis-color-accent-1-border-default);
      border: 1px solid rgba(255, 255, 255, 0.8);
      border-radius: var(--basis-border-radius-sm);
      z-index: 10;

      &:hover {
        background: rgba(0, 0, 0, 0.8);
      }
    }

    /* Corner handles */

    [data-resize-handle='top-left'],
    [data-resize-handle='top-right'],
    [data-resize-handle='bottom-left'],
    [data-resize-handle='bottom-right'] {
      width: 18px;
      height: 18px;
    }

    [data-resize-handle='top-left'] {
      top: -9px;
      left: -9px;
      cursor: nwse-resize;
    }

    [data-resize-handle='top-right'] {
      top: -4px;
      right: -4px;
      cursor: nesw-resize;
    }

    [data-resize-handle='bottom-left'] {
      bottom: -4px;
      left: -4px;
      cursor: nesw-resize;
    }

    [data-resize-handle='bottom-right'] {
      bottom: -4px;
      right: -4px;
      cursor: nwse-resize;
    }

    /* Edge handles */

    [data-resize-handle='top'],
    [data-resize-handle='bottom'] {
      height: 3px;
      left: 8px;
      right: 8px;
    }

    [data-resize-handle='top'] {
      top: -3px;
      cursor: ns-resize;
    }

    [data-resize-handle='bottom'] {
      bottom: -3px;
      cursor: ns-resize;
    }

    [data-resize-handle='left'],
    [data-resize-handle='right'] {
      width: 3px;
      top: 8px;
      bottom: 8px;
    }

    [data-resize-handle='left'] {
      left: -3px;
      cursor: ew-resize;
    }

    [data-resize-handle='right'] {
      right: -3px;
      cursor: ew-resize;
    }

    [data-resize-state='true'] [data-resize-wrapper] {
      outline: 1px solid rgba(0, 0, 0, 0.25);
      border-radius: 0.125rem;
    }
  }
`;
