/**
 * @file Content - codeMeta
 * @module docast/content/codeMeta
 */

import type {
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where code fence meta content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode CodeMetaContentMap}.\
 * They will be added to this union automatically.
 */
type CodeMetaContent = CodeMetaContentMap[keyof CodeMetaContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode CodeMetaContent}
 * is expected.
 *
 * Code fence meta content represents additional information following the info
 * string of an opening code fence.\
 * Its interpretation is implementation-specific.
 *
 * Character escapes, references, and internal whitespace are retained.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CodeMetaContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface CodeMetaContentMap extends StringContentMap {
  text: Text
  whitespace: Whitespace
}

export type { CodeMetaContent, CodeMetaContentMap }
