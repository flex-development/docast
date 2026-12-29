/**
 * @file Type Aliases - Compile
 * @module docast-compiler-types/types/Compile
 */

import type { Root } from '@flex-development/docast'
import type { Event } from '@flex-development/docmark-util-types'

/**
 * Turn parser events into a syntax tree.
 *
 * @see {@linkcode Event}
 * @see {@linkcode Root}
 *
 * @this {void}
 *
 * @param {Event[] | null | undefined} [events]
 *  The list of events
 * @return {Root}
 *  The syntax tree
 */
type Compile = (this: void, events?: Event[] | null | undefined) => Root

export type { Compile as default }
