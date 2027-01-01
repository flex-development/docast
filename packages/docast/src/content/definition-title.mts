/**
 * @file Content - definitionTitle
 * @module docast/content/definitionTitle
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
 * Union of registered docast nodes that can occur where definition title
 * content is expected.
 *
 * To register custom nodes,
 * augment {@linkcode DefinitionTitleContentMap}.\
 * They will be added to this union automatically.
 */
type DefinitionTitleContent =
  DefinitionTitleContentMap[keyof DefinitionTitleContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode DefinitionTitleContent} is expected.
 *
 * Definition title content represents the optional title associated with the
 * destination of a markdown link reference definition.\
 * It may contain character escapes, references, whitespace, and line endings.
 *
 * The enclosing title markers are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface DefinitionTitleContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface DefinitionTitleContentMap extends StringContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  listItemIndent: ListItemIndent
  text: Text
  whitespace: Whitespace
}

export type { DefinitionTitleContent, DefinitionTitleContentMap }
