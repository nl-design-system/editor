import type { Fragment } from './types/fragment.ts';
import type { Selector } from './types/selector.ts';
import type { ValidationContext } from './types/validation.ts';
import type { ValidatorConfig } from './types/validator.ts';
import { defaultConfig } from './config.ts';
import { selectors } from './consts/selectors.ts';

export const matchingElements = (documentContent: readonly Fragment[], selector: Selector): HTMLElement[] =>
  documentContent.flatMap((fragment) =>
    [...fragment.querySelectorAll(selector)].filter(
      (element): element is HTMLElement => element instanceof HTMLElement && !element.closest(selectors.IGNORE),
    ),
  );

type Direction = 'after' | 'before';

const siblingMatches = (element: HTMLElement, selector: Selector, direction: Direction): HTMLElement[] => {
  const next = direction === 'before' ? 'previousElementSibling' : 'nextElementSibling';
  const matches: HTMLElement[] = [];
  let sibling = element[next];

  while (sibling instanceof HTMLElement && sibling.matches(selector)) {
    matches.push(sibling);
    sibling = sibling[next];
  }

  return matches;
};

/** Answers the lookups a document validation reads the document through. One instance per pass. */
export class DocumentContext {
  readonly #documentContent: readonly Fragment[];
  readonly #config: Required<ValidatorConfig>;
  readonly #matches = new Map<Selector, HTMLElement[]>();
  #positions: Map<HTMLElement, number> | undefined;

  constructor(documentContent: readonly Fragment[], config: Required<ValidatorConfig> = defaultConfig) {
    this.#documentContent = documentContent;
    this.#config = config;
  }

  for(element: HTMLElement): ValidationContext {
    return {
      config: this.#config,
      precedingMatches: (selector) => this.#documentMatches(element, selector, 'before'),
      precedingSiblingMatches: (selector) => siblingMatches(element, selector, 'before'),
      subsequentMatches: (selector) => this.#documentMatches(element, selector, 'after'),
      subsequentSiblingMatches: (selector) => siblingMatches(element, selector, 'after'),
    };
  }

  #documentMatches(element: HTMLElement, selector: Selector, direction: Direction): HTMLElement[] {
    const positions = this.#elementPositions();
    const position = positions.get(element);
    if (position === undefined) return [];

    const candidates = this.#matchingElements(selector);
    const side =
      direction === 'before'
        ? candidates.filter((candidate) => positions.get(candidate)! < position).reverse()
        : candidates.filter((candidate) => positions.get(candidate)! > position);

    return side.filter((candidate) => !candidate.contains(element) && !element.contains(candidate));
  }

  /** Queried once per selector, as the pass does not change the document. */
  #matchingElements(selector: Selector): HTMLElement[] {
    let matches = this.#matches.get(selector);
    if (matches === undefined) {
      matches = matchingElements(this.#documentContent, selector);
      this.#matches.set(selector, matches);
    }
    return matches;
  }

  #elementPositions(): Map<HTMLElement, number> {
    this.#positions ??= new Map(this.#matchingElements('*').map((element, index) => [element, index]));
    return this.#positions;
  }
}
