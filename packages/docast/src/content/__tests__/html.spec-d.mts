/**
 * @file Type Tests - html
 * @module docast/content/tests/unit-d/html
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  Comment,
  CommentLinePrefix,
  HtmlValue,
  LinePrefix,
  ListItemIndent,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../html.mts'

describe('unit-d:content/html', () => {
  describe('HtmlContent', () => {
    it('should equal HtmlContentMap[keyof HtmlContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.HtmlContentMap
      type Expect = TestSubject.HtmlContentMap[K]

      // Expect
      expectTypeOf<TestSubject.HtmlContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('HtmlContentMap', () => {
    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<Comment>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<Comment>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<HtmlValue>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<HtmlValue>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.HtmlContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
