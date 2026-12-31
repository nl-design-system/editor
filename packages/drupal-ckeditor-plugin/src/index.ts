import type { SwitchButtonView, View } from 'ckeditor5';
import { setAltTextButton, setColorSchemeHost, setDecorativeToggle } from '@nl-design-system-community/ckeditor-plugin';
import { drupalColorSchemeHost } from './colorSchemeHost.ts';

setColorSchemeHost(drupalColorSchemeHost);
// Drupal swaps CKEditor's alt text button for its own, which adds the decorative image toggle.
setAltTextButton('drupalImageAlternativeText');
setDecorativeToggle((form: View & { decorativeToggle?: SwitchButtonView }) => form.decorativeToggle);

export { ClippyAltTextWizard, ClippyDecorativeImage, ClippyPlugin } from '@nl-design-system-community/ckeditor-plugin';
