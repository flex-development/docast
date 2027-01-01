/**
 * @file Type Tests - code
 * @module docast/content/tests/unit-d/code
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  CodeValue,
  CommentLinePrefix,
  LinePrefix,
  ListItemIndent
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code.mts'

describe('unit-d:content/code', () => {
  describe('CodeContent', () => {
    it('should equal CodeContentMap[keyof CodeContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.CodeContentMap
      type Expect = TestSubject.CodeContentMap[K]

      // Expect
      expectTypeOf<TestSubject.CodeContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('CodeContentMap', () => {
    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.CodeContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.CodeContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CodeValue>', () => {
      expectTypeOf<TestSubject.CodeContentMap>()
        .toExtend<NodeObject<CodeValue>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.CodeContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.CodeContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.CodeContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })
  })
})
