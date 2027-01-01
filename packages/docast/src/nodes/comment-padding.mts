/**
 * @file Nodes - CommentPadding
 * @module docast/nodes/CommentPadding
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with comment padding.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CommentPaddingData extends Data {}

/**
 * Padding within a comment line prefix.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface CommentPadding extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CommentPaddingData}
   *
   * @override
   */
  data?: CommentPaddingData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'commentPadding'

  /**
   * The serialized padding string.
   *
   * @override
   */
  value: string
}

export type { CommentPaddingData, CommentPadding as default }
