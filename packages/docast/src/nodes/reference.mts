/**
 * @file Nodes - Reference
 * @module docast/nodes/Reference
 */

import type {
  Data,
  Parent,
  ReferenceContent
} from '@flex-development/docast'

/**
 * Info associated with references.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ReferenceData extends Data {}

/**
 * An explicit reference to a link reference definition.
 *
 * Reference content is enclosed by square brackets (`[` and `]`).\
 * The brackets are implied by the node type.
 *
 * A full reference explicitly identifies a definition.\
 * A collapsed reference contains no content, indicating that the associated
 * label identifies the definition.
 *
 * @example
 *  ```markdown
 *  [identifier]
 *  ```
 * @example
 *  ```markdown
 *  [hello world]
 *  ```
 * @example
 *  ```markdown
 *  [hello
 *  world]
 *  ```
 * @example
 *  ```markdown
 *  []
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Reference extends Parent {
  /**
   * The list of children.
   *
   * An empty list of children represents a collapsed reference.
   *
   * @see {@linkcode ReferenceContent}
   *
   * @override
   */
  children: ReferenceContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ReferenceData}
   *
   * @override
   */
  data?: ReferenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'reference'
}

export type { Reference as default, ReferenceData }
