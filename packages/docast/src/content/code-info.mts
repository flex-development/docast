/**
 * @file Content - codeInfo
 * @module docast/content/codeInfo
 */

import type { StringContentMap, Text } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where code fence info content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode CodeInfoContentMap}.\
 * They will be added to this union automatically.
 */
type CodeInfoContent = CodeInfoContentMap[keyof CodeInfoContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode CodeInfoContent}
 * is expected.
 *
 * Code fence info content represents the first string following the delimiter
 * sequence of an opening code fence.\
 * It is conventionally used to identify the language of the code block.
 *
 * Character escapes and references are retained in their original form.\
 * Separating whitespace and the meta string are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CodeInfoContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface CodeInfoContentMap extends StringContentMap {
  text: Text
}

export type { CodeInfoContent, CodeInfoContentMap }
