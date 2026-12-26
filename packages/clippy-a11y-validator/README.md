# `clippy-a11y-validator`: Accessibility validator for HTML for (headless) browsers

Checks HTML content against the content guidelines of NL Design System: headings, paragraphs, lists, links, images,
tables and description lists. Each issue comes with a message in Dutch, a link to the guideline and, where
the fix is unambiguous, a correction the validator can apply itself.

`clippy-a11y-validator` is the core validator of the Clippy editor, checking content while an author writes, and runs
from the command line against published HTML.

- Check out _demo_ and documentation on [editor.nl-design-system-community.nl](https://editor.nl-design-system-community.nl)
- Learn more about NL Design System at [nldesignsystem.nl](https://nldesignsystem.nl/).

## Installation

```sh
npm install @nl-design-system-community/clippy-a11y-validator
```

The command line tool parses each document with [happy-dom](https://github.com/capricorn86/happy-dom), so it needs no
browser. Scripts in a document don't run: it validates the HTML as written.

## Command line

```sh
npx clippy-validate-html <path...> [options]
```

Each path is an `.html` or `.htm` file, or a directory to search for them.

| Option                | Description                                                                                                                                                                                                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--allow-warnings`    | Exit with `0` when no issues of `error` severity are found.                                                                                                                                                                                                                                                    |
| `--diff`              | Apply the correction of each issue and show how each document changes. When an issue offers several, ask which one to apply; without an answer on stdin, the issue is left as it is. Nothing is written to disk.                                                                                               |
| `--config <path>`     | Tune the rules with the [settings](#validating-content) this TypeScript or JavaScript module exports by default. Without it, `clippy-a11y-validator.config.ts` in the working directory is used when it exists. Unlike the library, the command line defaults to `topHeadingLevel` `1`: a standalone document. |
| `--ignore <selector>` | Leave everything matching this CSS selector out of the validation, like the `ignores` setting, e.g. demo markup that is wrong on purpose. Repeat the option for more selectors.                                                                                                                                |
| `--help`, `-h`        | Show the usage.                                                                                                                                                                                                                                                                                                |

For content below a page's own `<h1>`, with longer headings:

```ts
// clippy-a11y-validator.config.ts
import type { ValidatorConfig } from '@nl-design-system-community/clippy-a11y-validator';

export default {
  maxHeadingLength: 90,
  topHeadingLevel: 2,
} satisfies ValidatorConfig;
```

The configuration is a module the command line imports, so it runs as code: only use one you trust. Node.js strips
the types of a `.ts` file, so use only TypeScript syntax that can be erased, such as types and `satisfies`, not `enum`.

Every issue is printed with its severity, rule, title and the offending markup:

```text
dist/index.html
warning: PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD — Hele alinea is dikgedrukt
  <p><b>De aanvraag duurt vijf werkdagen.</b></p>

1 issue(s) found in 1 document(s).
```

### Exit codes

| Code | Meaning                                                                                            |
| ---- | -------------------------------------------------------------------------------------------------- |
| `0`  | No issues found, or only issues of `info` severity.                                                |
| `1`  | At least one issue of `error` severity found, or of `warning` severity without `--allow-warnings`. |
| `2`  | The arguments are unusable: a missing path, a file that is not HTML, an invalid selector.          |

Issues of `info` severity are printed but never fail the run, so the tool can guard a build in CI without blocking on
suggestions. Add `--allow-warnings` to fail only on errors.

## Library

### Validating content

```ts
import { coreValidations, Validator } from '@nl-design-system-community/clippy-a11y-validator';

const validator = new Validator({ validations: Object.values(coreValidations) });

const violations = validator.validate([document.querySelector('main')!]);

for (const { element, messages, rule, severity } of violations) {
  console.log(severity, rule, messages.title, element);
}
```

`validate()` takes the parts of the page to check: elements or document fragments. They are checked in place, not
copied, so every violation points at the live element.

Add `data-clippy-ignore="true"` to an element to leave it and everything inside it out of the validation, e.g. example
markup that is wrong on purpose:

```html
<div data-clippy-ignore="true">
  <h1>Example page</h1>
</div>
```

To switch off only some rules, list them instead, separated by spaces. The other rules still check the element and
everything inside it:

```html
<section data-clippy-ignore="HEADING_LEVEL_MUST_NOT_SKIP PARAGRAPH_SHOULD_NOT_BE_EMPTY">…</section>
```

Unlike `true`, listing a rule only hides that rule's violations inside the element: the element still counts for the
rules about the whole document. A `data-clippy-ignore` without a value has no effect.

Pass `severities` to run only some of the validations:

```ts
validator.validate([content], { severities: ['error', 'warning'] });
```

Pass `config` to tune the rules to your content:

```ts
const validator = new Validator({
  config: { maxHeadingLength: 90 },
  validations: Object.values(coreValidations),
});
```

| Setting            | Description                                                                                                                                                                  |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ignores`          | A CSS selector for elements left out of the validation, on top of the elements marked with `data-clippy-ignore="true"`.                                                      |
| `maxHeadingLength` | Headings with more characters are reported by `HEADING_SHOULD_NOT_BE_TOO_LONG`. Defaults to 60.                                                                              |
| `topHeadingLevel`  | The level the outline starts at, `1` to `6`: `2` (the default) for content below the page's own `<h1>`, `1` for a standalone document, which must then start with an `<h1>`. |

### Violations

Each violation has:

| Property      | Description                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| `rule`        | The rule that was violated, e.g. `HEADING_MUST_NOT_BE_EMPTY`.                                                       |
| `severity`    | `error`, `warning` or `info`.                                                                                       |
| `element`     | The element that violates the rule.                                                                                 |
| `messages`    | `title` (plain text), `explanation` (HTML), `solutions` (a list of HTML) and `href`, a link to the guideline.       |
| `corrections` | Present when the validator can fix the issue, primary first: call `corrections[0].execute()` to change the element. |
| `focus`       | Present when the validation defines one; call it to move focus to the offending markup.                             |
| `scope`       | `element` when the element has issues in itself, `document` when the issue lies in its relation to the document.    |

`explanation` and each of `solutions` are HTML. Placeholders filled with the author's own content are escaped, but render them
as HTML only in a context where that is safe.

### Locales

The core validations have messages in Dutch (`nl`, the default) only. A validation can add English (`en`) messages;
a message that is missing in `locale` falls back to `fallbackLocale`, which defaults to `nl`.

### Writing your own validation

```ts
import { defineValidation, validationSeverity } from '@nl-design-system-community/clippy-a11y-validator';

const abbreviationMustHaveTitle = defineValidation({
  condition: (abbr) => abbr.title.trim() !== '',
  messages: {
    en: { title: 'Abbreviation has no expansion' },
    nl: { title: 'Afkorting heeft geen uitleg' },
  },
  rule: 'ABBREVIATION_MUST_HAVE_TITLE',
  scope: 'element',
  selector: 'abbr',
  severity: validationSeverity.WARNING,
});

const unregister = validator.register(abbreviationMustHaveTitle);
```

`condition` returns `true` when the element is fine. It also receives a context with the `config`; for a `document`
scoped validation, the context can also look at the elements before and after it. Add `corrections` for the fixes the
validator can apply, primary first, and `payload` to fill placeholders such as `{text}` in the messages. A correction
always receives the context, so a fix can depend on the document even when the issue lies in the element itself.

`corrections` can also be a function of the element and the context, for fixes whose number or wording depends on the
document, such as one correction per heading level the element can move to.

## Rules

Each rule lives in its own folder under [`src/components`](src/components), grouped by element, e.g.
[`src/components/heading/must-not-be-empty`](src/components/heading/must-not-be-empty). `coreValidationRules` exports
the rule names, and `coreValidations` the validations themselves.
