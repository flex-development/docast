/**
 * @file Nodes - InlineCodeSequence
 * @module docast/nodes/InlineCodeSequence
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with inline code sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface InlineCodeSequenceData extends Data {}

/**
 * An opening or closing delimiter of a markdown code span.
 *
 * The number of backticks may vary between spans,
 * but paired sequences within one span have the same length.
 *
 * @example
 *  ```markdown
 *  `code`
 *  ```
 * @example
 *  ```markdown
 *  ``a`b``
 *  ```
 * @example
 *  ````markdown
 *  ```a``b```
 *  ````
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface InlineCodeSequence extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode InlineCodeSequenceData}
   *
   * @override
   */
  data?: InlineCodeSequenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'inlineCodeSequence'

  /**
   * The serialized backtick sequence.
   *
   * @override
   */
  value: string
}

export type { InlineCodeSequence as default, InlineCodeSequenceData }
