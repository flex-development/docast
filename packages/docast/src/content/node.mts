/**
 * @file Content - node
 * @module docast/content/node
 */

import type {
  CharacterEscape,
  CharacterEscapeValue,
  CodeSegment,
  Comment,
  CommentCloser,
  CommentLinePrefix,
  CommentMarker,
  CommentOpener,
  CommentPadding,
  EscapeMarker,
  HexEscape,
  HexEscapeValue,
  Identifier,
  InlineTag,
  LinePrefix,
  Namepath,
  NamepathConnector,
  NulEscape,
  NulEscapeValue,
  Root,
  Summary,
  Tag,
  TagName,
  TypeExpressionMap,
  TypeMetadata,
  UnicodeEscape,
  UnicodeEscapeValue,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes.
 *
 * To register custom docast nodes, augment {@linkcode NodeMap}.\
 * They will be added to this union automatically.
 */
type DocastNode = NodeMap[keyof NodeMap]

/**
 * Registry of docast nodes.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface NodeMap {
 *      customNode: CustomNode
 *    }
 *  }
 *
 * @extends {TypeExpressionMap}
 */
interface NodeMap extends TypeExpressionMap {
  characterEscape: CharacterEscape
  characterEscapeValue: CharacterEscapeValue
  codeSegment: CodeSegment
  comment: Comment
  commentCloser: CommentCloser
  commentLinePrefix: CommentLinePrefix
  commentMarker: CommentMarker
  commentOpener: CommentOpener
  commentPadding: CommentPadding
  escapeMarker: EscapeMarker
  hexEscape: HexEscape
  hexEscapeValue: HexEscapeValue
  identifier: Identifier
  inlineTag: InlineTag
  linePrefix: LinePrefix
  namepath: Namepath
  namepathConnector: NamepathConnector
  nulEscape: NulEscape
  nulEscapeValue: NulEscapeValue
  root: Root
  summary: Summary
  tag: Tag
  tagName: TagName
  typeMetadata: TypeMetadata
  unicodeEscape: UnicodeEscape
  unicodeEscapeValue: UnicodeEscapeValue
  whitespace: Whitespace
}

export type { DocastNode, NodeMap }
