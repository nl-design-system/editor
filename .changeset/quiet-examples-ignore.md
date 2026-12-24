---
"@nl-design-system-community/clippy-a11y-validator": minor
---

Elements with a `data-clippy-ignore` attribute, and everything inside them, are left out of the validation, e.g. example markup that is wrong on purpose. The `ignores` setting adds a selector of your own, and the CLI's `--skip` now leaves elements out the same way instead of removing them.
