/**
 * @file Nodes - ListItemMarker
 * @module docast/nodes/ListItemMarker
 */

import type {
  Data,
  Literal,
  SerializedListItemMarker
} from '@flex-development/docast'

/**
 * Info associated with list item markers.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ListItemMarkerData extends Data {}

/**
 * The marker of a markdown list item.
 *
 * Unordered markers are asterisks, plus signs, or hyphens.\
 * Ordered markers contain the original decimal digits followed by a period or
 * closing parenthesis.\
 * Leading zeros are preserved.
 *
 * @example
 *  ```markdown
 *  - item
 *  ```
 * @example
 *  ```markdown
 *  + item
 *  ```
 * @example
 *  ```markdown
 *  * item
 *  ```
 * @example
 *  ```markdown
 *  1. item
 *  ```
 * @example
 *  ```markdown
 *  1) item
 *  ```
 * @example
 *  ```markdown
 *  003. item
 *  ```
 * @example
 *  ```markdown
 *  000000001) item
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface ListItemMarker extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ListItemMarkerData}
   *
   * @override
   */
  data?: ListItemMarkerData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'listItemMarker'

  /**
   * The serialized list item marker.
   *
   * @see {@linkcode SerializedListItemMarker}
   *
   * @override
   */
  value: SerializedListItemMarker
}

export type { ListItemMarker as default, ListItemMarkerData }
