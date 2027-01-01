/**
 * @file Nodes - Text
 * @module docast/nodes/Text
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with text.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface TextData extends Data {}

/**
 * Markdown text.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface Text extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode TextData}
   *
   * @override
   */
  data?: TextData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'text'

  /**
   * The serialized text.
   *
   * @override
   */
  value: string
}

export type { Text as default, TextData }
