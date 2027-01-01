/**
 * @file Nodes - HtmlValue
 * @module docast/nodes/HtmlValue
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with raw HTML content.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface HtmlValueData extends Data {}

/**
 * A verbatim fragment of HTML content.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface HtmlValue extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode HtmlValueData}
   *
   * @override
   */
  data?: HtmlValueData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'htmlValue'

  /**
   * The serialized HTML, without separately represented layout.
   *
   * @override
   */
  value: string
}

export type { HtmlValue as default, HtmlValueData }
