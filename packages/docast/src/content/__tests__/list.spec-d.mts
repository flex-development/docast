/**
 * @file Type Tests - list
 * @module docast/content/tests/unit-d/list
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  ListItem,
  ListItemIndent
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../list.mts'

describe('unit-d:content/list', () => {
  describe('ListContent', () => {
    it('should equal ListContentMap[keyof ListContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ListContentMap
      type Expect = TestSubject.ListContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ListContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('ListContentMap', () => {
    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.ListContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.ListContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.ListContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.ListContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<ListItem>', () => {
      expectTypeOf<TestSubject.ListContentMap>()
        .toExtend<NodeObject<ListItem>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.ListContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })
  })
})
