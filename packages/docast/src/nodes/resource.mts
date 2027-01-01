/**
 * @file Nodes - Resource
 * @module docast/nodes/Resource
 */

import type {
  Data,
  Parent,
  ResourceContent
} from '@flex-development/docast'

/**
 * Info associated with resources.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ResourceData extends Data {}

/**
 * An explicit link or image resource.
 *
 * Resource content is enclosed by parentheses (`(` and `)`).\
 * The parentheses are implied by the node type.
 *
 * A resource may contain a destination, an optional title, and whitespace.\
 * A resource may also be empty.
 *
 * @example
 *  ```markdown
 *  (image.png)
 *  ```
 * @example
 *  ```markdown
 *  (<image.png> "title")
 *  ```
 * @example
 *  ```markdown
 *  ( image.png 'title' )
 *  ```
 * @example
 *  ```markdown
 *  (image.png
 *    "title")
 *  ```
 * @example
 *  ```markdown
 *  (<>)
 *  ```
 * @example
 *  ```markdown
 *  ()
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Resource extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode ResourceContent}
   *
   * @override
   */
  children: ResourceContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ResourceData}
   *
   * @override
   */
  data?: ResourceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'resource'
}

export type { Resource as default, ResourceData }
