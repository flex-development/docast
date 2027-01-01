/**
 * @file Type Tests - inlineCode
 * @module docast/content/tests/unit-d/inlineCode
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  InlineCodePadding,
  InlineCodeValue,
  LinePrefix,
  ListItemIndent
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../inline-code.mts'

describe('unit-d:content/inlineCode', () => {
  describe('InlineCodeContent', () => {
    it('should equal InlineCodeContentMap[keyof InlineCodeContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.InlineCodeContentMap
      type Expect = TestSubject.InlineCodeContentMap[K]

      // Expect
      expectTypeOf<TestSubject.InlineCodeContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('InlineCodeContentMap', () => {
    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<InlineCodePadding>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<InlineCodePadding>>()
    })

    it('should match NodeObject<InlineCodeValue>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<InlineCodeValue>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.InlineCodeContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })
  })
})
