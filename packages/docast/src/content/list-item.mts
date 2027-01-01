/**
 * @file Content - listItem
 * @module docast/content/listItem
 */

import type {
  BlockContentMap,
  DefinitionContentMap
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where list item content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode ListItemContentMap}.\
 * They will be added to this union automatically.
 */
type ListItemContent = ListItemContentMap[keyof ListItemContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode ListItemContent}
 * is expected.
 *
 * List item content represents the body of a markdown list item,
 * excluding its initial prefix.\
 * It may contain block content, definitions, and structural layout,
 * including indentation associated with continued lines.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ListItemContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode BlockContentMap}
 * @see {@linkcode DefinitionContentMap}
 *
 * @extends {BlockContentMap}
 * @extends {DefinitionContentMap}
 */
interface ListItemContentMap extends BlockContentMap, DefinitionContentMap {}

export type { ListItemContent, ListItemContentMap }
