/**
 * @file Type Aliases - StackedToken
 * @module docast-compiler-types/types/StackedToken
 */

import type { OnEnterError } from '@flex-development/docast-compiler-types'
import type { Token } from '@flex-development/docmark-util-types'

/**
 * Tuple where the first value is an open {@linkcode Token}, and the final value
 * is an optional error handler to use if the token isn't closed properly.
 *
 * @see {@linkcode OnEnterError}
 */
type StackedToken = [token: Token, handler: OnEnterError | null | undefined]

export type { StackedToken as default }
