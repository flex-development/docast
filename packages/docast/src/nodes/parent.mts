/**
 * @file Nodes - Parent
 * @module docast/nodes/Parent
 */

import type { Node } from '@flex-development/docast'

/**
 * An abstract docast node containing other docast nodes.
 *
 * @see {@linkcode Node}
 *
 * @extends {Node}
 */
interface Parent extends Node {
  /**
   * The list of children.
   *
   * @see {@linkcode Node}
   */
  children: Node[]
}

export type { Parent as default }
