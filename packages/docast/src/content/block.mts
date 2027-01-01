/**
 * @file Content - block
 * @module docast/content/block
 */

import type {
  Blockquote,
  BlockquotePrefix,
  Break,
  Code,
  CommentLinePrefix,
  Heading,
  Html,
  LinePrefix,
  LineSuffix,
  List,
  ListItemIndent,
  Paragraph,
  ThematicBreak
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where block content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode BlockContentMap}.\
 * They will be added to this union automatically.
 */
type BlockContent = BlockContentMap[keyof BlockContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode BlockContent}
 * is expected.
 *
 * Block content consists of block-level markdown constructs,
 * such as paragraphs, headings, lists, and code blocks.\
 * It also includes structural layout associated with those constructs.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface BlockContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface BlockContentMap {
  blockquote: Blockquote
  blockquotePrefix: BlockquotePrefix
  break: Break
  code: Code
  commentLinePrefix: CommentLinePrefix
  heading: Heading
  html: Html
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  list: List
  listItemIndent: ListItemIndent
  paragraph: Paragraph
  thematicBreak: ThematicBreak
}

export type { BlockContent, BlockContentMap }
