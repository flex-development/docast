/**
 * @file Interfaces - CompileContext
 * @module docast-compiler-types/interfaces/CompileContext
 */

import type {
  Buffer,
  Compile,
  CompileData,
  Config,
  Enter,
  Exit,
  Node,
  Resume,
  StackedToken
} from '@flex-development/docast-compiler-types'
import type {
  Event,
  Point,
  SliceSerialize,
  Token
} from '@flex-development/docmark-util-types'

/**
 * The event compilation context.
 *
 * Event compilation consumes the {@linkcode Event}s of a parser to produce a
 * syntax tree.
 *
 * During compilation, event handlers orchestrate {@linkcode Node} creation,
 * {@linkcode enter} nodes onto the {@linkcode stack}, and {@linkcode exit}
 * them later.
 *
 * The compilation {@linkcode config} defines how {@linkcode Token} types map to
 * compilation behavior. It also defines hooks for preprocessing events,
 * postprocessing the syntax tree, and applying transforms.
 *
 * {@linkcode NodeMap} can be augmented to support custom libraries.
 */
interface CompileContext {
  /**
   * Start capturing output into a temporary node.
   *
   * Captured nodes can later be serialized with {@linkcode resume}.
   *
   * @see {@linkcode Buffer}
   */
  buffer: Buffer

  /**
   * Turn parser events into a syntax {@linkcode Tree}.
   *
   * @see {@linkcode Compile}
   */
  compile: Compile

  /**
   * The compilation configuration.
   *
   * @see {@linkcode Config}
   */
  config: Config

  /**
   * The registry of tracked data during compilation.
   *
   * @see {@linkcode CompileData}
   */
  data: CompileData

  /**
   * Enter a node.
   *
   * @see {@linkcode Enter}
   */
  enter: Enter

  /**
   * Exit a node.
   *
   * @see {@linkcode Exit}
   */
  exit: Exit

  /**
   * The point before the first character in the content.
   *
   * @see {@linkcode Point}
   */
  from: Point

  /**
   * Stop {@linkcode buffer}ing and serialize the captured node.
   *
   * @see {@linkcode Resume}
   */
  resume: Resume

  /**
   * Serialize the chunks spanning the specified range.
   *
   * During event handling, this method is provided by the tokenization context
   * associated with the current event.\
   * Before event handling begins, or when there are no events to handle,
   * an empty string is returned.
   *
   * @see {@linkcode SliceSerialize}
   */
  sliceSerialize: SliceSerialize

  /**
   * The node stack.
   *
   * When a node is entered it is pushed onto the stack.\
   * When a node is exited it is removed from the stack.\
   * The compiler uses the stack to track parent-child relationships between
   * nodes.
   *
   * @see {@linkcode Node}
   */
  stack: Node[]

  /**
   * The stack of open tokens and their associated error handlers.
   *
   * @see {@linkcode StackedToken}
   */
  tokenStack: StackedToken[]
}

export type { CompileContext as default }
