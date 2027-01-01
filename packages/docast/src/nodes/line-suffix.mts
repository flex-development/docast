/**
 * @file Nodes - LineSuffix
 * @module docast/nodes/LineSuffix
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with line suffixes.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface LineSuffixData extends Data {}

/**
 * A line suffix.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface LineSuffix extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode LineSuffixData}
   *
   * @override
   */
  data?: LineSuffixData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'lineSuffix'

  /**
   * The serialized suffix.
   *
   * @override
   */
  value: string
}

export type { LineSuffix as default, LineSuffixData }
