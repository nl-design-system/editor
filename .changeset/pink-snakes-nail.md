---
"@nl-design-system-community/editor": major

---

Page review and the Content views now leave out only elements with data-clippy-ignore="true". A data-clippy-ignore without a value no longer has any effect: add the value true to keep leaving those elements out. List rule names instead, such as data-clippy-ignore="HEADING_LEVEL_MUST_NOT_SKIP", to switch off only those rules.
