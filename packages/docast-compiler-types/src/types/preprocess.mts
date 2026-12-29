/**
 * @file Type Aliases - Preprocess
 * @module docast-compiler-types/types/Preprocess
 */

import type { Root } from '@flex-development/docast'
import type { CompileContext } from '@flex-development/docast-compiler-types'
import type { Event } from '@flex-development/docmark-util-types'

/**
 * Prepare `events` and the initial `tree` before handling events.
 *
 * This hook can inspect or mutate `events`, initialize compiler data,
 * or manipulate the initial `tree` before event handlers run.
 *
 * @see {@linkcode CompileContext}
 * @see {@linkcode Event}
 * @see {@linkcode Root}
 *
 * @this {CompileContext}
 *
 * @param {Event[]} events
 *  The current list of events
 * @param {Root} tree
 *  The current syntax tree
 * @return {null | undefined | void}
 *  Nothing
 */
type Preprocess = (
  this: CompileContext,
  events: Event[],
  tree: Root
) => null | undefined | void

export type { Preprocess as default }
