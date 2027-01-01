/**
 * @file Nodes - Emphasis
 * @module docast/nodes/Emphasis
 */

import type {
  AttentionMarker,
  Data,
  Parent,
  PhrasingContent
} from '@flex-development/docast'

/**
 * Info associated with emphasis.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface EmphasisData extends Data {}

/**
 * A markdown emphasis.
 *
 * The opening and closing delimiter sequences are retained.\
 * Children are phrasing content.
 *
 * @example
 *  ```markdown
 *  *example*
 *  ```
 * @example
 *  ```markdown
 *  _example_
 *  ```
 * @example
 *  ```markdown
 *  *one **two** three*
 *  ```
 * @example
 *  ```markdown
 *  _first
 *  second_
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Emphasis extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode AttentionMarker}
   * @see {@linkcode PhrasingContent}
   *
   * @override
   */
  children: [AttentionMarker, ...PhrasingContent[], AttentionMarker]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode EmphasisData}
   *
   * @override
   */
  data?: EmphasisData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'emphasis'
}

export type { Emphasis as default, EmphasisData }
