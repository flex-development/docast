/**
 * @file Nodes - DefinitionDestination
 * @module docast/nodes/DefinitionDestination
 */

import type {
  Data,
  DefinitionDestinationContent,
  DestinationMarker,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with definition destinations.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DefinitionDestinationData extends Data {}

/**
 * The destination of a markdown link reference definition.
 *
 * A literal destination is enclosed by angle brackets (`<` and `>`)
 * and may contain whitespace or be empty.\
 * A raw destination has no enclosing markers.\
 * Children retain the unnormalized destination, including character escapes
 * and references.
 *
 * @example
 *  ```markdown
 *  [example]: https://example.com
 *  ```
 * @example
 *  ```markdown
 *  [example]: <https://example.com/a b>
 *  ```
 * @example
 *  ```markdown
 *  [example]: <>
 *  ```
 * @example
 *  ```markdown
 *  [example]: a(b)
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface DefinitionDestination extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode DefinitionDestinationContent}
   * @see {@linkcode DestinationMarker}
   *
   * @override
   */
  children:
    | [DestinationMarker, ...DefinitionDestinationContent[], DestinationMarker]
    | DefinitionDestinationContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DefinitionDestinationData}
   *
   * @override
   */
  data?: DefinitionDestinationData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'definitionDestination'
}

export type { DefinitionDestination as default, DefinitionDestinationData }
