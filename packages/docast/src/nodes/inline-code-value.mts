/**
 * @file Nodes - InlineCodeValue
 * @module docast/nodes/InlineCodeValue
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with inline code values.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface InlineCodeValueData extends Data {}

/**
 * A verbatim fragment of a markdown code span.
 *
 * Character escapes, character references, and phrasing constructs are not
 * interpreted within the value.\
 * Original whitespace is not normalized.
 *
 * @example
 *  ```markdown
 *  `x = 1`
 *  ```
 * @example
 *  ```markdown
 *  ``a`b``
 *  ```
 * @example
 *  ```markdown
 *  `**not emphasis**`
 *  ```
 * @example
 *  ```markdown
 *  `&amp;\*`
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface InlineCodeValue extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode InlineCodeValueData}
   *
   * @override
   */
  data?: InlineCodeValueData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'inlineCodeValue'

  /**
   * The serialized code span content,
   * without separately represented padding or delimiters.
   *
   * @override
   */
  value: string
}

export type { InlineCodeValue as default, InlineCodeValueData }
