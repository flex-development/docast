/**
 * @file Content - resourceTitle
 * @module docast/content/resourceTitle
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
 * Union of registered docast nodes that can occur where resource title
 * content is expected.
 *
 * To register custom nodes,
 * augment {@linkcode ResourceTitleContentMap}.\
 * They will be added to this union automatically.
 */
type ResourceTitleContent =
  ResourceTitleContentMap[keyof ResourceTitleContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode ResourceTitleContent} is expected.
 *
 * Resource title content represents the optional title associated with a
 * markdown link or image resource.\
 * It may contain character escapes, references, whitespace, and line endings.
 *
 * The enclosing title markers are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ResourceTitleContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface ResourceTitleContentMap extends StringContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  listItemIndent: ListItemIndent
  text: Text
  whitespace: Whitespace
}

export type { ResourceTitleContent, ResourceTitleContentMap }
