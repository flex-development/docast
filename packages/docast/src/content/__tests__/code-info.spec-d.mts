/**
 * @file Type Tests - codeInfo
 * @module docast/content/tests/unit-d/codeInfo
 */

import type NodeObject from '#tests/types/node-object'
import type { StringContentMap, Text } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code-info.mts'

describe('unit-d:content/codeInfo', () => {
  describe('CodeInfoContent', () => {
    it('should equal CodeInfoContentMap[keyof CodeInfoContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.CodeInfoContentMap
      type Expect = TestSubject.CodeInfoContentMap[K]

      // Expect
      expectTypeOf<TestSubject.CodeInfoContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('CodeInfoContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.CodeInfoContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.CodeInfoContentMap>()
        .toExtend<NodeObject<Text>>()
    })
  })
})
