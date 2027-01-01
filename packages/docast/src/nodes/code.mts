/**
 * @file Nodes - Code
 * @module docast/nodes/Code
 */

import type {
  CodeContent,
  CodeFence,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with code blocks.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CodeData extends Data {}

/**
 * A fenced or indented markdown code block.
 *
 * A fenced block retains its opening fence, code content, and closing fence
 * when present.\
 * An indented block has no code fence.\
 * Code content is not parsed as markdown phrasing content.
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
 *  example
 *  ~~~~
 *  ```
 * @example
 *  ```markdown
 *      const x = 1
 *      const y = 2
 *  ```
 * @example
 *  ````markdown
 *  ```ts
 *  const x = 1
 *  ````
 * @example
 *  ````markdown
 *  ```
 *  ```
 *  ````
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Code extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode CodeContent}
   * @see {@linkcode CodeFence}
   *
   * @override
   */
  children:
    | [CodeFence, ...CodeContent[], CodeFence]
    | [CodeFence, ...CodeContent[]]
    | CodeContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CodeData}
   *
   * @override
   */
  data?: CodeData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'code'
}

export type { CodeData, Code as default }
