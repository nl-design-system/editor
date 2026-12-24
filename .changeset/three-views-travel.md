---
"@nl-design-system-community/clippy-a11y-validator": major
"@nl-design-system-community/editor": major
"@nl-design-system-community/drupal-ckeditor-plugin": patch
"@nl-design-system-community/typo3-ckeditor-plugin": patch

---

Elements with `data-clippy-ignore="true"`, and everything inside them, are left out of the validation, Page review and the Content views, e.g. example markup that is wrong on purpose. List rule names instead, such as `data-clippy-ignore="HEADING_LEVEL_MUST_NOT_SKIP"`, to switch off only those rules. A `data-clippy-ignore` without a value no longer has any effect: add the value `true` to keep leaving those elements out. The validator's new `ignores` setting adds a CSS selector of your own, and Page review passes its ignore selector to it, so ignored elements no longer count for rules about the whole document either. The CLI's `--skip` option is now `--ignore`: replace it in your scripts.
