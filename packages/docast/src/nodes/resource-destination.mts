/**
 * @file Nodes - ResourceDestination
 * @module docast/nodes/ResourceDestination
 */

import type {
  Data,
  DestinationMarker,
  Parent,
  ResourceDestinationContent
} from '@flex-development/docast'

/**
 * Info associated with resource destinations.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ResourceDestinationData extends Data {}

/**
 * The destination of a link or image resource.
 *
 * A resource destination may be raw or literal.
 *
 * A literal destination is enclosed by angle brackets (`<` and `>`)
 * and may contain whitespace or be empty.\
 * A raw destination has no enclosing markers.
 *
 * @example
 *  ```markdown
 *  https://example.com
 *  ```
 * @example
 *  ```markdown
 *  <https://example.com>
 *  ```
 * @example
 *  ```markdown
 *  <my image.png>
 *  ```
 * @example
 *  ```markdown
 *  image(1).png
 *  ```
 * @example
 *  ```markdown
 *  <>
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface ResourceDestination extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode DestinationMarker}
   * @see {@linkcode ResourceDestinationContent}
   *
   * @override
   */
  children:
    | [DestinationMarker, ...ResourceDestinationContent[], DestinationMarker]
    | ResourceDestinationContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ResourceDestinationData}
   *
   * @override
   */
  data?: ResourceDestinationData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'resourceDestination'
}

export type { ResourceDestination as default, ResourceDestinationData }
