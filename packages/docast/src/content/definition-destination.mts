/**
 * @file Content - definitionDestination
 * @module docast/content/definitionDestination
 */

import type {
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where definition destination
 * content is expected.
 *
 * To register custom nodes,
 * augment {@linkcode DefinitionDestinationContentMap}.\
 * They will be added to this union automatically.
 */
type DefinitionDestinationContent =
  DefinitionDestinationContentMap[keyof DefinitionDestinationContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode DefinitionDestinationContent} is expected.
 *
 * Definition destination content represents the destination of a markdown link
 * reference definition.\
 * It retains the original spelling of the destination,
 * including character escapes and references.
 *
 * Whitespace may occur in an angle-bracket-delimited destination.\
 * The enclosing angle brackets are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface DefinitionDestinationContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface DefinitionDestinationContentMap extends StringContentMap {
  text: Text
  whitespace: Whitespace
}
export type { DefinitionDestinationContent, DefinitionDestinationContentMap }
