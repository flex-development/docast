/**
 * @file Type Aliases - ExtensionList
 * @module docast-compiler-types/types/ExtensionList
 */

import type { Extension } from '@flex-development/docast-compiler-types'
import type { List } from '@flex-development/mark/core'

/**
 * A collection containing extensions or extension collections.
 *
 * @see {@linkcode Extension}
 * @see {@linkcode List}
 */
type ExtensionList = List<Extension | List<Extension>>

export type { ExtensionList as default }
