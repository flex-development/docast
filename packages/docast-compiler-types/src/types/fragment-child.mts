/**
 * @file Type Aliases - FragmentChild
 * @module docast-compiler-types/types/FragmentChild
 */

import type {
  Fragment,
  FragmentChildMap
} from '@flex-development/docast-compiler-types'

/**
 * Union of registered {@linkcode Fragment} child nodes,
 * or `never` if none are registered.
 *
 * To register custom child nodes, augment {@linkcode FragmentChildMap}.\
 * They will be added to this union automatically.
 */
type FragmentChild = FragmentChildMap[keyof FragmentChildMap]

export type { FragmentChild as default }
