/**
 * @file Content - typeMetadata
 * @module docast/content/typeMetadata
 */

import type {
  Break,
  CommentLinePrefix,
  TypeExpressionMap,
  TypeExpressionValue,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where type metadata content
 * is expected.
 *
 * To register custom nodes,
 * augment {@linkcode TypeMetadataContentMap}.\
 * They will be added to this union automatically.
 */
type TypeMetadataContent = TypeMetadataContentMap[keyof TypeMetadataContentMap]

/**
 * Registry of nodes that can occur where a {@linkcode TypeMetadataContent}
 * is expected.
 *
 * Type metadata content represents a type expression embedded
 * within documentation metadata, together with its structural layout.\
 * {@linkcode TypeExpressionValue} nodes can be used to represent lines of an
 * unparsed type expression.
 *
 * Type expression nodes may describe syntax specific to the surrounding source
 * language or another supported type grammar.\
 * Enclosing type metadata markers are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface TypeMetadataContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface TypeMetadataContentMap extends TypeExpressionMap {
  break: Break
  commentLinePrefix: CommentLinePrefix
  typeExpressionValue: TypeExpressionValue
  whitespace: Whitespace
}

export type { TypeMetadataContent, TypeMetadataContentMap }
