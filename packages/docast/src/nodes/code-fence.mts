/**
 * @file Nodes - CodeFence
 * @module docast/nodes/CodeFence
 */

import type {
  CodeFenceContent,
  CodeFenceSequence,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with code fences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CodeFenceData extends Data {}

/**
 * An opening or closing fence of a fenced code block.
 *
 * An opening fence may include an info string and a meta string.\
 * A closing fence has no info or meta string.\
 * Whitespace after the sequence and between strings is retained.\
 * Indentation preceding the fence is represented separately.
 *
 * @example
 *  ````markdown
 *  ```
 *  ```
 *  ````
 * @example
 *  ```markdown
 *  ~~~ ts
 *  ~~~
 *  ```
 * @example
 *  `````markdown
 *  ```ts title="example.ts"
 *  ````
 *  `````
 * @example
 *  ````markdown
 *  ```ts
 *  const x = 1
 *  ````
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface CodeFence extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode CodeFenceContent}
   * @see {@linkcode CodeFenceSequence}
   *
   * @override
   */
  children:
    | [CodeFenceSequence, CodeFenceContent, ...CodeFenceContent[]]
    | [CodeFenceSequence]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CodeFenceData}
   *
   * @override
   */
  data?: CodeFenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'codeFence'
}

export type { CodeFenceData, CodeFence as default }
