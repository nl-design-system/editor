const editingHost = (element: HTMLElement): HTMLElement => {
  let host = element;
  while (host.parentElement?.isContentEditable) host = host.parentElement;
  return host;
};

/** Moves keyboard focus to `element`, or to its editing host with the caret in it, and scrolls it into view. */
export const focusAndScrollIntoView = (element: HTMLElement): void => {
  if (element.isContentEditable) {
    editingHost(element).focus({ preventScroll: true });
    element.ownerDocument.defaultView?.getSelection()?.collapse(element, 0);
  } else {
    element.focus({ preventScroll: true });
    if (element.ownerDocument.activeElement !== element) {
      element.setAttribute('tabindex', '-1');
      element.addEventListener('blur', () => element.removeAttribute('tabindex'), { once: true });
      element.focus({ preventScroll: true });
    }
  }
  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
};
