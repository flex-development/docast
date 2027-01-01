/**
 * @file Nodes - ImageReference
 * @module docast/nodes/ImageReference
 */

import type {
  Data,
  Label,
  Parent,
  Reference
} from '@flex-development/docast'

/**
 * Info associated with image references.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ImageReferenceData extends Data {}

/**
 * A markdown image associated with a link reference definition.
 *
 * The opening exclamation mark (`!`) is implied by the node type.
 *
 * An image reference may be `collapsed`, `full`, or `shortcut`.\
 * Shortcut references do not contain an explicit reference.
 *
 * @example
 *  ```markdown
 *  ![hello][identifier]
 *
 *  [identifier]: image.png
 *  ```
 * @example
 *  ```markdown
 *  ![hello][]
 *
 *  [hello]: image.png
 *  ```
 * @example
 *  ```markdown
 *  ![hello]
 *
 *  [hello]: image.png
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface ImageReference extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode Label}
   * @see {@linkcode Reference}
   *
   * @override
   */
  children: [Label] | [Label, Reference]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ImageReferenceData}
   *
   * @override
   */
  data?: ImageReferenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'imageReference'
}

export type { ImageReference as default, ImageReferenceData }
