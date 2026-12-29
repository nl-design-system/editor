import type { ValidatorConfig } from '@nl-design-system-community/clippy-a11y-validator';
import type { ViolationsMap } from '@/types/validation';
import '@/components/validations/gutter';
import {
  DEFAULT_FLOATING_POSITION,
  isFloatingPosition,
  type FloatingPosition,
} from '@/components/toolbar/toolbar-accessibility-notifications';
import { validationInteractionMode } from '@/constants';
import { CustomEvents, type ValidationsDrawerToggleEvent } from '@/events';
import { ClippyHub } from '@/hub';
import { THEME_CLASSES } from '@/utils/colorScheme';

const IDENTIFIER = 'clippy-page-review';
const DEFAULT_REVIEW_ROOT = 'main, [role=main]';

export type { FloatingPosition };

export interface PageReviewOptions {
  /** Settings for the validation rules, such as `maxHeadingLength` and `topHeadingLevel`. */
  config?: ValidatorConfig;
  /** Where the trigger goes. Without one, the trigger floats over the page. */
  mount?: HTMLElement;
  /** The screen corner of a floating trigger. Defaults to `bottom-right`. */
  floatingPosition?: FloatingPosition;
  /** The Review root selector. Falls back to `main, [role=main]`, then `body`. */
  reviewRoot?: string;
  reviewIgnores?: string;
  /** Show the gutter markers from load (default), or only while the drawer is open. */
  gutter?: 'always' | 'drawer';
}

const resolveReviewRoot = (selector?: string): HTMLElement =>
  (selector ? document.querySelector<HTMLElement>(selector) : null) ??
  document.querySelector<HTMLElement>(DEFAULT_REVIEW_ROOT) ??
  document.body;

const withoutCorrections = (violationsMap: ViolationsMap): ViolationsMap => {
  for (const violation of violationsMap.values()) {
    delete violation.corrections;
  }
  return violationsMap;
};

export class PageReview extends ClippyHub {
  readonly #trigger = document.createElement('clippy-accessibility-notifications');
  readonly #gutter = document.createElement('clippy-validations-gutter');
  readonly #reviewRoot: HTMLElement;

  static mount(options: PageReviewOptions = {}): PageReview {
    return new PageReview(options);
  }

  private constructor({
    config,
    floatingPosition = DEFAULT_FLOATING_POSITION,
    gutter = 'always',
    mount,
    reviewIgnores,
    reviewRoot,
  }: PageReviewOptions) {
    const target = resolveReviewRoot(reviewRoot);
    super({
      adaptViolations: withoutCorrections,
      config,
      identifier: IDENTIFIER,
      ignores: reviewIgnores || undefined,
      target,
    });
    this.#reviewRoot = target;

    if (mount) {
      mount.append(this.#trigger);
    } else {
      this.#trigger.floating = true;
      if (isFloatingPosition(floatingPosition)) {
        this.#trigger.floatingPosition = floatingPosition;
      }
      this.#trigger.classList.add(...THEME_CLASSES);
      document.body.append(this.#trigger);
    }
    this.#gutter.classList.add(...THEME_CLASSES);
    this.#gutter.mode = validationInteractionMode.DRAWER;
    this.#gutter.overlay = true;
    this.#gutter.contentElement = this.#reviewRoot;
    this.connect({ gutter: this.#gutter, trigger: this.#trigger });
    if (gutter === 'always') {
      this.#reviewRoot.append(this.#gutter);
    } else {
      globalThis.addEventListener(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, this.#handleDrawerToggle);
    }

    (globalThis.requestIdleCallback ?? setTimeout)(() => this.validate().catch(console.error));
  }

  readonly #handleDrawerToggle = (event: Event): void => {
    const { identifier, open } = (event as ValidationsDrawerToggleEvent).detail;
    if (identifier !== IDENTIFIER) return;
    if (open) {
      this.#reviewRoot.append(this.#gutter);
    } else {
      this.#gutter.remove();
    }
  };

  override destroy(): void {
    super.destroy();
    globalThis.removeEventListener(CustomEvents.VALIDATIONS_DRAWER_TOGGLE, this.#handleDrawerToggle);
    this.#gutter.remove();
    this.#trigger.remove();
  }
}
