---
"@nl-design-system-community/clippy-a11y-validator": minor
---

Add validator settings to tune the rules to your content, e.g. `new Validator({ settings: { maxHeadingLength: 90 } })`:

- `maxHeadingLength` sets the maximum length for `HEADING_SHOULD_NOT_BE_TOO_LONG`, 60 by default.
- `topHeadingLevel` is the level the outline starts at, `1` to `6`, `2` by default for content below the page's own
  `<h1>`. Set it to `1` for a standalone document: `HEADING_MUST_START_AT_LEVEL_ONE` is enabled again and reports a
  document that does not start with an `<h1>`.

`clippy-validate-html` reads the same settings from `clippy-a11y-validator.config.ts` in the working directory, or
from the module `--config <path>` points to. There, `topHeadingLevel` defaults to `1`, for a standalone document.
