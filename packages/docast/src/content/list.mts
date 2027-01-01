/**
 * @file Content - list
 * @module docast/content/list
 */

import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  ListItem,
  ListItemIndent
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where list content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode ListContentMap}.\
 * They will be added to this union automatically.
 */
type ListContent = ListContentMap[keyof ListContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode ListContent}
 * is expected.
 *
 * List content consists of the items of an ordered or unordered markdown list
 * and their surrounding structural layout.\
 * Blank lines and other layout occurring between items are retained.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ListContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface ListContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  listItem: ListItem
  listItemIndent: ListItemIndent
}

export type { ListContent, ListContentMap }
