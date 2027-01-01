/**
 * @file Nodes - CodeMeta
 * @module docast/nodes/CodeMeta
 */

import type {
  CodeMetaContent,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with code fence meta strings.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CodeMetaData extends Data {}

/**
 * The meta string of an opening fenced code block, following the info string.
 *
 * The children retain the original spelling of the meta string,
 * including internal whitespace.\
 * Separating whitespace is represented outside the node.
 *
 * @example
 *  ````markdown
 *  ```ts title="example.ts"
 *  const x = 1
 *  ```
 *  ````
 * @example
 *  ```markdown
 *  ~~~js linenos highlight=2
 *  ~~~
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface CodeMeta extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode CodeMetaContent}
   *
   * @override
   */
  children: [CodeMetaContent, ...CodeMetaContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CodeMetaData}
   *
   * @override
   */
  data?: CodeMetaData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'codeMeta'
}

export type { CodeMetaData, CodeMeta as default }
