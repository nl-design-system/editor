# @nl-design-system-community/clippy-a11y-validator

## 1.3.3

### Patch Changes

- 0ed7aaf: Paragraph should not resemble heading and Paragraph should not be entirely bold now accept a bold paragraph with the class `nl-paragraph--lead`, whatever its length or position. The new `leadParagraphSelector` setting takes a CSS selector for the paragraphs that are a lead.

## 1.3.2

### Patch Changes

- 1c853e5: Paragraph should not be entirely bold now allows a bold lead as the first paragraph after every heading, not only at the start of the document.

## 1.3.1

### Patch Changes

- 9bf4202: Link should not be empty no longer flags a link named by `aria-label` or `aria-labelledby`, such as an icon link.

## 1.3.0

### Minor Changes

- fb93f21: Add validator settings to tune the rules to your content, e.g. `new Validator({ config: { maxHeadingLength: 90 } })`:
  
  - `maxHeadingLength` sets the maximum length for `HEADING_SHOULD_NOT_BE_TOO_LONG`, 60 by default.
  - `topHeadingLevel` is the level the outline starts at, `1` to `6`, `2` by default for content below the page's own
    `<h1>`. Set it to `1` for a standalone document: `HEADING_MUST_START_AT_LEVEL_ONE` is enabled again and reports a
    document that does not start with an `<h1>`.
  
  `clippy-validate-html` reads the same settings from `clippy-a11y-validator.config.ts` in the working directory, or
  from the module `--config <path>` points to. There, `topHeadingLevel` defaults to `1`, for a standalone document.

### Patch Changes

- af077ea: Fix false positives in the core validations:
  
  - Empty paragraph and empty table cell no longer flag an image, form control or `role="img"` element without text.
  - Paragraph should not be entirely bold no longer counts a paragraph in an `hgroup`, such as a tagline, when it allows the first paragraph of a document to be a bold lead.

## 1.2.0

### Minor Changes

- 348b6f8: Correcties voor het kopniveau bieden nu elk passend niveau aan: één niveau dieper dan de kop ervoor, hetzelfde niveau, of een hoger niveau tot en met kopniveau 2.

### Patch Changes

- 820d082: Een alinea die op een lijst lijkt is nu een fout in plaats van een tip.
- 8044217: De correctie "Omzetten naar kop" verwijdert nu alleen de vetgedrukte opmaak die de hele alinea vet maakt. Cursief, geneste vetgedrukte tekst en andere inline opmaak blijven behouden.
- 4d35cd0: Sta toe dat de eerste alinea helemaal dikgedrukt is, als intro (lead)

## 1.1.0

### Minor Changes

- 63ef622: Add command line options `--root <selector>` and `--verbose`.

## 1.0.0

### Major Changes

- fd06803: `messages.solution` is vervangen door `messages.solutions`, een lijst met HTML per oplossing, zoals `@nl-design-system-unstable/documentation` 2.2.0 die levert. Definitielijsten, opsommingen, tabellen, lege opmaak en alinea's die op een kop of lijst lijken gebruiken nu de teksten uit de documentatie.

### Minor Changes

- 17168df: Elke correctie heeft nu een label dat zegt wat de correctie doet, zoals "Lege kop verwijderen" of "Omzetten naar kopniveau 3", in plaats van het algemene "Corrigeren". Een label kan waarden uit de payload gebruiken met `{key}`, net als de meldingen.

## 0.5.0

### Minor Changes

- 786ba80: Flag headings longer than 60 characters with HEADING_SHOULD_NOT_BE_TOO_LONG, for instance after converting a long bold paragraph to a heading.
- 4c23707: Export `resolveMessages` and `getDocumentationComponentRuleById`, so a page can show the title and explanation of a rule without a violation.

### Patch Changes

- 76acf2b: Export `package.json`, so tools can read the package metadata by package name.
- f02b500: Temporarily disable `HEADING_MUST_START_AT_LEVEL_ONE`: content in a CMS editor is part of a page that provides its own `h1`. Heading levels after the first heading are still validated.

## 0.4.0

### Minor Changes

- 8aff09a: `clippy-validate-html` replaces `--fix` with `--diff`, which applies the corrections and shows how each document changes, without writing anything to disk. When an issue offers more than one correction, it asks which one to apply. `--diff` no longer forces exit code 0.
- 8b7248e: Export `getPrimaryCorrection` and `getAlternativeCorrections`, which split a violation's corrections into the one a host offers first and any number of alternatives.
- 8b7248e: A validation now offers a list of `corrections`, primary first, instead of a single `correction`. **Breaking:** read `violation.corrections?.[0]` where you read `violation.correction`.
- 1139765: Entirely bold paragraphs can also be converted to a heading, and entirely italic paragraphs to a blockquote.

## 0.3.0

### Minor Changes

- 4125932: `clippy-validate-html` still reports issues of info severity, but no longer exits with 1 when those are the only ones found. Add `--allow-warnings` to also exit with 0 on warnings, failing only on errors.
- 087c648: Add the `PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC` and `PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS` validations, which report a paragraph that is entirely italic and text blocks in one paragraph that are separated only by blank lines.

## 0.2.1

### Patch Changes

- 17fd337: Validate documents whose Content Security Policy would otherwise block the injected validator script.

## 0.2.0

### Minor Changes

- 61fbcba: Shape a violation's messages like a rule in `@nl-design-system-unstable/documentation`, and fill
  them from one when the validation names a `documentationId`.
  
  `messages.error` is now `messages.title`, and `ResolvedMessages` gains an `explanation`. The title
  names the rule rather than this violation, so a named rule's title always wins; `explanation` and
  `solution` are the other way round, with the validation's own words over the documentation's. Eight
  core validations name a rule — every heading, link and paragraph rule the documentation describes —
  and write only what the documentation cannot: the heading level they found, the link text they read.
  
  `explanation` and `solution` are HTML, written as the documentation writes it, and a validation now
  writes its own markup rather than plain text. `title` stays plain text. Every field is optional, so
  between a validation's own copy and the rule it names something has to name the issue; nothing in
  the type system can say that, so a test holds every core validation to it.
  
  A placeholder is the exception: `{text}` and `{prefix}` carry an author's own content, so values are
  escaped as they land in the HTML fields while the copy around them is passed through untouched.
  
  The CLI prints the title and the offending markup; `explanation` and `solution` are HTML for a host to render, so it leaves them out.
  
  `ValidationDocumentation` is gone, along with the nested `messages.documentation` it typed.
