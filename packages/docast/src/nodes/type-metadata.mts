/**
 * @file Nodes - TypeMetadata
 * @module docast/nodes/TypeMetadata
 */

import type {
  Data,
  Parent,
  TypeMetadataContent
} from '@flex-development/docast'

/**
 * Info associated with type metadata.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface TypeMetadataData extends Data {}

/**
 * An inline type expression.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface TypeMetadata extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode TypeMetadataContent}
   *
   * @override
   */
  children: [TypeMetadataContent, ...TypeMetadataContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode TypeMetadataData}
   *
   * @override
   */
  data?: TypeMetadataData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'typeMetadata'
}

export type { TypeMetadata as default, TypeMetadataData }
