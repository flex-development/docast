/**
 * @file Content - code
 * @module docast/content/code
 */

import type {
  BlockquotePrefix,
  Break,
  CodeValue,
  CommentLinePrefix,
  LinePrefix,
  ListItemIndent
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where block code content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode CodeContentMap}.\
 * They will be added to this union automatically.
 */
type CodeContent = CodeContentMap[keyof CodeContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode CodeContent}
 * is expected.
 *
 * Block code content represents the verbatim content of a fenced or indented
 * code block, excluding its opening and closing fences.\
 * Line endings and structural indentation may be represented separately from
 * the code values.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CodeContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface CodeContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  codeValue: CodeValue
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  listItemIndent: ListItemIndent
}

export type { CodeContent, CodeContentMap }
