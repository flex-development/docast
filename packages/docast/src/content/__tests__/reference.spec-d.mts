/**
 * @file Type Tests - reference
 * @module docast/content/tests/unit-d/reference
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../reference.mts'

describe('unit-d:content/reference', () => {
  describe('ReferenceContent', () => {
    it('should equal ReferenceContentMap[keyof ReferenceContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ReferenceContentMap
      type Expect = TestSubject.ReferenceContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ReferenceContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('ReferenceContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.ReferenceContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
