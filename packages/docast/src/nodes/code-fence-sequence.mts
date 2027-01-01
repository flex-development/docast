/**
 * @file Nodes - CodeFenceSequence
 * @module docast/nodes/CodeFenceSequence
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with code fence sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CodeFenceSequenceData extends Data {}

/**
 * A sequence of three or more backticks or tildes
 * used to delimit a fenced code block.
 *
 * Opening and closing sequences need not have the same length.
 *
 * @example
 *  ````markdown
 *  ```
 *  ```
 *  ````
 * @example
 *  ```markdown
 *  ~~~~
 *  ~~~~~~
 *  ```
 * @example
 *  `````markdown
 *  ````
 *  ```
 *  ````
 *  `````
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface CodeFenceSequence extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CodeFenceSequenceData}
   *
   * @override
   */
  data?: CodeFenceSequenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'codeFenceSequence'

  /**
   * The serialized fence sequence.
   *
   * @override
   */
  value: string
}

export type { CodeFenceSequenceData, CodeFenceSequence as default }
