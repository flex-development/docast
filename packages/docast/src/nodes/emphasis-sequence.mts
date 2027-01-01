/**
 * @file Nodes - EmphasisSequence
 * @module docast/nodes/EmphasisSequence
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with emphasis sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface EmphasisSequenceData extends Data {}

/**
 * A delimiter of a markdown emphasis.
 *
 * The sequence contains a single asterisk or underscore.\
 * The opening and closing sequences use the same character.
 *
 * @example
 *  ```markdown
 *  *example*
 *  ```
 * @example
 *  ```markdown
 *  _example_
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface EmphasisSequence extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode EmphasisSequenceData}
   *
   * @override
   */
  data?: EmphasisSequenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'emphasisSequence'

  /**
   * The serialized emphasis sequence.
   *
   * @override
   */
  value: '*' | '_'
}

export type { EmphasisSequence as default, EmphasisSequenceData }
