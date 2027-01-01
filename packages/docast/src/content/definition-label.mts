/**
 * @file Content - definitionLabel
 * @module docast/content/definitionLabel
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
 * Union of registered docast nodes that can occur where definition label
 * content is expected.
 *
 * To register custom nodes,
 * augment {@linkcode DefinitionLabelContentMap}.\
 * They will be added to this union automatically.
 */
type DefinitionLabelContent =
  DefinitionLabelContentMap[keyof DefinitionLabelContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode DefinitionLabelContent} is expected.
 *
 * Definition label content represents the label identifying a markdown link
 * reference definition.\
 * It retains the original spelling, whitespace, and line endings of the label
 * rather than its normalized identifier.
 *
 * The enclosing square brackets are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface DefinitionLabelContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface DefinitionLabelContentMap extends StringContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  listItemIndent: ListItemIndent
  text: Text
  whitespace: Whitespace
}

export type { DefinitionLabelContent, DefinitionLabelContentMap }
