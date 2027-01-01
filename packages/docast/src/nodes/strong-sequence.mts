/**
 * @file Nodes - StrongSequence
 * @module docast/nodes/StrongSequence
 */

import type { AttentionMarker, Data, Parent } from '@flex-development/docast'

/**
 * Info associated with strong emphasis sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface StrongSequenceData extends Data {}

/**
 * A delimiter of markdown strong emphasis.
 *
 * By default, the sequence consists of two asterisks or two underscores.\
 * The opening and closing sequences use the same character.
 *
 * @example
 *  ```markdown
 *  **example**
 *  ```
 * @example
 *  ```markdown
 *  __example__
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface StrongSequence extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode AttentionMarker}
   *
   * @override
   */
  children: [AttentionMarker, AttentionMarker]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode StrongSequenceData}
   *
   * @override
   */
  data?: StrongSequenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'strongSequence'
}

export type { StrongSequence as default, StrongSequenceData }
