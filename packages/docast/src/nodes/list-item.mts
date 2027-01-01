/**
 * @file Nodes - ListItem
 * @module docast/nodes/ListItem
 */

import type {
  Data,
  ListItemContent,
  ListItemPrefix,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with list items.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ListItemData extends Data {}

/**
 * An item in a markdown list.
 *
 * The first child is the list item prefix.\
 * Remaining children represent the item body and its layout.
 *
 * @example
 *  ```markdown
 *  - item
 *  ```
 * @example
 *  ```markdown
 *  1. item
 *  ```
 * @example
 *  ```markdown
 *  -
 *  ```
 * @example
 *  ```markdown
 *  - first line
 *    second line
 *  ```
 * @example
 *  ```markdown
 *  - outer
 *    - inner
 *  ```
 * @example
 *  ```markdown
 *  - paragraph
 *
 *    another paragraph
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface ListItem extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode ListItemContent}
   * @see {@linkcode ListItemPrefix}
   *
   * @override
   */
  children: [ListItemPrefix, ...ListItemContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ListItemData}
   *
   * @override
   */
  data?: ListItemData | undefined

  /**
   * Whether the item contains blocks separated by a blank line.
   */
  spread?: boolean | null | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'listItem'
}

export type { ListItem as default, ListItemData }
