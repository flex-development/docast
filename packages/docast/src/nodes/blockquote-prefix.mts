/**
 * @file Nodes - BlockquotePrefix
 * @module docast/nodes/BlockquotePrefix
 */

import type { Data, Parent, Whitespace } from '@flex-development/docast'

/**
 * Info associated with blockquote prefixes.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface BlockquotePrefixData extends Data {}

/**
 * A markdown blockquote line prefix.
 *
 * A blockquote line prefix contains a marker (`>`) and may include whitespace.
 *
 * The blockquote marker is implied by the node type.\
 * Optional padding following the marker is represented by a whitespace child.
 * Leading indentation before the marker is handled separately.
 *
 * @example
 *  ```markdown
 *  >quoted text
 *  ```
 * @example
 *  ```markdown
 *  > quoted text
 *  ```
 * @example
 *  ```markdown
 *  >	quoted text
 *  ```
 * @example
 *  ```markdown
 *  >
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface BlockquotePrefix extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode Whitespace}
   *
   * @override
   */
  children: [] | [Whitespace]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode BlockquotePrefixData}
   *
   * @override
   */
  data?: BlockquotePrefixData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'blockquotePrefix'
}

export type { BlockquotePrefixData, BlockquotePrefix as default }
