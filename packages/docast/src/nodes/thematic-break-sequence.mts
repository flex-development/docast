/**
 * @file Nodes - ThematicBreakSequence
 * @module docast/nodes/ThematicBreakSequence
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with thematic break sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ThematicBreakSequenceData extends Data {}

/**
 * A contiguous sequence of asterisks, hyphens,
 * or underscores in a markdown thematic break.
 *
 * Whitespace between sequences is represented separately
 * by the enclosing thematic break.
 *
 * @example
 *  ```markdown
 *  ***
 *  ```
 * @example
 *  ```markdown
 *  ---
 *  ```
 * @example
 *  ```markdown
 *  ___
 *  ```
 * @example
 *  ```markdown
 *  * * *
 *  ```
 * @example
 *  ```markdown
 *  ** **
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface ThematicBreakSequence extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ThematicBreakSequenceData}
   *
   * @override
   */
  data?: ThematicBreakSequenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'thematicBreakSequence'

  /**
   * The serialized sequence of thematic break markers.
   *
   * @override
   */
  value: string
}

export type { ThematicBreakSequence as default, ThematicBreakSequenceData }
