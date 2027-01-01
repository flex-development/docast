/**
 * @file Nodes - Break
 * @module docast/nodes/Break
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with line breaks.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface BreakData extends Data {}

/**
 * A line break.
 *
 * A break may be a soft line break, a blank line ending, or a hard line break.\
 * Its value retains the original line ending and, for an explicit hard break,
 * the source spelling of the hard break marker.
 *
 * > 👉 **Note**: `␠` represents a space, `␊` represents a line feed,
 * > and `␍` represents a carriage return.
 *
 * @example
 *  ```markdown
 *  hello,␊
 *  world!
 *  ```
 * @example
 *  ```markdown
 *  hello,␠␠␊
 *  world!
 *  ```
 * @example
 *  ```markdown
 *  hello,\␊
 *  world!
 *  ```
 * @example
 *  ```markdown
 *  hello!␊
 *  ␊
 *  World!
 *  ```
 * @example
 *  ```markdown
 *  hello,␍␊
 *  world!
 *  ```
 * @example
 *  ```markdown
 *  hello,␍
 *  world!
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface Break extends Literal {
  /**
   * Whether the line ending is associated with a blank line.
   */
  blank?: boolean | null | undefined

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode BreakData}
   *
   * @override
   */
  data?: BreakData | undefined

  /**
   * Whether the break is a hard line break.
   */
  hard?: boolean | null | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'break'

  /**
   * The serialized break, including any explicit hard break marker.
   *
   * @override
   */
  value: string
}

export type { BreakData, Break as default }
