export const BODY_SCROLL = 'data-clippy-body-scroll';

export const pageStyles = new CSSStyleSheet();
pageStyles.replaceSync(`
  @media screen {
    html[${BODY_SCROLL}] {
      display: flex;
      flex-direction: column;
      block-size: 100dvh;
      overflow: hidden;
    }

    html[${BODY_SCROLL}] body {
      position: relative;
      flex: 1;
      min-block-size: 0;
      overflow-y: auto;
      scroll-padding: inherit;
      scrollbar-width: inherit;
    }
  }
`);
