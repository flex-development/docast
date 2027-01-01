/**
 * @file Type Tests - typeMetadata
 * @module docast/content/tests/unit-d/typeMetadata
 */

import type NodeObject from '#tests/types/node-object'
import type {
  Break,
  CommentLinePrefix,
  TypeExpressionMap,
  TypeExpressionValue,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../type-metadata.mts'

describe('unit-d:content/typeMetadata', () => {
  describe('TypeMetadataContent', () => {
    it('should equal TypeMetadataContentMap[keyof TypeMetadataContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.TypeMetadataContentMap
      type Expect = TestSubject.TypeMetadataContentMap[K]

      // Expect
      expectTypeOf<TestSubject.TypeMetadataContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('TypeMetadataContentMap', () => {
    it('should extend TypeExpressionMap', () => {
      expectTypeOf<TestSubject.TypeMetadataContentMap>()
        .toExtend<TypeExpressionMap>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.TypeMetadataContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.TypeMetadataContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<TypeExpressionValue>', () => {
      expectTypeOf<TestSubject.TypeMetadataContentMap>()
        .toExtend<NodeObject<TypeExpressionValue>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.TypeMetadataContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
