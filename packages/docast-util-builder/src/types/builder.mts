/**
 * @file Type Aliases - Builder
 * @module docast-util-builder/types/Builder
 */

import type { AnyNode } from '@flex-development/docast'
import type * as ub from '@flex-development/unist-util-builder'
import type { Match, Type } from '@flex-development/unist-util-types'
import type { Node } from 'unist'

/**
 * Construct a union of `docast` node builders.
 *
 * @see {@linkcode AnyNode}
 * @see {@linkcode Match}
 * @see {@linkcode Node}
 * @see {@linkcode Type}
 * @see {@linkcode ub.AnyBuilder}
 * @see {@linkcode ub.Builder}
 * @see {@linkcode ub.BuilderValue}
 *
 * @template {Type} [T=Type<AnyNode>]
 *  The node type
 */
// dprint-ignore-start
type Builder<T extends Type = Type<AnyNode>> = T extends Type<AnyNode>
  ? ub.Builder<Match<AnyNode, T>> extends infer B extends ub.AnyBuilder
    ? B extends ub.BuilderValue
      ? B
      : B extends readonly Node[]
        ? never
        : {
            [K in keyof B]: K extends 'children'
              ? B[K] extends infer U extends readonly Node[]
                ? [...U]
                : never
              : B[K]
          } extends infer H
            ? H | ('children' extends keyof H ? H['children'] : never)
            : never
    : never
  : never
// dprint-ignore-end

export type { Builder as default }
