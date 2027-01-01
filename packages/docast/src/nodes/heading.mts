/**
 * @file Nodes - Heading
 * @module docast/nodes/Heading
 */

import type {
  Data,
  HeadingContent,
  HeadingLine,
  HeadingSequence,
  Parent,
  Whitespace
} from '@flex-development/docast'

/**
 * Info associated with headings.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface HeadingData extends Data {}

/**
 * An ATX or setext markdown heading.
 *
 * An ATX heading begins with a heading sequence
 * and may have a closing sequence.\
 * A setext heading ends with a heading line.\
 * The depth and syntax style are derivable from these children.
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
 *  #
 *  ```
 * @example
 *  ```markdown
 *  Heading
 *  ===
 *  ```
 * @example
 *  ```markdown
 *  Two
 *  lines
 *  ---
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Heading extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode HeadingContent}
   * @see {@linkcode HeadingLine}
   * @see {@linkcode HeadingSequence}
   * @see {@linkcode Whitespace}
   *
   * @override
   */
  children:
    | [HeadingSequence, ...HeadingContent[], HeadingSequence, Whitespace]
    | [HeadingSequence, ...HeadingContent[], HeadingSequence]
    | [HeadingSequence, ...HeadingContent[]]
    | [...HeadingContent[], HeadingLine]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode HeadingData}
   *
   * @override
   */
  data?: HeadingData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'heading'
}

export type { Heading as default, HeadingData }
