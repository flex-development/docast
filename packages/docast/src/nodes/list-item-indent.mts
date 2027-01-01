/**
 * @file Nodes - ListItemIndent
 * @module docast/nodes/ListItemIndent
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with list item indentation.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ListItemIndentData extends Data {}

/**
 * The indentation used to continue
 * the content of a markdown list item on a subsequent line.
 *
 * The value retains the original whitespace,
 * rather than its expanded column width.
 *
 * @example
 *  ```markdown
 *  - first line
 *    second line
 *  ```
 * @example
 *  ```markdown
 *  10. first line
 *      second line
 *  ```
 * @example
 *  ```markdown
 *  - item
 *
 *    second paragraph
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface ListItemIndent extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ListItemIndentData}
   *
   * @override
   */
  data?: ListItemIndentData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'listItemIndent'

  /**
   * The serialized list item indentation.
   *
   * @override
   */
  value: string
}

export type { ListItemIndent as default, ListItemIndentData }
