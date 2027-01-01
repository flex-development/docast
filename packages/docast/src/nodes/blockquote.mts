/**
 * @file Nodes - Blockquote
 * @module docast/nodes/Blockquote
 */

import type {
  BlockquoteContent,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with blockquotes.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface BlockquoteData extends Data {}

/**
 * A markdown blockquote.
 *
 * Explicit blockquote prefixes are retained.
 *
 * @example
 *  ```markdown
 *  > quoted text
 *  ```
 * @example
 *  ```markdown
 *  > first line
 *  > second line
 *  ```
 * @example
 *  ```markdown
 *  > first line
 *  lazy continuation
 *  ```
 * @example
 *  ```markdown
 *  > > nested quote
 *  ```
 * @example
 *  ```markdown
 *  >
 *  > another paragraph
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Blockquote extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode BlockquoteContent}
   *
   * @override
   */
  children: BlockquoteContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode BlockquoteData}
   *
   * @override
   */
  data?: BlockquoteData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'blockquote'
}

export type { BlockquoteData, Blockquote as default }
