/**
 * @file Nodes - HeadingSequence
 * @module docast/nodes/HeadingSequence
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with heading sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface HeadingSequenceData extends Data {}

/**
 * A delimiter sequence of a markdown heading.
 *
 * ATX headings use number signs.\
 * Setext headings use equals signs or hyphens in their underline.\
 * The exact number of characters is retained,
 * including optional ATX closing sequences.
 *
 * @example
 *  ```markdown
 *  # Heading
 *  ```
 * @example
 *  ```markdown
 *  ###### Heading ###
 *  ```
 * @example
 *  ```markdown
 *  Heading
 *  =====
 *  ```
 * @example
 *  ```markdown
 *  Heading
 *  ---
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface HeadingSequence extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode HeadingSequenceData}
   *
   * @override
   */
  data?: HeadingSequenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'headingSequence'

  /**
   * The serialized heading sequence.
   *
   * @override
   */
  value: string
}

export type { HeadingSequence as default, HeadingSequenceData }
