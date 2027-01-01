/**
 * @file Type Tests - resourceTitle
 * @module docast/content/tests/unit-d/resourceTitle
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
import type * as TestSubject from '../resource-title.mts'

describe('unit-d:content/resourceTitle', () => {
  describe('ResourceTitleContent', () => {
    it('should equal ResourceTitleContentMap[keyof ResourceTitleContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ResourceTitleContentMap
      type Expect = TestSubject.ResourceTitleContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ResourceTitleContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('ResourceTitleContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.ResourceTitleContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
