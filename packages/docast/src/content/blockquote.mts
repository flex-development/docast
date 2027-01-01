/**
 * @file Content - blockquote
 * @module docast/content/blockquote
 */

import type {
  BlockContentMap,
  DefinitionContentMap
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where blockquote content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode BlockquoteContentMap}.\
 * They will be added to this union automatically.
 */
type BlockquoteContent = BlockquoteContentMap[keyof BlockquoteContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode BlockquoteContent}
 * is expected.
 *
 * Blockquote content consists of block content and definitions enclosed
 * by a markdown blockquote.\
 * Structural layout, including explicit blockquote prefixes, is retained.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface BlockquoteContentMap {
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
interface BlockquoteContentMap extends BlockContentMap, DefinitionContentMap {}

export type { BlockquoteContent, BlockquoteContentMap }
