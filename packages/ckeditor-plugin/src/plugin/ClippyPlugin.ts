import {
  type AccessibilityNotifications,
  type CloseValidationsDrawerDetail,
} from '@nl-design-system-community/editor/accessibility-notifications';
import {
  setDarkColorScheme,
  THEME_CLASSES,
  watchHostColorScheme,
} from '@nl-design-system-community/editor/color-scheme';
import { EditorContentWrapper } from '@nl-design-system-community/editor/editor-wrapper';
import { CustomEvents, type Gutter, validationInteractionMode } from '@nl-design-system-community/editor/gutter';
import { ClippyHub } from '@nl-design-system-community/editor/hub';
import {
  coreValidationRules,
  type Validation,
  type ViolationsMap,
} from '@nl-design-system-community/editor/validators';
import {
  Plugin,
  View,
  type Locale,
  type ModelElement,
  type ObservableChangeEvent,
  type ToolbarView,
  type ViewElement,
} from 'ckeditor5';
import { adoptClippyStyles } from '../styles/';
import { findMatchingCorrection, findOccurrenceIndex, runValidations } from '../utils/correction.ts';
import { getAltTextButton } from './altTextButton.ts';
import { ClippyDecorativeImage } from './ClippyDecorativeImage.ts';

export class ClippyPlugin extends Plugin {
  static get pluginName() {
    return 'ClippyPlugin' as const;
  }

  static get requires() {
    return [ClippyDecorativeImage] as const;
  }

  private _editableEl: HTMLElement | null = null;
  private _editorEl: HTMLElement | null = null;
  private _contentWrapperEl: EditorContentWrapper | null = null;
  private _gutterEl: Gutter | null = null;
  private _notificationsView: View | null = null;
  private _hub: ClippyHub | null = null;
  private _violationsMap: ViolationsMap = new Map();
  /** The validations this editor runs. Unset means every core validation. */
  private readonly _validations: readonly Validation[] | undefined;
  private _unwatchColorScheme: (() => void) | null = null;
  private readonly _editorResizeObserver = new ResizeObserver(() => this.editor.ui.update());

  // Scope drawer events to this editor so multiple CKEditors on one page don't open each other's drawer.
  private get _identifier(): string {
    return `clippy-ckeditor-${this.editor.id}`;
  }

  init(): void {
    this._registerNotificationsToolbarItem();
    this._observeSourceEditingMode();
    this.editor.on('ready', () => {
      this._setupUI();
      this._hub?.validate();
      this.editor.model.document.on('change:data', () => this._hub?.scheduleValidation());
    });
  }

  private _setupUI(): void {
    this._editableEl = this.editor.ui.getEditableElement() ?? null;
    this._editorEl = this._editableEl?.closest<HTMLElement>('.ck-editor') ?? null;

    if (!this._editorEl || !this._editableEl?.parentElement) {
      return;
    }

    const editorEl = this._editorEl;
    editorEl.classList.add(...THEME_CLASSES);
    this._unwatchColorScheme = watchHostColorScheme(editorEl, (colorScheme) =>
      setDarkColorScheme(colorScheme === 'dark', editorEl),
    );
    adoptClippyStyles();

    const contentWrapper = document.createElement('clippy-editor-content-wrapper') as EditorContentWrapper;
    this._editableEl.replaceWith(contentWrapper);
    contentWrapper.append(this._editableEl);
    this._contentWrapperEl = contentWrapper;

    const gutter = document.createElement('clippy-validations-gutter') as Gutter;
    gutter.mode = validationInteractionMode.DRAWER;
    contentWrapper.append(gutter);
    this._gutterEl = gutter;

    this._editorResizeObserver.observe(editorEl);

    this._addNotificationsToolbarItem();

    this._hub = new ClippyHub({
      adaptViolations: (violationsMap) => {
        this._violationsMap = violationsMap;
        return this._patchCorrectionsForCKEditor(violationsMap);
      },
      colorSchemeElement: editorEl,
      focusContent: this._focusContent,
      identifier: this._identifier,
      target: this._editableEl,
      validations: this._validations,
    });
    this._hub.connect({
      gutter,
      trigger: this._notificationsView?.element as AccessibilityNotifications | null,
    });
  }

  private _registerNotificationsToolbarItem(): void {
    this.editor.ui.componentFactory.add('clippyAccessibilityNotifications', (locale: Locale) => {
      const view = new View(locale);
      view.setTemplate({
        tag: 'clippy-accessibility-notifications',
      });
      this._notificationsView = view;
      return view;
    });
  }

  private _addNotificationsToolbarItem(): void {
    const toolbar = (this.editor.ui.view as Partial<{ toolbar: ToolbarView }>).toolbar;
    if (!toolbar) {
      return;
    }

    toolbar.items.add(this.editor.ui.componentFactory.create('clippyAccessibilityNotifications'));
  }

  // SourceEditing plugin freezes the raw HTML view when entered. Disable clippy while it's active.
  private _observeSourceEditingMode(): void {
    if (!this.editor.plugins.has('SourceEditing')) {
      return;
    }

    const sourceEditing = this.editor.plugins.get('SourceEditing') as Plugin & { isSourceEditingMode: boolean };
    sourceEditing.on<ObservableChangeEvent<boolean>>(
      'change:isSourceEditingMode',
      (_evt, _name, isSourceEditingMode) => {
        this._setNotificationsDisabled(isSourceEditingMode);
        this._closeValidationsDrawer();
      },
    );
  }

  private _setNotificationsDisabled(disabled: boolean): void {
    const button = this._notificationsView?.element as AccessibilityNotifications | null;
    if (button) {
      button.disabled = disabled;
    }
  }

  private _closeValidationsDrawer(): void {
    globalThis.dispatchEvent(
      new CustomEvent<CloseValidationsDrawerDetail>(CustomEvents.CLOSE_VALIDATIONS_DRAWER, {
        detail: { identifier: this._identifier },
      }),
    );
  }

  private _patchCorrectionsForCKEditor(violationsMap: ViolationsMap): ViolationsMap {
    for (const [range, violation] of violationsMap) {
      const { corrections, element, rule } = violation;
      if (!corrections?.length || !rule) {
        continue;
      }

      if (rule === coreValidationRules.IMAGE_MUST_HAVE_ALT_TEXT) {
        // CKEditor does not have the image dialog of Clippy, so a correction without an edit opens the alt text form
        const openAltTextForm = () => this._openAltTextForm(element);
        violation.corrections = corrections.map((correction, correctionIndex) => ({
          ...correction,
          execute: this._modelCorrectionFactory(openAltTextForm, rule, range, correctionIndex),
        }));
        continue;
      }

      // Only the fix goes through the model pipeline. Spreading first keeps the already resolved
      // label — replacing the whole correction would silently reset the button to "Correct".
      violation.corrections = corrections.map((correction, correctionIndex) => ({
        ...correction,
        execute: this._modelCorrectionFactory(correction.execute, rule, range, correctionIndex),
      }));
    }
    return violationsMap;
  }

  private _modelCorrectionFactory(
    originalExecute: () => void,
    rule: string,
    range: Range,
    correctionIndex: number,
  ): () => void {
    return () => {
      // create a clean HTML copy via this.editor.getData()
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = this.editor.getData();
      const modelDataViolationsMap = runValidations(tempDiv, this._validations);

      // A validator can flag multiple spots, get the range's position among correctable violations sharing its rule
      const occurrenceIndex = findOccurrenceIndex(this._violationsMap, range, rule);

      // locate the matching correction in the clean HTML copy
      const target = findMatchingCorrection(modelDataViolationsMap, rule, occurrenceIndex);
      // Bound to a local: TS cannot keep the narrowing across the statements below.
      const targetExecute = target?.corrections?.[correctionIndex]?.execute;

      if (targetExecute) {
        // apply it and check whether it actually changed the DOM
        const before = tempDiv.innerHTML;
        targetExecute();
        if (tempDiv.innerHTML !== before) {
          // A plain setData is not undoable and clears the undo stack, so mark the batch undoable.
          this.editor.data.set(tempDiv.innerHTML, { batchType: { isUndoable: true } });
          return;
        }
      }

      // No matching correction, or it didn't modify the DOM (e.g. open dialog, select range), call original directly.
      originalExecute();
    };
  }

  private _openAltTextForm(element: HTMLElement): void {
    const { componentFactory } = this.editor.ui;
    const buttonName = getAltTextButton();
    const image = this._imageFor(element);
    if (!componentFactory.has(buttonName) || !image) {
      return;
    }

    this.editor.model.change((writer) => writer.setSelection(image, 'on'));
    this.editor.editing.view.focus();
    const button = componentFactory.create(buttonName);
    button.fire('execute');
    button.destroy();
  }

  private _imageFor(element: HTMLElement): ModelElement | null {
    if (!this.editor.plugins.has('ImageUtils')) {
      return null;
    }
    const imageUtils = this.editor.plugins.get('ImageUtils');
    const { domConverter } = this.editor.editing.view;
    const { mapper } = this.editor.editing;
    let viewElement = domConverter.mapDomToView(element) as ViewElement | null | undefined;
    while (viewElement) {
      const modelElement = mapper.toModelElement(viewElement);
      if (modelElement && imageUtils.isImage(modelElement)) {
        return modelElement;
      }
      viewElement = viewElement.parent as ViewElement | null;
    }
    return null;
  }

  private readonly _focusContent = (element: HTMLElement) => {
    const { editing, model } = this.editor;
    const viewElement = editing.view.domConverter.mapDomToView(element);
    if (!viewElement?.is('element')) {
      return;
    }
    model.change((writer) => writer.setSelection(editing.mapper.toModelRange(editing.view.createRangeOn(viewElement))));
    this.editor.focus();
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  override destroy(): void {
    this._hub?.destroy();
    this._editorResizeObserver.disconnect();
    this._unwatchColorScheme?.();
    this._gutterEl?.remove();
    if (this._contentWrapperEl && this._editableEl) {
      this._contentWrapperEl.replaceWith(this._editableEl);
    }
    super.destroy();
  }
}
