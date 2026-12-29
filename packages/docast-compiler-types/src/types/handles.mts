/**
 * @file Type Aliases - Handles
 * @module docast-compiler-types/types/Handles
 */

import type { Handle } from '@flex-development/docast-compiler-types'
import type { TokenType } from '@flex-development/docmark-util-types'

/**
 * Record, where each key is a {@linkcode TokenType}
 * and each value is a {@linkcode Handle}.
 *
 * A handler is optional for each token type.\
 * Each handler receives a token of the type corresponding to its key.
 */
type Handles = { [K in TokenType]?: Handle<K> | null | undefined }

export type { Handles as default }
