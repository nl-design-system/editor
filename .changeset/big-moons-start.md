---
"@nl-design-system-community/clippy-a11y-validator": patch
---

Fix false positives in the core validations:

- Empty paragraph and empty table cell no longer flag an image, form control or `role="img"` element without text.
- Paragraph should not be entirely bold no longer counts a paragraph in an `hgroup`, such as a tagline, when it allows the first paragraph of a document to be a bold lead.
