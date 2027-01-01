/**
 * @file Nodes - CodeValue
 * @module docast/nodes/CodeValue
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with code block values.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CodeValueData extends Data {}

/**
 * A verbatim fragment of the content of a fenced or indented code block.
 *
 * Markdown phrasing syntax is not interpreted within this value.\
 * Structural indentation and line breaks are represented by their own nodes.
 *
 * @example
 *  ````markdown
 *  ```ts
 *  const x = 1
 *  ```
 *  ````
 * @example
 *  ```markdown
 *  ~~~
 *  **literal text**
 *  ~~~
 *  ```
 * @example
 *  ```markdown
 *      const x = 1
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface CodeValue extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CodeValueData}
   *
   * @override
   */
  data?: CodeValueData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'codeValue'

  /**
   * The serialized code content,
   * without fence syntax or separately represented layout.
   *
   * @override
   */
  value: string
}

export type { CodeValueData, CodeValue as default }
