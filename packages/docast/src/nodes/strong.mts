/**
 * @file Nodes - Strong
 * @module docast/nodes/Strong
 */

import type {
  Data,
  Parent,
  PhrasingContent,
  StrongSequence
} from '@flex-development/docast'

/**
 * Info associated with strong emphasis.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface StrongData extends Data {}

/**
 * A markdown strong emphasis.
 *
 * The opening and closing delimiter sequences are retained.\
 * The children between them are phrasing content.
 *
 * @example
 *  ```markdown
 *  **example**
 *  ```
 * @example
 *  ```markdown
 *  __example__
 *  ```
 * @example
 *  ```markdown
 *  **one *two* three**
 *  ```
 * @example
 *  ```markdown
 *  __first
 *  second__
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Strong extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode PhrasingContent}
   * @see {@linkcode StrongSequence}
   *
   * @override
   */
  children: [StrongSequence, ...PhrasingContent[], StrongSequence]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode StrongData}
   *
   * @override
   */
  data?: StrongData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'strong'
}

export type { Strong as default, StrongData }
