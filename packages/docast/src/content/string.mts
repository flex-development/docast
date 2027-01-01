/**
 * @file Content - string
 * @module docast/content/string
 */

import type {
  CharacterEscape,
  CharacterReference,
  HexEscape,
  NulEscape,
  UnicodeEscape
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where string content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode StringContentMap}.\
 * They will be added to this union automatically.
 */
type StringContent = StringContentMap[keyof StringContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode StringContent}
 * is expected.
 *
 * String content consists of specialized syntax that can be interpreted
 * within a string-like context, such as character escapes and references.
 *
 * String content is a restricted subset of phrasing content.\
 * Nodes representing ordinary text, whitespace, and structural layout are
 * registered separately by the content maps that permit them.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface StringContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface StringContentMap {
  characterEscape: CharacterEscape
  characterReference: CharacterReference
  hexEscape: HexEscape
  nulEscape: NulEscape
  unicodeEscape: UnicodeEscape
}

export type { StringContent, StringContentMap }
