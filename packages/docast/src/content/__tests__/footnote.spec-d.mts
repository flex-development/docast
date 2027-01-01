/**
 * @file Type Tests - footnote
 * @module docast/content/tests/unit-d/footnote
 */

import type NodeObject from '#tests/types/node-object'
import type { StringContentMap, Text } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../footnote.mts'

describe('unit-d:content/footnote', () => {
  describe('FootnoteContent', () => {
    it('should equal FootnoteContentMap[keyof FootnoteContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.FootnoteContentMap
      type Expect = TestSubject.FootnoteContentMap[K]

      // Expect
      expectTypeOf<TestSubject.FootnoteContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('FootnoteContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.FootnoteContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.FootnoteContentMap>()
        .toExtend<NodeObject<Text>>()
    })
  })
})
