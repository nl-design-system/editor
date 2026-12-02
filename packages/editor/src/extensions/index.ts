import { msg } from '@lit/localize';
import { Mark, mergeAttributes } from '@tiptap/core';
import Blockquote from '@tiptap/extension-blockquote';
import Bold from '@tiptap/extension-bold';
import BubbleMenu from '@tiptap/extension-bubble-menu';
import Code from '@tiptap/extension-code';
import CodeBlock from '@tiptap/extension-code-block';
import Document from '@tiptap/extension-document';
import HardBreak from '@tiptap/extension-hard-break';
import Heading from '@tiptap/extension-heading';
import Highlight from '@tiptap/extension-highlight';
import HorizontalRule from '@tiptap/extension-horizontal-rule';
import Image from '@tiptap/extension-image';
import Italic from '@tiptap/extension-italic';
import Link from '@tiptap/extension-link';
import { BulletList, ListItem, OrderedList } from '@tiptap/extension-list';
import Paragraph from '@tiptap/extension-paragraph';
import Strike from '@tiptap/extension-strike';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import { TableKit } from '@tiptap/extension-table';
import Text from '@tiptap/extension-text';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import { Dropcursor, UndoRedo, Placeholder } from '@tiptap/extensions';
import { HEADING_LEVELS, contentClasses, headingClasses } from '@/constants';
import { CustomFileHandler } from '@/extensions/CustomFileHandler';
import { DefinitionList } from '@/extensions/DefinitionList';
import KeyboardShortcuts from '@/extensions/KeyboardShortcuts';
import { Table, TableBody, TableCaption, TableFoot, TableHead } from '@/extensions/Table';
import Validation, { type ValidationOptions } from '@/extensions/Validation';

const globalAttributes = {
  dir: {},
  lang: {},
} as const;

const TextLanguage = Mark.create({
  name: 'textLanguage',
  addAttributes() {
    return globalAttributes;
  },
  parseHTML() {
    return [{ tag: 'span[lang]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', HTMLAttributes, 0];
  },
});

export interface EditorExtensionsOptions extends ValidationOptions {
  /** Read once, when the extensions are built: the editor is recreated to change it. */
  readonly: boolean;
}

export const editorExtensions = ({ identifier, readonly, scheduleValidation, validate }: EditorExtensionsOptions) => [
  Document,
  Placeholder.configure({
    placeholder: msg('Start met typen...'),
  }),
  Paragraph.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
      };
    },
  }).configure({
    HTMLAttributes: {
      class: contentClasses.paragraph,
    },
  }),
  Text,
  TextLanguage,
  Heading.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
      };
    },
    renderHTML({ HTMLAttributes, node }) {
      const hasLevel = HEADING_LEVELS.includes(node.attrs['level']);
      const level = hasLevel ? node.attrs['level'] : HEADING_LEVELS[0];
      return [
        `h${level}`,
        mergeAttributes({ class: headingClasses(level) }, this.options.HTMLAttributes, HTMLAttributes),
        0,
      ];
    },
  }).configure({
    levels: [...HEADING_LEVELS],
  }),
  Bold,
  Code.configure({
    HTMLAttributes: {
      class: contentClasses.code,
    },
  }),
  CodeBlock.configure({
    HTMLAttributes: {
      class: contentClasses.codeBlock,
    },
  }),
  Italic,
  Underline,
  UndoRedo,
  HardBreak,
  BulletList.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
      };
    },
  }).configure({
    HTMLAttributes: {
      class: contentClasses.bulletList,
    },
  }),
  OrderedList.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
      };
    },
  }).configure({
    HTMLAttributes: {
      class: contentClasses.orderedList,
    },
  }),
  ListItem.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
      };
    },
  }),
  DefinitionList,
  HorizontalRule.configure({
    HTMLAttributes: {
      class: contentClasses.horizontalRule,
    },
  }),
  Superscript.configure({
    HTMLAttributes: {
      class: contentClasses.superscript,
    },
  }),
  Strike,
  Subscript.configure({
    HTMLAttributes: {
      class: contentClasses.subscript,
    },
  }),
  Blockquote.configure({
    HTMLAttributes: {
      class: contentClasses.blockquote,
    },
  }).extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
      };
    },
  }),
  Link.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        ...globalAttributes,
        rel: {
          default: null,
        },
        target: {
          default: null,
        },
        title: {
          default: null,
        },
      };
    },
  }).configure({
    defaultProtocol: 'https',
    HTMLAttributes: {
      class: contentClasses.link,
    },
    openOnClick: false,
  }),
  TextAlign.configure({
    types: ['heading', 'paragraph'],
  }),
  Image.configure({
    HTMLAttributes: {
      class: contentClasses.image,
    },
    resize: {
      alwaysPreserveAspectRatio: true,
      directions: ['top', 'bottom', 'left', 'right', 'top-right', 'top-left', 'bottom-right', 'bottom-left'],
      enabled: !readonly,
      minHeight: 50,
      minWidth: 50,
    },
  }),
  Table.configure({
    HTMLAttributes: {
      class: contentClasses.table,
    },
  }),
  TableHead,
  TableFoot,
  TableCaption,
  TableBody,
  TableKit.configure({
    table: false,
  }),
  CustomFileHandler,
  Dropcursor.configure({
    class: 'dropcursor',
    width: 2,
  }),
  BubbleMenu.configure({
    element: document.getElementById('bubble-menu'),
    shouldShow: ({ editor, state }) => {
      const { selection } = state;
      const { $from } = selection;

      // Check if current node is an image
      if ($from.parent.type.name === 'image') return true;

      // Check if image is selected
      return editor.isActive('image');
    },
  }),
  KeyboardShortcuts,
  Validation.configure({
    identifier,
    scheduleValidation,
    validate,
  }),
  Highlight.configure({
    HTMLAttributes: {
      class: contentClasses.highlight,
    },
    multicolor: true,
  }),
];
