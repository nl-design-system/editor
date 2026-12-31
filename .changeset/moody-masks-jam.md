---
"@nl-design-system-community/clippy-a11y-validator": minor
"@nl-design-system-community/ckeditor-plugin": minor
"@nl-design-system-community/drupal-ckeditor-plugin": minor
"@nl-design-system-community/editor": minor
---

Images can be marked as decorative. The image dialog of the editor and the alt-text balloon of CKEditor have a "Decorative image" switch, and in Drupal the existing switch is used for images added with the image button. A decorative image is saved with `role="none"` and an empty alt text. Image must have alt text no longer flags an image with `role="none"` or `aria-hidden="true"`, and offers a correction that marks the image as decorative.
