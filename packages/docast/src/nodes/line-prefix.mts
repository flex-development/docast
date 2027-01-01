/**
 * @file Nodes - LinePrefix
 * @module docast/nodes/LinePrefix
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with line prefixes.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface LinePrefixData extends Data {}

/**
 * A line prefix.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface LinePrefix extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode LinePrefixData}
   *
   * @override
   */
  data?: LinePrefixData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'linePrefix'

  /**
   * The serialized prefix.
   *
   * @override
   */
  value: string
}

export type { LinePrefix as default, LinePrefixData }
