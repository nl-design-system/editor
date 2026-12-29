# @nl-design-system-community/drupal-ckeditor-plugin

## 0.7.12

### Patch Changes

- Updated dependencies [a42fb13]
  - @nl-design-system-community/editor@5.2.0
  - @nl-design-system-community/ckeditor-plugin@0.5.12

## 0.7.11

### Patch Changes

- @nl-design-system-community/editor@5.1.2
  - @nl-design-system-community/ckeditor-plugin@0.5.11

## 0.7.10

### Patch Changes

- @nl-design-system-community/editor@5.1.1
  - @nl-design-system-community/ckeditor-plugin@0.5.10

## 0.7.9

### Patch Changes

- Updated dependencies [0db61ed]
- Updated dependencies [65ed25f]
- Updated dependencies [1a4a56d]
  - @nl-design-system-community/editor@5.1.0
  - @nl-design-system-community/ckeditor-plugin@0.5.9

## 0.7.8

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
  - @nl-design-system-community/ckeditor-plugin@0.5.8

## 0.7.7

### Patch Changes

- 2f2695e: De knop "Alternatieve tekst toevoegen" bij een melding opent in CKEditor en Drupal nu het venster voor de alt-tekst van de afbeelding. Met `setAltTextButton` geef je aan welke knop dat venster opent, als je CMS de knop van CKEditor vervangt.
- Updated dependencies [8b5856f]
- Updated dependencies [e8f2c38]
- Updated dependencies [e7d3013]
- Updated dependencies [b88366b]
- Updated dependencies [2f2695e]
- Updated dependencies [820d082]
- Updated dependencies [2f2695e]
- Updated dependencies [08385c1]
- Updated dependencies [e7d3013]
- Updated dependencies [2f2695e]
- Updated dependencies [036d9cb]
- Updated dependencies [820d082]
  - @nl-design-system-community/editor@4.1.0
  - @nl-design-system-community/ckeditor-plugin@0.5.7

## 0.7.6

### Patch Changes

- @nl-design-system-community/editor@4.0.5
  - @nl-design-system-community/ckeditor-plugin@0.5.6

## 0.7.5

### Patch Changes

- b77053a: Start the page's scroll area below the Drupal toolbar while a drawer is open, so the toolbar no longer covers the top of the page scrollbar.
- Updated dependencies [de7b2d5]
- Updated dependencies [a613c40]
- Updated dependencies [5fc7f8b]
- Updated dependencies [49a217f]
  - @nl-design-system-community/ckeditor-plugin@0.5.5
  - @nl-design-system-community/editor@4.0.4

## 0.7.4

### Patch Changes

- Updated dependencies [20704fc]
  - @nl-design-system-community/editor@4.0.3
  - @nl-design-system-community/ckeditor-plugin@0.5.4

## 0.7.3

### Patch Changes

- Updated dependencies [b065112]
  - @nl-design-system-community/editor@4.0.2
  - @nl-design-system-community/ckeditor-plugin@0.5.3

## 0.7.2

### Patch Changes

- 1c108d7: Paginacontrole laat de contextuele links van Drupal ("Blok instellen", "Blok verwijderen") weg, via de nieuwe instelling voor de negeer-selector (standaard `.contextual`).
- Updated dependencies [bb64444]
- Updated dependencies [1c108d7]
  - @nl-design-system-community/editor@4.0.1
  - @nl-design-system-community/ckeditor-plugin@0.5.2

## 0.7.1

### Patch Changes

- f490c4a: `clippy-sidebar` is appended to the admin and front-end themes, so the validations and the content views are shown side by side with the page.
- Updated dependencies [fd06803]
- Updated dependencies [f490c4a]
- Updated dependencies [17168df]
  - @nl-design-system-community/editor@4.0.0
  - @nl-design-system-community/ckeditor-plugin@0.5.1

## 0.7.0

### Minor Changes

- d589b47: Added inline drawer support.

### Patch Changes

- c4d18d9: The Drupal module and TYPO3 extension are now called Clippy Editor in the CMS, and the README published with them only explains how to install and use them.
- Updated dependencies [76acf2b]
- Updated dependencies [f02b500]
- Updated dependencies [27b2c79]
- Updated dependencies [d589b47]
  - @nl-design-system-community/editor@3.0.0
  - @nl-design-system-community/ckeditor-plugin@0.5.0

## 0.6.1

### Patch Changes

- Updated dependencies [fe3b84b]
- Updated dependencies [ec815ff]
- Updated dependencies [163628c]
- Updated dependencies [7fed8f0]
- Updated dependencies [d7a2669]
- Updated dependencies [8b7248e]
- Updated dependencies [8b7248e]
- Updated dependencies [edb7e61]
  - @nl-design-system-community/editor@2.0.0
  - @nl-design-system-community/ckeditor-plugin@0.4.4

## 0.6.0

### Minor Changes

- 3eb95ac: The Extension archive is now created using `pnpm run pack`. Every version gets its own Extension release on GitHub, tagged `clippy-drupal@<version>` or `clippy-typo3@<version>`.

## 0.5.1

### Patch Changes

- Updated dependencies [c572413]
  - @nl-design-system-community/editor@1.11.0
  - @nl-design-system-community/ckeditor-plugin@0.4.3

## 0.5.0

### Minor Changes

- 19bdc0f: Add a Floating button position setting that puts the Page review button in the top right or bottom right corner on pages without an admin toolbar.

### Patch Changes

- Updated dependencies [19bdc0f]
  - @nl-design-system-community/editor@1.10.0
  - @nl-design-system-community/ckeditor-plugin@0.4.2

## 0.4.1

### Patch Changes

- 49f7e83: Clippy is always shown in Dutch, whatever the CMS interface language, until English copy is available.
- Updated dependencies [49f7e83]
  - @nl-design-system-community/editor@1.9.1
  - @nl-design-system-community/ckeditor-plugin@0.4.1

## 0.4.0

### Minor Changes

- 652c016: Add Page review to the Clippy Drupal module.
  The module now requires Drupal 11.1 or later.
- d8e68aa: Remove the content classes from CKEditor. CKEditor writes plain markup again: the `ContentClasses` plugin, the `contentClasses` editor config and `content-classes.json` are gone, as are Drupal's per-format **Content classes** tab and TYPO3's `Clippy` site set. The `@nl-design-system-community/editor/content-classes` entry point is removed; the Tiptap editor keeps its classes for styling.

### Patch Changes

- Updated dependencies [520bb5e]
- Updated dependencies [081b960]
- Updated dependencies [d8e68aa]
  - @nl-design-system-community/ckeditor-plugin@0.4.0
  - @nl-design-system-community/editor@1.9.0

## 0.3.3

### Patch Changes

- @nl-design-system-community/ckeditor-plugin@0.3.3

## 0.3.2

### Patch Changes

- @nl-design-system-community/ckeditor-plugin@0.3.2

## 0.3.1

### Patch Changes

- @nl-design-system-community/ckeditor-plugin@0.3.1

## 0.3.0

### Minor Changes

- d3b212b: Add the Alt-text wizard to the alt-text balloon of inline images in Drupal.

### Patch Changes

- Updated dependencies [6a3702e]
  - @nl-design-system-community/ckeditor-plugin@0.3.0

## 0.2.1

### Patch Changes

- @nl-design-system-community/ckeditor-plugin@0.2.1

## 0.2.0

### Minor Changes

- 6e78b92: Make the design-system content classes configurable. CKEditor reads them from the `contentClasses` editor config, and Drupal exposes them per text format, where a class can be changed or cleared.

### Patch Changes

- Updated dependencies [6e78b92]
- Updated dependencies [8a9b19f]
  - @nl-design-system-community/ckeditor-plugin@0.2.0

## 0.1.0

### Minor Changes

- 83406ca: Apply the design-system content classes to CKEditor content.

### Patch Changes

- Updated dependencies [83406ca]
  - @nl-design-system-community/ckeditor-plugin@0.1.0

## 0.0.2

### Patch Changes

- @nl-design-system-community/ckeditor-plugin@0.0.2
