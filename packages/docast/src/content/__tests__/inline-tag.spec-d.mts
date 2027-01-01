/**
 * @file Type Tests - inlineTag
 * @module docast/content/tests/unit-d/inlineTag
 */

import type NodeObject from '#tests/types/node-object'
import type {
  Identifier,
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../inline-tag.mts'

describe('unit-d:content/inlineTag', () => {
  describe('InlineTagContent', () => {
    it('should equal InlineTagContentMap[keyof InlineTagContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.InlineTagContentMap
      type Expect = TestSubject.InlineTagContentMap[K]

      // Expect
      expectTypeOf<TestSubject.InlineTagContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('InlineTagContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.InlineTagContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Identifier>', () => {
      expectTypeOf<TestSubject.InlineTagContentMap>()
        .toExtend<NodeObject<Identifier>>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.InlineTagContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.InlineTagContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
