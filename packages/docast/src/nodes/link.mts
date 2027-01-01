/**
 * @file Nodes - Link
 * @module docast/nodes/Link
 */

import type {
  Data,
  Label,
  Parent,
  Resource
} from '@flex-development/docast'

/**
 * Info associated with links.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface LinkData extends Data {}

/**
 * A markdown link with an explicit resource.
 *
 * @example
 *  ```markdown
 *  [hello](https://example.com)
 *  ```
 * @example
 *  ```markdown
 *  [hello *world*](<https://example.com> "title")
 *  ```
 * @example
 *  ```markdown
 *  [![hello](image.png)](https://example.com)
 *  ```
 * @example
 *  ```markdown
 *  [](https://example.com)
 *  ```
 * @example
 *  ```markdown
 *  [hello]()
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Link extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode Label}
   * @see {@linkcode Resource}
   *
   * @override
   */
  children: [Label, Resource]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode LinkData}
   *
   * @override
   */
  data?: LinkData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'link'
}

export type { Link as default, LinkData }
