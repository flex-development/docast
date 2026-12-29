/**
 * @file Type Aliases - Extensions
 * @module docast-compiler-types/types/Extensions
 */

import type {
  ExtensionPack,
  ExtensionPackList
} from '@flex-development/docast-compiler-types'

/**
 * An extension pack or a collection of extension packs.
 *
 * @see {@linkcode ExtensionPackList}
 * @see {@linkcode ExtensionPack}
 */
type Extensions = ExtensionPack | ExtensionPackList

export type { Extensions as default }
