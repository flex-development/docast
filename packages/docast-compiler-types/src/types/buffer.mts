/**
 * @file Type Aliases - Buffer
 * @module docast-compiler-types/types/Buffer
 */

import type {
  CompileContext,
  Resume
} from '@flex-development/docast-compiler-types'

/**
 * Start capturing output into a temporary node.
 *
 * Captured nodes can later be serialized with {@linkcode Resume}.
 *
 * @see {@linkcode CompileContext}
 *
 * @this {CompileContext}
 *
 * @return {undefined}
 */
type Buffer = (this: CompileContext) => undefined

export type { Buffer as default }
