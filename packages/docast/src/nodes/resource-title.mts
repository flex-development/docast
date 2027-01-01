/**
 * @file Nodes - ResourceTitle
 * @module docast/nodes/ResourceTitle
 */

import type {
  Data,
  Parent,
  ResourceTitleContent,
  ResourceTitleMarker
} from '@flex-development/docast'

/**
 * Info associated with resource titles.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ResourceTitleData extends Data {}

/**
 * The title of a link or image resource.
 *
 * A resource title is enclosed by double quotes (`"`), single quotes (`'`),
 * or parentheses (`(` and `)`).
 *
 * A resource title may be empty or span multiple lines.
 *
 * @example
 *  ```markdown
 *  "hello world"
 *  ```
 * @example
 *  ```markdown
 *  'hello world'
 *  ```
 * @example
 *  ```markdown
 *  (hello world)
 *  ```
 * @example
 *  ```markdown
 *  "hello
 *  world"
 *  ```
 * @example
 *  ```markdown
 *  ""
 *  ```
 * @example
 *  ```markdown
 *  ''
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
interface ResourceTitle extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode ResourceTitleContent}
   * @see {@linkcode ResourceTitleMarker}
   *
   * @override
   */
  children: [
    ResourceTitleMarker,
    ...ResourceTitleContent[],
    ResourceTitleMarker
  ]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ResourceTitleData}
   *
   * @override
   */
  data?: ResourceTitleData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'resourceTitle'
}

export type { ResourceTitle as default, ResourceTitleData }
