/**
 * @file Type Aliases - CreateExtensions
 * @module docast-compiler-types/types/CreateExtensions
 */

import type {
  Buffer,
  Closer,
  Extension,
  ExtensionList,
  Opener
} from '@flex-development/docast-compiler-types'

/**
 * Create a compilation extension or a collection of compilation extensions.
 *
 * @see {@linkcode Buffer}
 * @see {@linkcode Closer}
 * @see {@linkcode Extension}
 * @see {@linkcode ExtensionList}
 * @see {@linkcode Opener}
 *
 * @this {void}
 *
 * @param {Opener} opener
 *  Create an `enter` event handler
 * @param {Closer} closer
 *  Create an `exit` event handler
 * @param {Buffer} buffer
 *  Start capturing output into a `fragment`
 * @return {Extension | ExtensionList}
 *  The extension, or the collection of extensions
 */
type CreateExtensions = (
  this: void,
  opener: Opener,
  closer: Closer,
  buffer: Buffer
) => Extension | ExtensionList

export type { CreateExtensions as default }
