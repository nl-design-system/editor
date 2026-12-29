# @nl-design-system-community/ckeditor-plugin

## 0.5.12

### Patch Changes

- Updated dependencies [a42fb13]
  - @nl-design-system-community/editor@5.2.0

## 0.5.11

### Patch Changes

- @nl-design-system-community/editor@5.1.2

## 0.5.10

### Patch Changes

- @nl-design-system-community/editor@5.1.1

## 0.5.9

### Patch Changes

- Updated dependencies [0db61ed]
- Updated dependencies [65ed25f]
- Updated dependencies [1a4a56d]
  - @nl-design-system-community/editor@5.1.0

## 0.5.8

### Patch Changes

- 90a9163: De zijbalk is nu een dialoog in plaats van een region. Op een smal scherm bedekt hij de pagina als modale dialoog, zodat je met Tab niet meer op de pagina erachter komt, en sluit hij als je Focus of een onderdeel van het documentoverzicht kiest, zodat de focus naar die inhoud gaat; de optie `focusViolation(violation)` heet nu `focusContent(element)`.
- Updated dependencies [90a9163]
- Updated dependencies [06c29c4]
- Updated dependencies [141cc97]
- Updated dependencies [62c2117]
- Updated dependencies [fcd9f03]
- Updated dependencies [97c696c]
- Updated dependencies [b5a44d0]
- Updated dependencies [e0bc9a2]
- Updated dependencies [c736bed]
- Updated dependencies [dbed945]
  - @nl-design-system-community/editor@5.0.0

## 0.5.7

### Patch Changes

- 2f2695e: De knop "Alternatieve tekst toevoegen" bij een melding opent in CKEditor en Drupal nu het venster voor de alt-tekst van de afbeelding. Met `setAltTextButton` geef je aan welke knop dat venster opent, als je CMS de knop van CKEditor vervangt.
- Updated dependencies [8b5856f]
- Updated dependencies [e8f2c38]
- Updated dependencies [e7d3013]
- Updated dependencies [b88366b]
- Updated dependencies [2f2695e]
- Updated dependencies [820d082]
- Updated dependencies [08385c1]
- Updated dependencies [e7d3013]
- Updated dependencies [2f2695e]
- Updated dependencies [036d9cb]
- Updated dependencies [820d082]
  - @nl-design-system-community/editor@4.1.0

## 0.5.6

### Patch Changes

- @nl-design-system-community/editor@4.0.5

## 0.5.5

### Patch Changes

- de7b2d5: Put the caret inside an empty paragraph when you jump to its notification, instead of at the end of the paragraph before it, and scroll the page to it while the drawer is open.
- 5fc7f8b: Make fixes applied from the validations sidebar undoable, and stop them from clearing the existing undo history.
- Updated dependencies [de7b2d5]
- Updated dependencies [a613c40]
- Updated dependencies [49a217f]
  - @nl-design-system-community/editor@4.0.4

## 0.5.4

### Patch Changes

- Updated dependencies [20704fc]
  - @nl-design-system-community/editor@4.0.3

## 0.5.3

### Patch Changes

- Updated dependencies [b065112]
  - @nl-design-system-community/editor@4.0.2

## 0.5.2

### Patch Changes

- Updated dependencies [bb64444]
- Updated dependencies [1c108d7]
  - @nl-design-system-community/editor@4.0.1

## 0.5.1

### Patch Changes

- Updated dependencies [fd06803]
- Updated dependencies [f490c4a]
- Updated dependencies [17168df]
  - @nl-design-system-community/editor@4.0.0

## 0.5.0

### Minor Changes

- d589b47: Added inline drawer support.

### Patch Changes

- f02b500: Temporarily disable `HEADING_MUST_START_AT_LEVEL_ONE`: content in a CMS editor is part of a page that provides its own `h1`. Heading levels after the first heading are still validated.
- Updated dependencies [76acf2b]
- Updated dependencies [27b2c79]
- Updated dependencies [d589b47]
  - @nl-design-system-community/editor@3.0.0

## 0.4.4

### Patch Changes

- 8b7248e: Route every correction of a violation through the CKEditor model, not just the first.
- Updated dependencies [fe3b84b]
- Updated dependencies [ec815ff]
- Updated dependencies [163628c]
- Updated dependencies [7fed8f0]
- Updated dependencies [d7a2669]
- Updated dependencies [8b7248e]
- Updated dependencies [edb7e61]
  - @nl-design-system-community/editor@2.0.0

## 0.4.3

### Patch Changes

- Updated dependencies [c572413]
  - @nl-design-system-community/editor@1.11.0

## 0.4.2

### Patch Changes

- Updated dependencies [19bdc0f]
  - @nl-design-system-community/editor@1.10.0

## 0.4.1

### Patch Changes

- Updated dependencies [49f7e83]
  - @nl-design-system-community/editor@1.9.1

## 0.4.0

### Minor Changes

- d8e68aa: Remove the content classes from CKEditor. CKEditor writes plain markup again: the `ContentClasses` plugin, the `contentClasses` editor config and `content-classes.json` are gone, as are Drupal's per-format **Content classes** tab and TYPO3's `Clippy` site set. The `@nl-design-system-community/editor/content-classes` entry point is removed; the Tiptap editor keeps its classes for styling.

### Patch Changes

- 520bb5e: Add `ClippyHub`, exported from the new `@nl-design-system-community/editor/hub` entry. It validates an element's live DOM, waits for media inside it to settle, debounces repeated runs and feeds the result to a trigger, drawer and optional gutter that share one identifier. The CKEditor plugin now uses it, so several editors on one page no longer cancel each other's debounced validation.
- Updated dependencies [520bb5e]
- Updated dependencies [081b960]
- Updated dependencies [d8e68aa]
  - @nl-design-system-community/editor@1.9.0

## 0.3.3

### Patch Changes

- Updated dependencies [024afeb]
  - @nl-design-system-community/editor@1.8.3

## 0.3.2

### Patch Changes

- @nl-design-system-community/editor@1.8.2

## 0.3.1

### Patch Changes

- @nl-design-system-community/editor@1.8.1

## 0.3.0

### Minor Changes

- 6a3702e: Add the Alt-text wizard to CKEditor.

### Patch Changes

- Updated dependencies [6a3702e]
  - @nl-design-system-community/editor@1.8.0

## 0.2.1

### Patch Changes

- Updated dependencies [61fbcba]
  - @nl-design-system-community/editor@1.7.0

## 0.2.0

### Minor Changes

- 6e78b92: Make the design-system content classes configurable. CKEditor reads them from the `contentClasses` editor config, and Drupal exposes them per text format, where a class can be changed or cleared.

### Patch Changes

- 8a9b19f: Restore opening the validations drawer by clicking a gutter indicator in the CKEditor plugin. The gutter now accepts a standalone `identifier` property, so hosts without a `<clippy-context>` provider can scope its drawer events to the right editor.
- Updated dependencies [6e78b92]
- Updated dependencies [8a9b19f]
  - @nl-design-system-community/editor@1.6.0

## 0.1.0

### Minor Changes

- 83406ca: Apply the design-system content classes to CKEditor content.

### Patch Changes

- Updated dependencies [47f4dc2]
- Updated dependencies [e0d51ea]
  - @nl-design-system-community/editor@1.5.0

## 0.0.2

### Patch Changes

- @nl-design-system-community/editor@1.4.3
