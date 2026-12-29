/**
 * @file nt
 * @module docmark-util-symbol/nt
 */

/**
 * The node type dictionary.
 *
 * @enum {string}
 */
const nt = {
  blockquote: 'blockquote',
  break: 'break',
  characterEscape: 'characterEscape',
  characterEscapeValue: 'characterEscapeValue',
  code: 'code',
  codeSegment: 'codeSegment',
  comment: 'comment',
  commentCloser: 'commentCloser',
  commentLinePrefix: 'commentLinePrefix',
  commentMarker: 'commentMarker',
  commentOpener: 'commentOpener',
  commentPadding: 'commentPadding',
  definition: 'definition',
  delete: 'delete',
  emphasis: 'emphasis',
  escapeMarker: 'escapeMarker',
  footnoteDefinition: 'footnoteDefinition',
  footnoteReference: 'footnoteReference',
  fragment: 'fragment',
  heading: 'heading',
  hexEscape: 'hexEscape',
  hexEscapeValue: 'hexEscapeValue',
  html: 'html',
  identifier: 'identifier',
  image: 'image',
  imageReference: 'imageReference',
  inlineCode: 'inlineCode',
  inlineTag: 'inlineTag',
  linePrefix: 'linePrefix',
  link: 'link',
  linkReference: 'linkReference',
  list: 'list',
  listItem: 'listItem',
  namepath: 'namepath',
  namepathConnector: 'namepathConnector',
  nulEscape: 'nulEscape',
  nulEscapeValue: 'nulEscapeValue',
  paragraph: 'paragraph',
  root: 'root',
  strong: 'strong',
  summary: 'summary',
  table: 'table',
  tableCell: 'tableCell',
  tableRow: 'tableRow',
  tag: 'tag',
  tagName: 'tagName',
  text: 'text',
  thematicBreak: 'thematicBreak',
  typeMetadata: 'typeMetadata',
  unicodeEscape: 'unicodeEscape',
  unicodeEscapeValue: 'unicodeEscapeValue',
  whitespace: 'whitespace',
  yaml: 'yaml'
} as const

export default nt
