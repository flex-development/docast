/**
 * @file Type Tests - CreateNode
 * @module docast-compiler-types/types/tests/unit-d/CreateNode
 */

import type { Comment } from '@flex-development/docast'
import type { Node } from '@flex-development/docast-compiler-types'
import type { Token } from '@flex-development/docmark-util-types'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../create-node.mts'

describe('unit-d:types/CreateNode', () => {
  it('should extend mark.CreateNode', () => {
    expectTypeOf<TestSubject>().toExtend<mark.CreateNode>()
  })

  it('should match [this: void]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<void>()
  })

  describe('parameters', () => {
    it('should be callable with [Token<T>]', () => {
      // Arrange
      type T = 'comment'

      // Expect
      expectTypeOf<TestSubject<Node, T>>()
        .parameters
        .toEqualTypeOf<[Token<T>]>()
    })
  })

  describe('returns', () => {
    it('should return N', () => {
      expectTypeOf<TestSubject<Comment>>().returns.toEqualTypeOf<Comment>()
    })
  })
})
