/**
 * @file Content - inlineTag
 * @module docast/content/inlineTag
 */

import type {
  Identifier,
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where inline tag content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode InlineTagContentMap}.\
 * They will be added to this union automatically.
 */
type InlineTagContent = InlineTagContentMap[keyof InlineTagContentMap]

/**
 * Registry of nodes that can occur where {@linkcode InlineTagContent}
 * is expected.
 *
 * Inline tag content represents the content following an inline tag name.\
 * It consists of single-line string content and may include identifiers.
 *
 * The enclosing curly braces and tag name are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface InlineTagContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface InlineTagContentMap extends StringContentMap {
  identifier: Identifier
  text: Text
  whitespace: Whitespace
}

export type { InlineTagContent, InlineTagContentMap }
