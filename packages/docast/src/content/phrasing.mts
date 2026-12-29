/**
 * @file Content - phrasing
 * @module docast/content/phrasing
 */

import type {
  CharacterEscape,
  CommentLinePrefix,
  HexEscape,
  InlineTag,
  LinePrefix,
  NulEscape,
  UnicodeEscape,
  Whitespace
} from '@flex-development/docast'
import type mdast from 'mdast'

declare module 'mdast' {
  interface PhrasingContentMap {
    characterEscape: CharacterEscape
    commentLinePrefix: CommentLinePrefix
    hexEscape: HexEscape
    inlineTag: InlineTag
    linePrefix: LinePrefix
    nulEscape: NulEscape
    unicodeEscape: UnicodeEscape
    whitespace: Whitespace
  }
}

/**
 * Union of registered docast nodes that can occur where phrasing content is
 * expected.
 *
 * To register custom docast nodes, augment {@linkcode PhrasingContentMap}.\
 * They will be added to this union automatically.
 */
type PhrasingContent = PhrasingContentMap[keyof PhrasingContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode PhrasingContent}
 * is expected.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface PhrasingContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @extends {mdast.PhrasingContentMap}
 */
interface PhrasingContentMap extends mdast.PhrasingContentMap {}

export type { PhrasingContent, PhrasingContentMap }
