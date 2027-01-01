/**
 * @file Nodes - Label
 * @module docast/nodes/Label
 */

import type {
  Data,
  LabelContent,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with labels.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface LabelData extends Data {}

/**
 * A link or image label.
 *
 * Label content is enclosed by square brackets (`[` and `]`).\
 * The brackets are implied by the node type.
 *
 * A label may be empty, span multiple lines, or contain other phrasing content.
 *
 * @example
 *  ```markdown
 *  [hello]
 *  ```
 * @example
 *  ```markdown
 *  [hello *world*]
 *  ```
 * @example
 *  ```markdown
 *  [hello
 *  world]
 *  ```
 * @example
 *  ```markdown
 *  [![hello](image.png)]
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
interface Label extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode LabelContent}
   *
   * @override
   */
  children: LabelContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode LabelData}
   *
   * @override
   */
  data?: LabelData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'label'
}

export type { Label as default, LabelData }
