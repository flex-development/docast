/**
 * @file Type Tests - string
 * @module docast/content/tests/unit-d/string
 */

import type NodeObject from '#tests/types/node-object'
import type {
  CharacterEscape,
  CharacterReference,
  HexEscape,
  NulEscape,
  UnicodeEscape
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../string.mts'

describe('unit-d:content/string', () => {
  describe('StringContent', () => {
    it('should equal StringContentMap[keyof StringContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.StringContentMap
      type Expect = TestSubject.StringContentMap[K]

      // Expect
      expectTypeOf<TestSubject.StringContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('StringContentMap', () => {
    it('should match NodeObject<CharacterEscape>', () => {
      expectTypeOf<TestSubject.StringContentMap>()
        .toExtend<NodeObject<CharacterEscape>>()
    })

    it('should match NodeObject<CharacterReference>', () => {
      expectTypeOf<TestSubject.StringContentMap>()
        .toExtend<NodeObject<CharacterReference>>()
    })

    it('should match NodeObject<HexEscape>', () => {
      expectTypeOf<TestSubject.StringContentMap>()
        .toExtend<NodeObject<HexEscape>>()
    })

    it('should match NodeObject<NulEscape>', () => {
      expectTypeOf<TestSubject.StringContentMap>()
        .toExtend<NodeObject<NulEscape>>()
    })

    it('should match NodeObject<UnicodeEscape>', () => {
      expectTypeOf<TestSubject.StringContentMap>()
        .toExtend<NodeObject<UnicodeEscape>>()
    })
  })
})
