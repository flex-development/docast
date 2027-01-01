/**
 * @file Nodes - List
 * @module docast/nodes/List
 */

import type {
  Data,
  ListContent,
  ListItem,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with lists.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ListData extends Data {}

/**
 * An ordered or unordered markdown list.
 *
 * Individual item markers retain their ordering style and item numbers.\
 * Blank lines and other layout between items are retained as children.\
 * The initial counter is derivable from the first ordered item marker.
 *
 * @example
 *  ```markdown
 *  - one
 *  - two
 *  ```
 * @example
 *  ```markdown
 *  1. one
 *  2. two
 *  ```
 * @example
 *  ```markdown
 *  003) one
 *  007) two
 *  ```
 * @example
 *  ```markdown
 *  - one
 *
 *  - two
 *  ```
 * @example
 *  ```markdown
 *  - outer
 *    - inner
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface List extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode ListContent}
   * @see {@linkcode ListItem}
   *
   * @override
   */
  children: [ListItem, ...ListContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ListData}
   *
   * @override
   */
  data?: ListData | undefined

  /**
   * Whether one or more items are separated by a blank line.
   */
  spread?: boolean | null | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'list'
}

export type { List as default, ListData }
