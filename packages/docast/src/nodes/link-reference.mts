/**
 * @file Nodes - LinkReference
 * @module docast/nodes/LinkReference
 */

import type {
  Data,
  Label,
  Parent,
  Reference
} from '@flex-development/docast'

/**
 * Info associated with link references.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface LinkReferenceData extends Data {}

/**
 * A markdown link associated with a link reference definition.
 *
 * A link reference may be `collapsed`, `full`, or `shortcut`.\
 * Shortcut references do not contain an explicit reference.
 *
 * @example
 *  ```markdown
 *  [hello][identifier]
 *
 *  [identifier]: https://example.com
 *  ```
 * @example
 *  ```markdown
 *  [hello][]
 *
 *  [hello]: https://example.com
 *  ```
 * @example
 *  ```markdown
 *  [hello]
 *
 *  [hello]: https://example.com
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface LinkReference extends Parent {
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
   * @see {@linkcode LinkReferenceData}
   *
   * @override
   */
  data?: LinkReferenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'linkReference'
}

export type { LinkReference as default, LinkReferenceData }
