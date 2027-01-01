/**
 * @file Content - resourceDestination
 * @module docast/content/resourceDestination
 */

import type {
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where resource destination
 * content is expected.
 *
 * To register custom nodes,
 * augment {@linkcode ResourceDestinationContentMap}.\
 * They will be added to this union automatically.
 */
type ResourceDestinationContent =
  ResourceDestinationContentMap[keyof ResourceDestinationContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode ResourceDestinationContent} is expected.
 *
 * Resource destination content represents the destination of an explicit
 * markdown link or image resource.\
 * It retains the original spelling of the destination, including character
 * escapes and references.
 *
 * Whitespace may occur in an angle-bracket-delimited destination.\
 * The enclosing angle brackets are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ResourceDestinationContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface ResourceDestinationContentMap extends StringContentMap {
  text: Text
  whitespace: Whitespace
}

export type { ResourceDestinationContent, ResourceDestinationContentMap }
