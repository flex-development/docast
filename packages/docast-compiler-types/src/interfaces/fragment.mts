/**
 * @file Interfaces - Fragment
 * @module docast-compiler-types/interfaces/Fragment
 */

import type { Parent } from '@flex-development/docast'
import type { FragmentChild } from '@flex-development/docast-compiler-types'

/**
 * A temporary parent node for grouping nodes during compilation.
 *
 * Fragments can be used to capture output when buffering.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Fragment extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode FragmentChild}
   *
   * @override
   */
  children: FragmentChild[]

  /**
   * The node type.
   *
   * @override
   */
  type: 'fragment'
}

export type { Fragment as default }
