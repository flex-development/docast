/**
 * @file Nodes - Whitespace
 * @module docast/nodes/Whitespace
 */

import type { Data, Node } from '@flex-development/docast'

/**
 * Info associated with whitespace.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface WhitespaceData extends Data {}

/**
 * Arbitrary whitespace.
 *
 * @see {@linkcode Node}
 *
 * @extends {Node}
 */
interface Whitespace extends Node {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode WhitespaceData}
   *
   * @override
   */
  data?: WhitespaceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'whitespace'
}

export type { Whitespace as default, WhitespaceData }
