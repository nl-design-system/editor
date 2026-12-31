export { ClippyPlugin } from './plugin/ClippyPlugin.ts';
export { ClippyAltTextWizard } from './plugin/ClippyAltTextWizard.ts';
export { ClippyDecorativeImage } from './plugin/ClippyDecorativeImage.ts';
export { setAltTextButton } from './plugin/altTextButton.ts';
export { setDecorativeToggle } from './plugin/decorativeToggle.ts';
export type { Violation, ValidationSeverity } from '@nl-design-system-community/editor/validators';
// Re-exported so integration packages register into the same module instance this bundle inlines.
export {
  DARK_COLOR_SCHEME_CLASS,
  THEME_CLASS,
  matchDarkColorScheme,
  observeAttributes,
  prefersDarkColorScheme,
  resolveDeclaredColorScheme,
  setColorSchemeHost,
  themeScopeHost,
  watchHostColorScheme,
} from '@nl-design-system-community/editor/color-scheme';
export type { ColorScheme, ColorSchemeHost } from '@nl-design-system-community/editor/color-scheme';
