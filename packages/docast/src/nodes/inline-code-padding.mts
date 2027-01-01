/**
 * @file Nodes - InlineCodePadding
 * @module docast/nodes/InlineCodePadding
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with inline code padding.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface InlineCodePaddingData extends Data {}

/**
 * Padding within a markdown code span.
 *
 * Padding adjacent to the opening or closing sequence can be removed when
 * computing the semantic code value, but its original spelling is retained
 * in the syntax tree.
 *
 * @example
 *  ```markdown
 *  ` code `
 *  ```
 * @example
 *  ```markdown
 *  `` `code` ``
 *  ```
 * @example
 *  ```markdown
 *  `
 *  code
 *  `
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface InlineCodePadding extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode InlineCodePaddingData}
   *
   * @override
   */
  data?: InlineCodePaddingData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'inlineCodePadding'

  /**
   * The serialized padding, including a line ending when present.
   *
   * @override
   */
  value: string
}

export type { InlineCodePadding as default, InlineCodePaddingData }
