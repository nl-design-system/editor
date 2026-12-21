import { ResizableNodeView } from '@tiptap/core';
import Image from '@tiptap/extension-image';

const toPixels = (size: unknown) => (size ? `${size}px` : '');

export const ResizableImage = Image.extend({
  addNodeView() {
    const createNodeView = this.parent?.();
    if (!createNodeView) return null;

    return (props) => {
      const nodeView = createNodeView(props);
      if (!(nodeView instanceof ResizableNodeView)) return nodeView;

      // Tiptap only applies width and height on first render: https://github.com/ueberdosis/tiptap/issues/8529
      const update = nodeView.update.bind(nodeView);
      nodeView.update = (node, decorations, innerDecorations) => {
        const { height, width } = nodeView.node.attrs;
        const updated = update(node, decorations, innerDecorations);
        // Unrelated updates must not reset the size while a handle is being dragged.
        if (updated && (node.attrs['width'] !== width || node.attrs['height'] !== height)) {
          nodeView.element.style.width = toPixels(node.attrs['width']);
          nodeView.element.style.height = toPixels(node.attrs['height']);
        }
        return updated;
      };

      return nodeView;
    };
  },
});
