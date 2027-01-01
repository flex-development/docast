/**
 * @file Content - heading
 * @module docast/content/heading
 */

import type { PhrasingContentMap } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where heading content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode HeadingContentMap}.\
 * They will be added to this union automatically.
 */
type HeadingContent = HeadingContentMap[keyof HeadingContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode HeadingContent}
 * is expected.
 *
 * Heading content represents the text and layout of an ATX or setext markdown
 * heading.\
 * It consists of phrasing content, excluding heading delimiter sequences and
 * the underline of a setext heading.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface HeadingContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode PhrasingContentMap}
 *
 * @extends {PhrasingContentMap}
 */
interface HeadingContentMap extends PhrasingContentMap {}

export type { HeadingContent, HeadingContentMap }
