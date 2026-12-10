import { setAltTextButton, setColorSchemeHost } from '@nl-design-system-community/ckeditor-plugin';
import { drupalColorSchemeHost } from './colorSchemeHost.ts';

setColorSchemeHost(drupalColorSchemeHost);
// Drupal swaps CKEditor's alt text button for its own, which adds the decorative image toggle.
setAltTextButton('drupalImageAlternativeText');

export { ClippyAltTextWizard, ClippyPlugin } from '@nl-design-system-community/ckeditor-plugin';
