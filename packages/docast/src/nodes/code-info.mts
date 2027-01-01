/**
 * @file Nodes - CodeInfo
 * @module docast/nodes/CodeInfo
 */

import type {
  CodeInfoContent,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with code fence info strings.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CodeInfoData extends Data {}

/**
 * The info string of an opening fenced code block.
 *
 * Unlike a normalized language name, its children retain the source spelling,
 * including character escapes and references.\
 * Whitespace separating the info string from the fence or meta string
 * is represented outside the node.
 *
 * @example
 *  ````markdown
 *  ```ts
 *  const x = 1
 *  ```
 *  ````
 * @example
 *  ```markdown
 *  ~~~java&#115;cript
 *  ~~~
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface CodeInfo extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode CodeInfoContent}
   *
   * @override
   */
  children: [CodeInfoContent, ...CodeInfoContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CodeInfoData}
   *
   * @override
   */
  data?: CodeInfoData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'codeInfo'
}

export type { CodeInfoData, CodeInfo as default }
