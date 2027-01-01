/**
 * @file Content - inlineCode
 * @module docast/content/inlineCode
 */

import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  InlineCodePadding,
  InlineCodeValue,
  LinePrefix,
  ListItemIndent
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where inline code content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode InlineCodeContentMap}.\
 * They will be added to this union automatically.
 */
type InlineCodeContent = InlineCodeContentMap[keyof InlineCodeContentMap]

/**
 * Registry of nodes that can occur where {@linkcode InlineCodeContent}
 * is expected.
 *
 * Inline code content represents the verbatim content and padding of a markdown
 * code span, excluding its enclosing backtick sequences.\
 * Character escapes, character references, and markdown phrasing constructs are
 * not interpreted within the code value.
 *
 * Original whitespace and structural layout are retained.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface InlineCodeContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface InlineCodeContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  inlineCodePadding: InlineCodePadding
  inlineCodeValue: InlineCodeValue
  linePrefix: LinePrefix
  listItemIndent: ListItemIndent
}

export type { InlineCodeContent, InlineCodeContentMap }
