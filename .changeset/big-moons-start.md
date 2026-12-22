---
"@nl-design-system-community/clippy-a11y-validator": patch
---

Fix false positives in the core validations:

- Empty paragraph and empty table cell no longer flag an image, form control or `role="img"` element without text.
