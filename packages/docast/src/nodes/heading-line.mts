/**
 * @file Nodes - HeadingLine
 * @module docast/nodes/HeadingLine
 */

import type {
  Data,
  HeadingLineContent,
  HeadingSequence,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with setext heading lines.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface HeadingLineData extends Data {}

/**
 * The underline of a markdown setext heading.
 *
 * An equals-sign sequence denotes a first-level heading;
 * a hyphen sequence denotes a second-level heading.\
 * Trailing whitespace is retained.
 * Indentation preceding the sequence is represented separately.
 *
 * @example
 *  ```markdown
 *  Heading
 *  ===
 *  ```
 * @example
 *  ```markdown
 *  Heading
 *  ---
 *  ```
 * @example
 *  ```markdown
 *  Two
 *  lines
 *    =====
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface HeadingLine extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode HeadingLineContent}
   * @see {@linkcode HeadingSequence}
   *
   * @override
   */
  children: [HeadingSequence, ...HeadingLineContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode HeadingLineData}
   *
   * @override
   */
  data?: HeadingLineData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'headingLine'
}

export type { HeadingLine as default, HeadingLineData }
