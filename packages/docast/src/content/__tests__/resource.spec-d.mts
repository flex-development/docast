/**
 * @file Type Tests - resource
 * @module docast/content/tests/unit-d/resource
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  ResourceDestination,
  ResourceTitle,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../resource.mts'

describe('unit-d:content/resource', () => {
  describe('ResourceContent', () => {
    it('should equal ResourceContentMap[keyof ResourceContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ResourceContentMap
      type Expect = TestSubject.ResourceContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ResourceContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('ResourceContentMap', () => {
    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<ResourceDestination>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<ResourceDestination>>()
    })

    it('should match NodeObject<ResourceTitle>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<ResourceTitle>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.ResourceContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
