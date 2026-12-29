# @nl-design-system-community/editor-react

## 4.0.4

### Patch Changes

- Updated dependencies [a42fb13]
  - @nl-design-system-community/editor@5.2.0

## 4.0.3

### Patch Changes

- @nl-design-system-community/editor@5.1.2

## 4.0.2

### Patch Changes

- @nl-design-system-community/editor@5.1.1

## 4.0.1

### Patch Changes

- Updated dependencies [0db61ed]
- Updated dependencies [65ed25f]
- Updated dependencies [1a4a56d]
  - @nl-design-system-community/editor@5.1.0

## 4.0.0

### Major Changes

- 90a9163: De zijbalk is nu een dialoog in plaats van een region. Op een smal scherm bedekt hij de pagina als modale dialoog, zodat je met Tab niet meer op de pagina erachter komt, en sluit hij als je Focus of een onderdeel van het documentoverzicht kiest, zodat de focus naar die inhoud gaat; de optie `focusViolation(violation)` heet nu `focusContent(element)`.

### Patch Changes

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

## 3.0.7

### Patch Changes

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

## 3.0.6

### Patch Changes

- @nl-design-system-community/editor@4.0.5

## 3.0.5

### Patch Changes

- Updated dependencies [de7b2d5]
- Updated dependencies [a613c40]
- Updated dependencies [49a217f]
  - @nl-design-system-community/editor@4.0.4

## 3.0.4

### Patch Changes

- Updated dependencies [20704fc]
  - @nl-design-system-community/editor@4.0.3

## 3.0.3

### Patch Changes

- Updated dependencies [b065112]
  - @nl-design-system-community/editor@4.0.2

## 3.0.2

### Patch Changes

- Updated dependencies [bb64444]
- Updated dependencies [1c108d7]
  - @nl-design-system-community/editor@4.0.1

## 3.0.1

### Patch Changes

- Updated dependencies [fd06803]
- Updated dependencies [f490c4a]
- Updated dependencies [17168df]
  - @nl-design-system-community/editor@4.0.0

## 3.0.0

### Major Changes

- d589b47: Added inline drawer support.

### Patch Changes

- 76acf2b: Export `package.json`, so tools can read the package metadata by package name.
- Updated dependencies [76acf2b]
- Updated dependencies [27b2c79]
- Updated dependencies [d589b47]
  - @nl-design-system-community/editor@3.0.0

## 2.0.0

### Major Changes

- ec815ff: The Clippy hub is now the only way to feed the validation components.

### Patch Changes

- Updated dependencies [fe3b84b]
- Updated dependencies [ec815ff]
- Updated dependencies [163628c]
- Updated dependencies [7fed8f0]
- Updated dependencies [d7a2669]
- Updated dependencies [8b7248e]
- Updated dependencies [edb7e61]
  - @nl-design-system-community/editor@2.0.0

## 1.3.14

### Patch Changes

- Updated dependencies [c572413]
  - @nl-design-system-community/editor@1.11.0

## 1.3.13

### Patch Changes

- Updated dependencies [19bdc0f]
  - @nl-design-system-community/editor@1.10.0

## 1.3.12

### Patch Changes

- Updated dependencies [49f7e83]
  - @nl-design-system-community/editor@1.9.1

## 1.3.11

### Patch Changes

- Updated dependencies [520bb5e]
- Updated dependencies [081b960]
- Updated dependencies [d8e68aa]
  - @nl-design-system-community/editor@1.9.0

## 1.3.10

### Patch Changes

- Updated dependencies [024afeb]
  - @nl-design-system-community/editor@1.8.3

## 1.3.9

### Patch Changes

- @nl-design-system-community/editor@1.8.2

## 1.3.8

### Patch Changes

- @nl-design-system-community/editor@1.8.1

## 1.3.7

### Patch Changes

- Updated dependencies [6a3702e]
  - @nl-design-system-community/editor@1.8.0

## 1.3.6

### Patch Changes

- Updated dependencies [61fbcba]
  - @nl-design-system-community/editor@1.7.0

## 1.3.5

### Patch Changes

- Updated dependencies [6e78b92]
- Updated dependencies [8a9b19f]
  - @nl-design-system-community/editor@1.6.0

## 1.3.4

### Patch Changes

- Updated dependencies [47f4dc2]
- Updated dependencies [e0d51ea]
  - @nl-design-system-community/editor@1.5.0

## 1.3.3

### Patch Changes

- @nl-design-system-community/editor@1.4.3

## 1.3.2

### Patch Changes

- cae22af: Fix: prevent editor from rendering server side
- Updated dependencies [cae22af]
  - @nl-design-system-community/editor@1.4.2

## 1.3.1

### Patch Changes

- fd91384: Fixes:
  - slot attribute from "content" to "value"
  - duplicate editor id fix
  - Component hierarchy
  - Update of examples
- Updated dependencies [fd91384]
  - @nl-design-system-community/editor@1.4.1

## 1.3.0

### Minor Changes

- 7659df9: ## Release notes

  ### "Correct" button — apply fixes automatically

  Every validation item in the drawer now has a **Correct** button that applies the suggested fix automatically. Supported corrections include fixing heading order, converting pseudo-lists to semantic lists, removing empty marks, removing underlines, adding missing table headings, and more.

  ### Configurable toolbar

  The toolbar is now configurable. Pass a `toolbar` attribute or property to `<clippy-context>` to choose which buttons are shown and in what order.

  ### Filterable validation drawer

  Each validation item in the accessibility drawer can now be opened individually to show its full tip and "Correct" button. The drawer also has severity filter tabs (All / Errors / Warnings / Tips) so authors can focus on the most important issues first.

  ### Heading structure panel

  A new `<clippy-heading-structure>` component renders a navigable table of contents in a side drawer. Clicking a heading scrolls the editor to that heading and highlights any related validation issue in the gutter.

  ### Content preview

  A new `<clippy-content-view>` component displays a read-only preview of the document alongside the editor, with a top bar showing the document title and a toggle for the heading structure panel.

  ### React: new components and events

  The React wrapper now exposes `<ClippyContentView>`, `<ClippyHeadingStructure>`, and `<ClippyValidationsList>` components.

### Patch Changes

- Updated dependencies [7659df9]
  - @nl-design-system-community/editor@1.4.0

## 1.2.0

### Minor Changes

- 04c84a9: Release with type definitions

## 1.1.1

### Patch Changes

- 9dd7ac4: Add `expertteam-digitale-toegankelijkheid` keyword to npm packages.
- Updated dependencies [9dd7ac4]
  - @nl-design-system-community/editor@1.3.1

## 1.1.0

### Minor Changes

- 40f3ceb: Render slot content in react and editor package

### Patch Changes

- Updated dependencies [40f3ceb]
  - @nl-design-system-community/editor@1.3.0

## 1.0.6

### Patch Changes

- Updated dependencies [018197f]
  - @nl-design-system-community/editor@1.2.0

## 1.0.5

### Patch Changes

- Updated dependencies [19c101e]
  - @nl-design-system-community/editor@1.1.0

## 1.0.4

### Patch Changes

- 9bd5f26: Fix: Add globals to rollup options for ssr react conflict

## 1.0.3

### Patch Changes

- 53a7634: Internal changes only.

## 1.0.2

### Patch Changes

- 460ed19: Fix missing main field in package.json, move react to peerDependencies and version 18

## 1.0.1

### Patch Changes

- f83fdbd: Internal changes only.
- Updated dependencies [f83fdbd]
  - @nl-design-system-community/editor@1.0.1

## 1.0.0

### Major Changes

- 8cd7f29: Initial npm release of package

### Patch Changes

- Updated dependencies [8cd7f29]
  - @nl-design-system-community/editor@1.0.0
