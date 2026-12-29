/**
 * @file Interfaces - NodeMap
 * @module docast-compiler-types/interfaces/NodeMap
 */

import type {
  CommentCloser,
  CommentContentMap,
  CommentMarker,
  CommentOpener,
  CommentPadding,
  Identifier,
  Root,
  RootContentMap
} from '@flex-development/docast'
import type { Fragment } from '@flex-development/docast-compiler-types'

/**
 * Registry of nodes that can be created during event compilation.
 *
 * The {@linkcode Fragment} node is registered by default.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @see {@linkcode CommentContentMap}
 * @see {@linkcode RootContentMap}
 *
 * @example
 *  declare module '@flex-development/mark/tree' {
 *    interface NodeMap {
 *      tag: docast.Tag
 *    }
 *  }
 *
 * @extends {CommentContentMap}
 * @extends {RootContentMap}
 */
interface NodeMap extends CommentContentMap, RootContentMap {
  commentCloser: CommentCloser
  commentMarker: CommentMarker
  commentOpener: CommentOpener
  commentPadding: CommentPadding
  fragment: Fragment
  identifier: Identifier
  root: Root
}

export type { NodeMap as default }
