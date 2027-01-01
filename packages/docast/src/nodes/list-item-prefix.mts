/**
 * @file Nodes - ListItemPrefix
 * @module docast/nodes/ListItemPrefix
 */

import type {
  Data,
  ListItemMarker,
  Parent,
  Whitespace
} from '@flex-development/docast'

/**
 * Info associated with list item prefixes.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ListItemPrefixData extends Data {}

/**
 * The beginning of a markdown list item,
 * including the marker and any following padding that is part of the prefix.
 *
 * Indentation preceding the marker is represented separately.
 *
 * @example
 *  ```markdown
 *  - item
 *  ```
 * @example
 *  ```markdown
 *  +  item
 *  ```
 * @example
 *  ```markdown
 *  003) item
 *  ```
 * @example
 *  ```markdown
 *  -
 *  ```
 * @example
 *  ```markdown
 *  -	item
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface ListItemPrefix extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode ListItemMarker}
   * @see {@linkcode Whitespace}
   *
   * @override
   */
  children: [ListItemMarker, ...Whitespace[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ListItemPrefixData}
   *
   * @override
   */
  data?: ListItemPrefixData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'listItemPrefix'
}

export type { ListItemPrefix as default, ListItemPrefixData }
