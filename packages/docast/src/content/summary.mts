/**
 * @file Content - summary
 * @module docast/content/summary
 */

import type {
  BlockContentMap,
  DefinitionContentMap,
  FrontmatterContentMap,
  PhrasingContentMap
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where summary content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode SummaryContentMap}.\
 * They will be added to this union automatically.
 */
type SummaryContent = SummaryContentMap[keyof SummaryContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode SummaryContent}
 * is expected.
 *
 * Summary content represents the introductory content of a comment.\
 * It may contain block content, definitions, and phrasing content.
 *
 * The summary precedes subsequent documentation syntax, such as tags.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface SummaryContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode BlockContentMap}
 * @see {@linkcode DefinitionContentMap}
 * @see {@linkcode FrontmatterContentMap}
 * @see {@linkcode PhrasingContentMap}
 *
 * @extends {BlockContentMap}
 * @extends {DefinitionContentMap}
 * @extends {FrontmatterContentMap}
 * @extends {PhrasingContentMap}
 */
interface SummaryContentMap
  extends BlockContentMap, DefinitionContentMap, FrontmatterContentMap,
    PhrasingContentMap {}

export type { SummaryContent, SummaryContentMap }
