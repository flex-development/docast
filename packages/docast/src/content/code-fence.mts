/**
 * @file Content - codeFence
 * @module docast/content/codeFence
 */

import type {
  CodeInfo,
  CodeMeta,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where code fence content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode CodeFenceContentMap}.\
 * They will be added to this union automatically.
 */
type CodeFenceContent = CodeFenceContentMap[keyof CodeFenceContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode CodeFenceContent}
 * is expected.
 *
 * Code fence content follows the delimiter sequence of an opening or closing
 * code fence.\
 * It may include an info string, a meta string, and whitespace.\
 * Closing fences may contain only whitespace after their delimiter sequence.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CodeFenceContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface CodeFenceContentMap {
  codeInfo: CodeInfo
  codeMeta: CodeMeta
  whitespace: Whitespace
}

export type { CodeFenceContent, CodeFenceContentMap }
