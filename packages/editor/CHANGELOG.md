# @nl-design-system-community/editor

## 5.2.0

### Minor Changes

- a42fb13: Paginacontrole en de Clippy hub accepteren de optie `config`, waarmee je de validatieregels afstemt op je eigen content, bijvoorbeeld `PageReview.mount({ config: { maxHeadingLength: 90, topHeadingLevel: 1 } })`. `runValidation` accepteert dezelfde instellingen als vierde argument.

### Patch Changes

- Updated dependencies [0ed7aaf]
  - @nl-design-system-community/clippy-a11y-validator@1.3.3

## 5.1.2

### Patch Changes

- Updated dependencies [1c853e5]
  - @nl-design-system-community/clippy-a11y-validator@1.3.2

## 5.1.1

### Patch Changes

- Updated dependencies [9bf4202]
  - @nl-design-system-community/clippy-a11y-validator@1.3.1

## 5.1.0

### Minor Changes

- 65ed25f: Fix and extend the image bubble menu. Images can wrap with text on the left or right, or break the text aligned left, centred or right; the alignment buttons are disabled while text wraps, and the active options are shown as pressed. Each group in the menu is a single Tab stop with arrow-key navigation, Escape returns to the image, and selecting an image announces the shortcut (Control+F9, Command+F9 on macOS) that moves focus to the menu.

### Patch Changes

- 0db61ed: Het voorbeeld in het venster "Link invoegen/bewerken" bestaat nu uit één link met een icoon. De aparte link met alleen een icoon en zonder toegankelijke naam is vervallen. De toegankelijke naam van de link vermeldt dat deze in een nieuw tabblad opent.
- 1a4a56d: De verplichte velden "URL" in het venster "Link invoegen/bewerken" en "Bron" in het venster "Afbeelding invoegen" hebben nu "(verplicht)" in hun zichtbare label.
- Updated dependencies [af077ea]
- Updated dependencies [fb93f21]
  - @nl-design-system-community/clippy-a11y-validator@1.3.0

## 5.0.0

### Major Changes

- 90a9163: De zijbalk is nu een dialoog in plaats van een region. Op een smal scherm bedekt hij de pagina als modale dialoog, zodat je met Tab niet meer op de pagina erachter komt, en sluit hij als je Focus of een onderdeel van het documentoverzicht kiest, zodat de focus naar die inhoud gaat; de optie `focusViolation(violation)` heet nu `focusContent(element)`.

### Patch Changes

- 06c29c4: De knop voor toegankelijkheidsmeldingen staat nu op één lijn met de andere knoppen in de werkbalk.
- 141cc97: De naam van de knop "Toon toegankelijkheidsmeldingen" bevat nu het aantal meldingen, zodat gebruikers van een schermlezer ook op de knop zelf horen dat er meldingen zijn.
- 62c2117: De focusrand van de tabs in "Documentoverzicht" ("Kopstructuur", "Links", "Taalwijzigingen") wordt niet meer afgesneden door de tablijst, maar valt nu volledig binnen de tab.
- fcd9f03: Show a border with sufficient contrast around pressed toolbar buttons and validation filters in the dark colour scheme, and show their full focus outline at the top of the drawer.
- 97c696c: Het menu voor tekstuitlijning in de werkbalk heeft ook in het donkere kleurschema genoeg contrast en staat nu netjes onder de knop.
- b5a44d0: Fix the text color of the keyboard shortcuts dialog, so its tables stay readable in dark mode.
- e0bc9a2: The keyboard shortcuts dialog now fits narrow screens and 400% zoom: it no longer runs off the right edge, and the shortcut tables wrap their text.
- c736bed: Knoppen in de werkbalk met alleen een icoon tonen bij hover en focus een toggletip met hun naam en, waar die er is, de sneltoets. De inhoud van de toggletip wordt ook als beschrijving van de knop voorgelezen.
- dbed945: Je kunt het formaat van een afbeelding nu met het toetsenbord aanpassen: de velden "Breedte (px)" en "Hoogte (px)" in het venster "Afbeelding bewerken" veranderen de afbeelding direct in de editor.

## 4.1.0

### Minor Changes

- 820d082: De filters van de validaties tonen Fouten, Waarschuwingen en Tips in de kleur van hun ernst.

### Patch Changes

- 8b5856f: Ongenummerde lijsten tonen opsommingstekens in plaats van nummers wanneer `clippy-theme` samen met een thema zonder tokens voor opsommingstekens wordt gebruikt, zoals het ma-thema.
- e8f2c38: Het menu van de toegankelijkheidsknop staat onder de knop en blijft daar tijdens het scrollen. De menu-items hebben een icoon en staan in twee groepen: 'Validaties' en 'Documentoverzichten'. Het zijpaneel heet nu 'Documentoverzichten' in plaats van 'Documentoverzicht'.
- e7d3013: Meerdere afbeeldingen tegelijk plakken, slepen of selecteren voegt nu alle afbeeldingen in, in plaats van alleen de eerste.
- b88366b: De naam van de knop voor tekstuitlijning in de werkbalk beschrijft nu de functie, gevolgd door de huidige uitlijning: bijvoorbeeld 'Tekstuitlijning: Centreren' in plaats van 'Centreren'.
- 2f2695e: De knoppen om een melding op te lossen, zoals "Alternatieve tekst toevoegen", staan in CKEditor nu ook in de taal van de pagina.
- 08385c1: Het URL-veld in het dialoogvenster 'Link invoegen/bewerken' heeft nu het zichtbare label 'URL' als toegankelijke naam, zodat het met spraakbediening te activeren is.
- e7d3013: Als je een afbeelding plakt, sleept of selecteert, wordt de bestandsnaam niet meer ingevuld als alt-tekst.
- 2f2695e: Je kunt de alt-tekst, breedte en hoogte van een bestaande afbeelding nu weer leegmaken in het afbeeldingsvenster.
- 036d9cb: De velden voor de afmetingen van een afbeelding tonen de eenheid nu in het label: "Breedte (px)" en "Hoogte (px)".
- 820d082: Het aantal bij de filters van de validaties staat nu in een ronde badge in de standaardkleur.
- Updated dependencies [820d082]
- Updated dependencies [348b6f8]
- Updated dependencies [8044217]
- Updated dependencies [bea96ee]
- Updated dependencies [4d35cd0]
  - @nl-design-system-community/clippy-a11y-validator@1.2.0
  - @nl-design-system-community/clippy-alt-text-wizard@0.2.5

## 4.0.5

### Patch Changes

- Updated dependencies [63ef622]
  - @nl-design-system-community/clippy-a11y-validator@1.1.0

## 4.0.4

### Patch Changes

- de7b2d5: Put the caret inside an empty paragraph when you jump to its notification, instead of at the end of the paragraph before it, and scroll the page to it while the drawer is open.
- a613c40: Scroll the page in `<body>` while a drawer is open, so the page scrollbar sits beside the drawer instead of next to the drawer's own scrollbar at the screen edge.
- 49a217f: Align the page review gutter when the review root has display: contents

## 4.0.3

### Patch Changes

- 20704fc: Mark the language name shown in the language selector with its own language, so screen readers pronounce it correctly.

## 4.0.2

### Patch Changes

- b065112: Give the editing area and the text style and language selects an accessible name, and drop the link button's aria-controls, which pointed to an id that did not exist.

## 4.0.1

### Patch Changes

- bb64444: `@nl-design-system-community/clippy-components` bijgewerkt naar 3.10.1.
- 1c108d7: Paginacontrole laat elementen met een `data-clippy-ignore`-attribuut weg uit de validatie en de Content views. Met de nieuwe optie `reviewIgnores` voeg je daar een CSS-selector aan toe, bijvoorbeeld voor CMS-bewerkingslinks.
- Updated dependencies [bb64444]
  - @nl-design-system-community/clippy-alt-text-wizard@0.2.4

## 4.0.0

### Major Changes

- fd06803: `clippy-validation-item`: de property `solution` is vervangen door `solutions`, een lijst met HTML. Eén oplossing wordt getoond zoals hij is, meerdere oplossingen als opsomming.
- f490c4a: Replace `clippy-validations-drawer` with a generic `clippy-sidebar` that shows the validations or the content views.
  
  - `clippy-sidebar` is a drawer with a header beside the close button, a body and an optional footer. The Clippy hub docks it as `hub.drawer` and shows `clippy-validations-view` with the validations or `clippy-content-views` with the content views in it, one at a time. `ValidationsDrawer` is replaced by `Drawer`, `ValidationsView` and `ContentViews`.
  - Clicking a gutter indicator or a content view item no longer shows a validation card inline: an indicator opens its validations in the drawer, and a content view item is focused in the editor. The `FOCUS_VALIDATION_ITEM_IN_GUTTER` event and its `FocusValidationItemInGutterDetail` and `FocusValidationItemInGutterEvent` types are removed.
  - Switch between the content views (heading structure, links and language changes) with tabs in the header of the drawer.
  - Every content view starts with a heading, an explanation and a link to the NL Design System guidelines. The validations of a heading or link open from an icon button in the colour of their severity. Headings with a validation are shown in that colour, links are shown like validation titles, and the language changes also show the document language.

### Minor Changes

- 17168df: De correctie voor een afbeelding zonder alternatieve tekst heet nu "Alternatieve tekst toevoegen" in plaats van "Bewerken".

### Patch Changes

- Updated dependencies [17168df]
- Updated dependencies [fd06803]
  - @nl-design-system-community/clippy-a11y-validator@1.0.0

## 3.0.0

### Major Changes

- d589b47: Added inline drawer support.

### Patch Changes

- 76acf2b: Export `package.json`, so tools can read the package metadata by package name.
- 27b2c79: Re-validate the content of a Clippy hub after a correction is applied.
- Updated dependencies [76acf2b]
- Updated dependencies [786ba80]
- Updated dependencies [f02b500]
- Updated dependencies [4c23707]
  - @nl-design-system-community/clippy-a11y-validator@0.5.0
  - @nl-design-system-community/clippy-alt-text-wizard@0.2.3

## 2.0.0

### Major Changes

- ec815ff: The Clippy hub is now the only way to feed the validation components.

### Minor Changes

- fe3b84b: Expand the solution in place on a validation card, below the link to the extensive explanation, instead of swapping it for the explanation behind a Back button.
- 163628c: The validation views take their data from a Clippy hub by property.
- 7fed8f0: `<clippy-editor>` validates through a Clippy hub on its Tiptap editable instead of Lit context, and passes its Tiptap instance to its toolbar, content and bubble menu as the `editor` property.
- d7a2669: When a violation offers more than one correction, a menu button next to Correct lists the alternatives.
- 8b7248e: `clippy-validation-item` takes `corrections` instead of `correction`, and offers the first one.
- edb7e61: Every Clippy hub on a page needs its own identifier: creating a `ClippyHub` with an identifier that another hub on the page already uses throws an error.

### Patch Changes

- Updated dependencies [8aff09a]
- Updated dependencies [8b7248e]
- Updated dependencies [8b7248e]
- Updated dependencies [1139765]
  - @nl-design-system-community/clippy-a11y-validator@0.4.0

## 1.11.0

### Minor Changes

- c572413: The validations gutter is now a single tab stop: use the arrow keys, Home and End to move between its lines. The line marker beside the text is a visual indicator only, and Page review's gutter is reachable by keyboard. A line with a single validation names its button after that validation.

## 1.10.0

### Minor Changes

- 19bdc0f: Add a `floatingPosition` option to `PageReview.mount()` that puts the floating trigger in the top right or bottom right corner of the screen.

## 1.9.1

### Patch Changes

- 49f7e83: Clippy is always shown in Dutch, whatever the CMS interface language, until English copy is available.
- Updated dependencies [49f7e83]
  - @nl-design-system-community/clippy-alt-text-wizard@0.2.2

## 1.9.0

### Minor Changes

- 520bb5e: Add `ClippyHub`, exported from the new `@nl-design-system-community/editor/hub` entry. It validates an element's live DOM, waits for media inside it to settle, debounces repeated runs and feeds the result to a trigger, drawer and optional gutter that share one identifier. The CKEditor plugin now uses it, so several editors on one page no longer cancel each other's debounced validation.
- 081b960: Add Page review, exported from the new `@nl-design-system-community/editor/page-review` entry as a single self-contained ES module. Start it with `PageReview.mount(options)`.
- d8e68aa: Remove the content classes from CKEditor. CKEditor writes plain markup again: the `ContentClasses` plugin, the `contentClasses` editor config and `content-classes.json` are gone, as are Drupal's per-format **Content classes** tab and TYPO3's `Clippy` site set. The `@nl-design-system-community/editor/content-classes` entry point is removed; the Tiptap editor keeps its classes for styling.

## 1.8.3

### Patch Changes

- 024afeb: The validations drawer now moves below the editor content when they do not fit side by side, instead of squeezing the content to zero width on narrow screens and at high zoom levels.

## 1.8.2

### Patch Changes

- Updated dependencies [4125932]
- Updated dependencies [087c648]
  - @nl-design-system-community/clippy-a11y-validator@0.3.0

## 1.8.1

### Patch Changes

- Updated dependencies [17fd337]
  - @nl-design-system-community/clippy-a11y-validator@0.2.1

## 1.8.0

### Minor Changes

- 6a3702e: Add the Alt-text wizard to CKEditor.

### Patch Changes

- Updated dependencies [6a3702e]
  - @nl-design-system-community/clippy-alt-text-wizard@0.2.1

## 1.7.0

### Minor Changes

- 61fbcba: Fill the validation item card from the documentation for the rule a violation names, and give it
  two views: it opens on the explanation — what is wrong with the content — with a "Oplossing" button
  into the second view, which says how to resolve it, and a button back. That button shares a line
  with the link to the WCAG criterion, which now carries an external-link icon. Focus follows the
  view, so the keyboard lands on the button that replaced the one it activated.
  
  `clippy-validation-item` takes an `explanation` alongside its `heading`, `href` and `solution`, and
  the editor no longer resolves documentation itself — every field comes off the violation's messages.
  `documentationId` is gone from the card. The `solution-html` slot still overrides the explanation.
  
  The card no longer renders `title` and `solution` as markdown: the validator supplies the markup.

### Patch Changes

- Updated dependencies [61fbcba]
  - @nl-design-system-community/clippy-a11y-validator@0.2.0

## 1.6.0

### Minor Changes

- 6e78b92: Make the design-system content classes configurable. CKEditor reads them from the `contentClasses` editor config, and Drupal exposes them per text format, where a class can be changed or cleared.

### Patch Changes

- 8a9b19f: Restore opening the validations drawer by clicking a gutter indicator in the CKEditor plugin. The gutter now accepts a standalone `identifier` property, so hosts without a `<clippy-context>` provider can scope its drawer events to the right editor.

## 1.5.0

### Minor Changes

- e0d51ea: Expose the content classes as a package entry point: `@nl-design-system-community/editor/content-classes`.

### Patch Changes

- 47f4dc2: Fix: preserve the `start` and `type` attributes on ordered lists.

  Extending a Tiptap node with `addAttributes()` replaces the node's own attributes instead of merging with
  them. Because the `dir`/`lang` overrides did not spread `this.parent?.()`, `<ol start="5">` and `<ol type="a">`
  silently lost those attributes, resetting list numbering when existing content was loaded and saved again.

## 1.4.3

### Patch Changes

- Updated dependencies [a98b7da]
  - @nl-design-system-community/clippy-alt-text-wizard@0.2.0

## 1.4.2

### Patch Changes

- cae22af: Fix: prevent editor from rendering server side

## 1.4.1

### Patch Changes

- fd91384: Fixes:
  - slot attribute from "content" to "value"
  - duplicate editor id fix
  - Component hierarchy
  - Update of examples

## 1.4.0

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

## 1.3.1

### Patch Changes

- 9dd7ac4: Add `expertteam-digitale-toegankelijkheid` keyword to npm packages.

## 1.3.0

### Minor Changes

- 40f3ceb: Render slot content in react and editor package

## 1.2.0

### Minor Changes

- 018197f: Heading, list and paragraph validations, severity levels and drawer iteration

## 1.1.0

### Minor Changes

- 19c101e: Editor validation flow, shortcuts dialog, restructure

## 1.0.1

### Patch Changes

- f83fdbd: Internal changes only.

## 1.0.0

### Major Changes

- 8cd7f29: Initial npm release of package
