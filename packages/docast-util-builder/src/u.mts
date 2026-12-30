/**
 * @file u
 * @module docast-util-builder/u
 */

import type { AnyNode } from '@flex-development/docast'
import type { Builder } from '@flex-development/docast-util-builder'
import * as util from '@flex-development/unist-util-builder'
import type { Match, Type } from '@flex-development/unist-util-types'

/**
 * Build a `docast` node using a child node array, properties object, or value.
 *
 * If `builder` is omitted,
 * a void node (a node with only a `type` field) will be created.
 *
 * > 👉 **Note**: Literals with the value `undefined` must be created using a
 * > properties object, rather than a value.\
 * > Passing `undefined` will create a void node, as explained above.
 *
 * @see {@linkcode AnyNode}
 * @see {@linkcode Builder}
 * @see {@linkcode Match}
 * @see {@linkcode Type}
 *
 * @template {Type<AnyNode>} T
 *  The `docast` node type
 * @template {Match<AnyNode, T>} [U]
 *  The matched node
 *
 * @this {void}
 *
 * @param {T} type
 *  The node type
 * @param {Builder<T> | undefined} [builder]
 *  The node children, properties, or value
 * @return {U}
 *  The new node
 */
function u<
  T extends Type<AnyNode>,
  U extends Match<AnyNode, T> = Match<AnyNode, T>
>(this: void, type: T, builder?: Builder<T> | undefined): U {
  return util.u(type as unknown as Type<U>, builder as util.Builder<U>)
}

export default u
