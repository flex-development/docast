/**
 * @file Content - headingLine
 * @module docast/content/headingLine
 */

import type { LineSuffix } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where heading line content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode HeadingLineContentMap}.\
 * They will be added to this union automatically.
 */
type HeadingLineContent = HeadingLineContentMap[keyof HeadingLineContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode HeadingLineContent}
 * is expected.
 *
 * Heading line content represents the content following the underline sequence
 * of a setext heading.\
 * By default, this content consists only of trailing whitespace.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface HeadingLineContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface HeadingLineContentMap {
  lineSuffix: LineSuffix
}

export type { HeadingLineContent, HeadingLineContentMap }
