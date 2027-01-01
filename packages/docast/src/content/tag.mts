/**
 * @file Content - tag
 * @module docast/content/tag
 */

import type {
  BlockContentMap,
  DefinitionContentMap,
  PhrasingContentMap,
  TypeMetadata
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where tag content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode TagContentMap}.\
 * They will be added to this union automatically.
 */
type TagContent = TagContentMap[keyof TagContentMap]

/**
 * Union of registered docast nodes that can occur where typeless tag content
 * is expected.\
 * This content does not contain any {@linkcode TypeMetadata}.
 *
 * To register custom nodes, augment {@linkcode TagContentMap}.\
 * They will be added to this union automatically.
 */
type UntypedTagContent = Exclude<TagContent, TypeMetadata>

/**
 * Registry of nodes that can occur where {@linkcode TagContent} is expected.
 *
 * Tag content represents the metadata and descriptive content associated with a
 * block tag.\
 * It may include type metadata, block content, definitions,
 * and phrasing content.
 *
 * The interpretation of this content is determined by the tag's semantics,
 * rather than prescribed by `docast`.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface TagContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode BlockContentMap}
 * @see {@linkcode DefinitionContentMap}
 * @see {@linkcode PhrasingContentMap}
 *
 * @extends {BlockContentMap}
 * @extends {DefinitionContentMap}
 * @extends {PhrasingContentMap}
 */
interface TagContentMap
  extends BlockContentMap, DefinitionContentMap, PhrasingContentMap {
  typeMetadata: TypeMetadata
}

export type { TagContent, TagContentMap, UntypedTagContent }
