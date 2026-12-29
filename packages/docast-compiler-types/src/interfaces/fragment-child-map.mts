/**
 * @file Interfaces - FragmentChildMap
 * @module docast-compiler-types/interfaces/FragmentChildMap
 */

import type { PhrasingContentMap } from '@flex-development/docast'
import type { Fragment } from '@flex-development/docast-compiler-types'

/**
 * Registry of {@linkcode Fragment} child nodes.
 *
 * This interface can be augmented to register custom child nodes.
 *
 * @see {@linkcode PhrasingContentMap}
 *
 * @example
 *  declare module '@flex-development/docast-compiler-types' {
 *    interface FragmentChildMap {
 *      custom: CustomPhrasingContent
 *    }
 *  }
 *
 * @extends {PhrasingContentMap}
 */
interface FragmentChildMap extends PhrasingContentMap {}

export type { FragmentChildMap as default }
