import { msg } from '@lit/localize';
import {
  coreValidationRules,
  type CoreValidationRule,
  type Violation as CoreViolation,
  type ViolationCorrection,
} from '@nl-design-system-community/clippy-a11y-validator';
import { CustomEvents } from '@/events';

/**
 * The correction the editor offers before the ones the validator package reports, for one violation.
 *
 * A function rather than an object because both halves are deliberately late: the fix needs the
 * element and the range, which exist only per violation, and `msg()` has to run once the locale is
 * loaded.
 *
 * Only for a fix that is not a DOM edit but an editor interaction, which the validator package
 * cannot offer. Rules whose only remedy is "go there and write something" get no correction at all:
 * the Focus action already takes the author to the spot.
 */
type EditorCorrection = (element: HTMLElement, range: Range | undefined) => ViolationCorrection;

/**
 * Selects a range and makes sure keyboard focus follows it. Outside a TipTap editor (readonly or
 * standalone mode) the browser does not move focus to the contenteditable container by itself, so
 * we walk up to the nearest focusable ancestor.
 */
const selectRange = (range: Range | undefined): void => {
  if (!range) return;

  const startNode = range.startContainer;
  const startElement = startNode instanceof HTMLElement ? startNode : startNode.parentElement;
  const focusTarget =
    startElement?.closest<HTMLElement>('[contenteditable]') ??
    startElement?.closest<HTMLElement>('[tabindex]') ??
    startElement;
  focusTarget?.focus();

  const selection = globalThis.getSelection();
  if (!selection) return;
  selection.removeAllRanges();
  selection.addRange(range);
};

export const editorCorrections: Partial<Record<CoreValidationRule, EditorCorrection>> = {
  // Alt text is written in the image dialog, which pre-fills the current src and alt.
  [coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT]: (element, range) => ({
    execute: () => {
      selectRange(range);
      const { alt, src } = element as HTMLImageElement;
      globalThis.dispatchEvent(
        new CustomEvent(CustomEvents.OPEN_IMAGE_DIALOG, {
          detail: { files: [{ alt, type: 'image/*', url: src }], replace: true },
        }),
      );
    },
    label: msg('Add alt text'),
  }),
};

/**
 * The cast is needed because a violation's `rule` is a plain string: a host can register its own
 * validations, so a lookup that finds nothing is normal.
 */
export const editorCorrection = (
  { element, rule }: CoreViolation,
  range: Range | undefined,
): ViolationCorrection | undefined => editorCorrections[rule as CoreValidationRule]?.(element, range);
