/**
 * @file Content - html
 * @module docast/content/html
 */

import type {
  BlockquotePrefix,
  Break,
  Comment,
  CommentLinePrefix,
  HtmlValue,
  LinePrefix,
  ListItemIndent,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where HTML content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode HtmlContentMap}.\
 * They will be added to this union automatically.
 */
type HtmlContent = HtmlContentMap[keyof HtmlContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode HtmlContent}
 * is expected.
 *
 * HTML content represents HTML in markdown block or phrasing content.\
 * It may contain raw HTML values, comments, and structural layout.
 *
 * Extensions may register nodes representing parsed HTML syntax.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface HtmlContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface HtmlContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  comment: Comment
  commentLinePrefix: CommentLinePrefix
  htmlValue: HtmlValue
  linePrefix: LinePrefix
  listItemIndent: ListItemIndent
  whitespace: Whitespace
}

export type { HtmlContent, HtmlContentMap }
