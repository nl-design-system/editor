# Clippy Editor for Drupal

Clippy Editor gives content editors accessibility feedback based on NL Design System guidelines, both while writing in CKEditor 5 and on the rendered pages of the site.

## Installing

Download `clippy-drupal-<version>.tgz` from [Clippy Editor for Drupal Releases](https://github.com/nl-design-system/editor/releases?q=clippy-drupal).

Unpack it into a new `clippy/` module folder inside `web/modules/custom/`, and enable it:

```sh
mkdir web/modules/custom/clippy
tar -xzf clippy-drupal-<version>.tgz --strip-components=1 -C web/modules/custom/clippy
drush pm:enable clippy
```

The Extend page and `drush pm:list` show the installed version.

A text format that limits the allowed HTML tags also has to allow `<img role="none">`; otherwise Drupal removes the role from the rendered page. The module adds it to every format with the image button when you install it. If the site keeps its configuration in code, export it afterwards.

## CKEditor plugins

Three CKEditor 5 plugins are registered:

| Plugin id                 | Configurable | Purpose                                                                                                                       |
| ------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `clippy_validation`       | no           | Accessibility feedback in the editor.                                                                                         |
| `clippy_alt_text_wizard`  | no           | An Alt-text wizard button in the image alt-text balloon. Only in formats with the image plugin.                               |
| `clippy_decorative_image` | no           | Saves an image as `role="none"` when _Decorative image_ is on in the alt-text balloon. Only in formats with the image plugin. |

Images from the Media Library have their own alt-text balloon, which does not save the role.

## Page review

Page review shows the accessibility issues of a rendered page on that page. It lists the issues and the Content views (heading structure, link list and language changes) in a Drawer docked beside the page.

### Who sees it

Only users with the **Use Page review** permission, and only on pages rendered in the site's front-end theme that has been set under _Appearance_. On install, the permission is granted to the `content_editor` role if it exists.

### Where the button goes

The button goes in the admin bar the site already uses:

1. the classic **Toolbar**, as a tab, if the Toolbar module renders on the page;
2. otherwise the **Navigation** module's top bar, before the page actions;
3. otherwise it floats in the bottom corner of the page.

Navigation does not render its top bar on every page. It shows on node and user pages, but not on Views listings such as the front page, so the button floats there.

## Settings

Go to _Configuration → Content authoring → Clippy Editor_ (`/admin/config/content/clippy`). It needs the _Administer site configuration_ permission.

| Setting                                 | Default             | Effect                                                                                                                                                                     |
| --------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Show accessibility feedback in CKEditor | on                  | Turns Clippy Editor in CKEditor on or off.                                                                                                                                 |
| Show Page review on frontend pages      | on                  | Turns Page review on or off for everyone, whatever their permissions.                                                                                                      |
| Review root selector                    | `main, [role=main]` | The CSS selector of the element Page review validates. When nothing matches, Page review falls back to `main, [role=main]` and then to `body`, so it never fails silently. |
| Always show gutter markers              | on                  | Shows the gutter markers next to the offending elements as soon as the page loads. When off, they only show while the Page review Drawer is open.                          |
| Floating button position                | bottom right        | The corner of the Page review button on pages without an admin toolbar: top right or bottom right.                                                                         |

## Color scheme

The editor follows the admin theme, not the browser: a light backend keeps a light editor even for an editor whose OS is set to dark.

It reads the CSS `color-scheme` the active theme declares on `<html>`, so it works without knowing which theme is installed:

| Admin theme                          | Declares                                       | Editor |
| ------------------------------------ | ---------------------------------------------- | ------ |
| Gin, dark mode                       | `color-scheme: dark` on `.gin--dark-mode`      | dark   |
| Gin, light mode                      | nothing                                        | light  |
| `default_admin` (core, experimental) | `light` on `html`, `dark` on `.gin--dark-mode` | either |
| Claro                                | nothing                                        | light  |
| A theme declaring `light dark`       | both                                           | the OS |

Any other admin theme with a dark mode is covered as long as it declares its scheme, which it has to do anyway for native form controls and scrollbars to render correctly.

### Overriding it

A theme that declares no scheme, or the wrong one, can be corrected without patching the module. Set `drupalSettings.clippy.colorScheme` to `dark`, `light` or `auto` (follow the OS) from a module or theme:

```php
function MYTHEME_page_attachments_alter(array &$attachments): void {
  $attachments['#attached']['drupalSettings']['clippy']['colorScheme'] = 'dark';
}
```

## Source and issues

Clippy Editor is developed in [nl-design-system/editor](https://github.com/nl-design-system/editor) on GitHub, where you can also report issues.
