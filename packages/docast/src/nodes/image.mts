/**
 * @file Nodes - Image
 * @module docast/nodes/Image
 */

import type {
  Data,
  Label,
  Parent,
  Resource
} from '@flex-development/docast'

/**
 * Info associated with images.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ImageData extends Data {}

/**
 * A markdown image with an explicit resource.
 *
 * The opening exclamation mark (`!`) is implied by the node type.
 *
 * @example
 *  ```markdown
 *  ![hello](image.png)
 *  ```
 * @example
 *  ```markdown
 *  ![hello *world*](<image.png> "title")
 *  ```
 * @example
 *  ```markdown
 *  ![](image.png)
 *  ```
 * @example
 *  ```markdown
 *  ![hello]()
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Image extends Parent {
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
   * @see {@linkcode ImageData}
   *
   * @override
   */
  data?: ImageData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'image'
}

export type { Image as default, ImageData }
