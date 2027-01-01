/**
 * @file Type Tests - codeMeta
 * @module docast/content/tests/unit-d/codeMeta
 */

import type NodeObject from '#tests/types/node-object'
import type {
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code-meta.mts'

describe('unit-d:content/codeMeta', () => {
  describe('CodeMetaContent', () => {
    it('should equal CodeMetaContentMap[keyof CodeMetaContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.CodeMetaContentMap
      type Expect = TestSubject.CodeMetaContentMap[K]

      // Expect
      expectTypeOf<TestSubject.CodeMetaContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('CodeMetaContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.CodeMetaContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.CodeMetaContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.CodeMetaContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
