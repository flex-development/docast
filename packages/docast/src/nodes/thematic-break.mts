/**
 * @file Nodes - ThematicBreak
 * @module docast/nodes/ThematicBreak
 */

import type {
  Data,
  Parent,
  ThematicBreakContent,
  ThematicBreakSequence
} from '@flex-development/docast'

/**
 * Info associated with thematic breaks.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ThematicBreakData extends Data {}

/**
 * A markdown thematic break.
 *
 * It contains at least three matching asterisks, hyphens, or underscores,
 * optionally separated by whitespace.\
 * Its children preserve the marker runs and intervening whitespace.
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
 *  -  -  -
 *  ```
 * @example
 *  ```markdown
 *  __ __
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface ThematicBreak extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode ThematicBreakContent}
   * @see {@linkcode ThematicBreakSequence}
   *
   * @override
   */
  children: [ThematicBreakSequence, ...ThematicBreakContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ThematicBreakData}
   *
   * @override
   */
  data?: ThematicBreakData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'thematicBreak'
}

export type { ThematicBreak as default, ThematicBreakData }
