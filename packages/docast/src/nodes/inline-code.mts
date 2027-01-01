/**
 * @file Nodes - InlineCode
 * @module docast/nodes/InlineCode
 */

import type {
  Data,
  InlineCodeContent,
  InlineCodeSequence,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with inline code.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface InlineCodeData extends Data {}

/**
 * A markdown code span.
 *
 * The opening and closing sequences, optional padding,
 * and unnormalized content are retained.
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
 *  ```markdown
 *  ` code `
 *  ```
 * @example
 *  ```markdown
 *  `  `
 *  ```
 * @example
 *  ```markdown
 *  `first
 *  second`
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface InlineCode extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode InlineCodeContent}
   * @see {@linkcode InlineCodeSequence}
   *
   * @override
   */
  children: [InlineCodeSequence, ...InlineCodeContent[], InlineCodeSequence]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode InlineCodeData}
   *
   * @override
   */
  data?: InlineCodeData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'inlineCode'
}

export type { InlineCode as default, InlineCodeData }
