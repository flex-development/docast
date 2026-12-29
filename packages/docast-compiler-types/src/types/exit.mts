/**
 * @file Type Aliases - Exit
 * @module docast-compiler-types/types/Exit
 */

import type {
  CompileContext,
  OnExitError
} from '@flex-development/docast-compiler-types'
import type { Token } from '@flex-development/docmark-util-types'

/**
 * Exit a node.
 *
 * @see {@linkcode CompileContext}
 * @see {@linkcode OnExitError}
 * @see {@linkcode Token}
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The token associated with the node
 * @param {OnExitError | null | undefined} [onError]
 *  Handle the case where another token is still open when exiting `token`
 * @return {undefined}
 */
type Exit = (
  this: CompileContext,
  token: Token,
  onError?: OnExitError | null | undefined
) => undefined

export type { Exit as default }
