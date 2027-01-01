/**
 * @file Nodes - TypeExpressionValue
 * @module docast/nodes/TypeExpressionValue
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with unparsed type expressions.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface TypeExpressionValueData extends Data {}

/**
 * A verbatim fragment of an unparsed type expression.
 *
 * Structural layout is represented separately.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface TypeExpressionValue extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode TypeExpressionValueData}
   *
   * @override
   */
  data?: TypeExpressionValueData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'typeExpressionValue'

  /**
   * The type expression fragment, without separately represented layout.
   *
   * @override
   */
  value: string
}

export type { TypeExpressionValue as default, TypeExpressionValueData }
