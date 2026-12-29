/**
 * @file Interfaces - Extension
 * @module docast-compiler-types/interfaces/Extension
 */

import type {
  Handle,
  Handles,
  Node,
  Postprocess,
  Preprocess,
  Transform
} from '@flex-development/docast-compiler-types'
import type { Event, TokenType } from '@flex-development/docmark-util-types'
import type { List } from '@flex-development/mark/core'

/**
 * An event compilation extension.
 *
 * Compilation extensions define event handlers, listeners, processing hooks,
 * and transforms that customize compilation behavior.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/docast-compiler-types' {
 *    interface Extension {
 *      canContainWhitespace?: Node['type'][] | null | undefined
 *    }
 *  }
 */
interface Extension {
  /**
   * The listener, or listeners, to call after an {@linkcode enter} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  afterEnter?: Handle | List<Handle> | null | undefined

  /**
   * The listener, or listeners, to call after an {@linkcode exit} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  afterExit?: Handle | List<Handle> | null | undefined

  /**
   * The listener, or listeners, to call before an {@linkcode enter} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  beforeEnter?: Handle | List<Handle> | null | undefined

  /**
   * The listener, or listeners, to call before an {@linkcode exit} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  beforeExit?: Handle | List<Handle> | null | undefined

  /**
   * The list of node types that can contain line endings.
   *
   * @see {@linkcode Node}
   * @see {@linkcode List}
   */
  canContainEols?: List<Node['type']> | null | undefined

  /**
   * Record, where each key is a {@linkcode TokenType}
   * and each value is the {@linkcode Handle} to call when entering a token.
   *
   * @see {@linkcode Handles}
   */
  enter?: Handles | null | undefined

  /**
   * Record, where each key is a {@linkcode TokenType}
   * and each value is the {@linkcode Handle} to call when exiting a token.
   *
   * @see {@linkcode Handles}
   */
  exit?: Handles | null | undefined

  /**
   * The hook, or hooks, to call after handling {@linkcode Event}s,
   * but before {@linkcode transforms} are applied.
   *
   * @see {@linkcode List}
   * @see {@linkcode Postprocess}
   */
  postprocess?: Postprocess | List<Postprocess> | null | undefined

  /**
   * The hook, or hooks, to call before handling {@linkcode Event}s.
   *
   * @see {@linkcode List}
   * @see {@linkcode Preprocess}
   */
  preprocess?: Preprocess | List<Preprocess> | null | undefined

  /**
   * The transform, or transforms, to apply to the syntax tree.
   *
   * @see {@linkcode List}
   * @see {@linkcode Transform}
   *
   * @override
   */
  transforms?: List<Transform> | Transform | null | undefined
}

export type { Extension as default }
