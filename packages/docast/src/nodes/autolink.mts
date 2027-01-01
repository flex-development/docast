/**
 * @file Nodes - Autolink
 * @module docast/nodes/Autolink
 */

import type {
  AutolinkContent,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with autolinks.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface AutolinkData extends Data {}

/**
 * A markdown autolink.
 *
 * An autolink is an absolute URI or an email address enclosed
 * by angle brackets (`<` and `>`).
 *
 * The enclosing markers are implied by the node type.
 *
 * @example
 *  ```markdown
 *  <https://example.com>
 *  ```
 * @example
 *  ```markdown
 *  <mailto:lex@example.com>
 *  ```
 * @example
 *  ```markdown
 *  <lex@example.com>
 *  ```
 * @example
 *  ```markdown
 *  <custom:identifier>
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Autolink extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode AutolinkContent}
   *
   * @override
   */
  children: [AutolinkContent]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode AutolinkData}
   *
   * @override
   */
  data?: AutolinkData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'autolink'
}

export type { AutolinkData, Autolink as default }
