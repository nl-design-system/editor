---
"@nl-design-system-community/clippy-a11y-validator": patch
---

Fix false positives in the core validations:

- Empty paragraph and empty table cell no longer flag an image, form control or `role="img"` element without text.
- Heading level must not skip compares a heading inside an `article`, `aside`, `nav` or `section` only with the headings before it in that section.
