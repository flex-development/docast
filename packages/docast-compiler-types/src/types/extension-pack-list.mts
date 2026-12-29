/**
 * @file Type Aliases - ExtensionPackList
 * @module docast-compiler-types/types/ExtensionPackList
 */

import type { ExtensionPack } from '@flex-development/docast-compiler-types'
import type { List } from '@flex-development/mark/core'

/**
 * A collection of extension packs.
 *
 * @see {@linkcode ExtensionPack}
 * @see {@linkcode List}
 */
type ExtensionPackList = List<ExtensionPack>

export type { ExtensionPackList as default }
