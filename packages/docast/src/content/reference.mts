/**
 * @file Content - reference
 * @module docast/content/reference
 */

import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where reference content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode ReferenceContentMap}.\
 * They will be added to this union automatically.
 */
type ReferenceContent = ReferenceContentMap[keyof ReferenceContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode ReferenceContent}
 * is expected.
 *
 * Reference content represents the explicit label associating a markdown link
 * or image with a link reference definition.\
 * It retains the original spelling and layout of the label.
 *
 * A collapsed reference contains no content.\
 * The enclosing square brackets are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ReferenceContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface ReferenceContentMap extends StringContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  listItemIndent: ListItemIndent
  text: Text
  whitespace: Whitespace
}

export type { ReferenceContent, ReferenceContentMap }
