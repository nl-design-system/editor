import type { ViewMutationRecord } from '@tiptap/pm/view';
import { isDecorative } from '@nl-design-system-community/clippy-a11y-validator';
import { ResizableNodeView } from '@tiptap/core';
import Image from '@tiptap/extension-image';

const toPixels = (size: unknown) => (size ? `${size}px` : '');

export const imageAlignments = ['start', 'center', 'end', 'float-start', 'float-end'] as const;

export type ImageAlignment = (typeof imageAlignments)[number];

const isImageAlignment = (value: unknown): value is ImageAlignment => imageAlignments.includes(value as ImageAlignment);

const alignmentStyles: Record<ImageAlignment, string | null> = {
  center: 'display: block; margin-inline: auto;',
  end: 'display: block; margin-inline-start: auto;',
  'float-end':
    'float: right; margin-left: var(--basis-space-inline-lg, 1em); margin-bottom: var(--basis-space-block-md, 0.5em);',
  'float-start':
    'float: left; margin-right: var(--basis-space-inline-lg, 1em); margin-bottom: var(--basis-space-block-md, 0.5em);',
  start: null,
};

const parseAlignment = ({ style }: HTMLElement): ImageAlignment | null => {
  if (style.float === 'left') return 'float-start';
  if (style.float === 'right') return 'float-end';
  if (style.marginInlineStart !== 'auto') return null;
  return style.marginInlineEnd === 'auto' ? 'center' : 'end';
};

export const ResizableImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      alignment: {
        default: null,
        parseHTML: parseAlignment,
        renderHTML: ({ alignment }) => {
          const style = isImageAlignment(alignment) ? alignmentStyles[alignment] : null;
          return style ? { style } : {};
        },
      },
      decorative: {
        default: false,
        parseHTML: (image) => isDecorative(image as HTMLImageElement),
        renderHTML: ({ decorative }) => (decorative ? { role: 'none' } : {}),
      },
    };
  },

  addNodeView() {
    const createNodeView = this.parent?.();
    if (!createNodeView) return null;

    return (props) => {
      const nodeView = createNodeView(props);
      if (!(nodeView instanceof ResizableNodeView)) return nodeView;

      const setAlignment = (alignment: unknown) => {
        if (isImageAlignment(alignment)) nodeView.dom.dataset['alignment'] = alignment;
        else delete nodeView.dom.dataset['alignment'];
      };
      setAlignment(props.node.attrs['alignment']);

      // Tiptap only applies width and height on first render: https://github.com/ueberdosis/tiptap/issues/8529
      const update = nodeView.update.bind(nodeView);
      nodeView.update = (node, decorations, innerDecorations) => {
        const { alignment, height, width } = nodeView.node.attrs;
        const updated = update(node, decorations, innerDecorations);
        if (updated && node.attrs['alignment'] !== alignment) setAlignment(node.attrs['alignment']);
        // Unrelated updates must not reset the size while a handle is being dragged.
        // A new alignment rewrites the style attribute of the image, so the size is set again.
        if (
          updated &&
          (node.attrs['width'] !== width || node.attrs['height'] !== height || node.attrs['alignment'] !== alignment)
        ) {
          nodeView.element.style.width = toPixels(node.attrs['width']);
          nodeView.element.style.height = toPixels(node.attrs['height']);
        }
        return updated;
      };

      // ProseMirror does not read DOM changes inside a node view, so the correction that marks the image as decorative is stored here.
      const storeDecorative = () => {
        const position = props.getPos();
        if (
          position === undefined ||
          nodeView.node.attrs['decorative'] ||
          !isDecorative(nodeView.element as HTMLImageElement)
        )
          return;
        const { state, view } = props.editor;
        view.dispatch(state.tr.setNodeAttribute(position, 'alt', '').setNodeAttribute(position, 'decorative', true));
      };

      return Object.assign(nodeView, {
        ignoreMutation: ({ target, type }: ViewMutationRecord) => {
          if (type === 'attributes' && target === nodeView.element) queueMicrotask(storeDecorative);
          return type !== 'selection';
        },
      });
    };
  },
});
