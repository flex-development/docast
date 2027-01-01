/**
 * @file Content - typeExpression
 * @module docast/content/typeExpression
 */

/**
 * Union of registered docast nodes that can occur where a type expression
 * is expected.
 *
 * To register custom nodes, augment {@linkcode TypeExpressionMap}.\
 * They will be added to this union automatically.
 */
type TypeExpression = TypeExpressionMap[keyof TypeExpressionMap]

/**
 * Registry of nodes that can occur where a {@linkcode TypeExpression}
 * is expected.
 *
 * Type expressions represent the syntax of types associated with documentation
 * metadata.
 *
 * docast does not prescribe a type expression grammar.\
 * This interface can be augmented by language-specific extensions to register
 * custom type expression nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface TypeExpressionMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface TypeExpressionMap {}

export type { TypeExpression, TypeExpressionMap }
