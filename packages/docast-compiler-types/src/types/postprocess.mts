/**
 * @file Type Aliases - Postprocess
 * @module docast-compiler-types/types/Postprocess
 */

import type { Root } from '@flex-development/docast'
import type {
  CompileContext,
  Transform
} from '@flex-development/docast-compiler-types'
import type { Event } from '@flex-development/docmark-util-types'

/**
 * Handle the syntax `tree` after handling events,
 * but before {@linkcode Transform}s are applied.
 *
 * This hook can inspect or manipulate `tree` and `events`, as well as access
 * data tracked during compilation.
 *
 * @see {@linkcode CompileContext}
 * @see {@linkcode Event}
 * @see {@linkcode Tree}
 *
 * @this {CompileContext}
 *
 * @param {Root} tree
 *  The syntax tree
 * @param {Event[]} events
 *  The list of events
 * @return {null | undefined | void}
 *  Nothing
 */
type Postprocess = (
  this: CompileContext,
  tree: Root,
  events: Event[]
) => null | undefined | void

export type { Postprocess as default }
