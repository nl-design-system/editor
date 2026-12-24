---
"@nl-design-system-community/clippy-a11y-validator": minor
---

Elements with `data-clippy-ignore="true"`, and everything inside them, are left out of the validation, e.g. example markup that is wrong on purpose. List rule names in the attribute instead, such as `data-clippy-ignore="HEADING_LEVEL_MUST_NOT_SKIP"`, to switch off only those rules. The `ignores` setting adds a selector of your own.
