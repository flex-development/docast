/**
 * @file Content - label
 * @module docast/content/label
 */

import type { PhrasingContentMap } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where label content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode LabelContentMap}.\
 * They will be added to this union automatically.
 */
type LabelContent = LabelContentMap[keyof LabelContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode LabelContent}
 * is expected.
 *
 * Label content represents the descriptive content of a
 * markdown link or image.\
 * It may be empty or contain phrasing content spanning multiple lines.
 *
 * The enclosing square brackets are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface LabelContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode PhrasingContentMap}
 *
 * @extends {PhrasingContentMap}
 */
interface LabelContentMap extends PhrasingContentMap {}

export type { LabelContent, LabelContentMap }
