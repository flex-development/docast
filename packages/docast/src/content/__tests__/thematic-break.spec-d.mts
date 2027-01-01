/**
 * @file Type Tests - thematicBreak
 * @module docast/content/tests/unit-d/thematicBreak
 */

import type NodeObject from '#tests/types/node-object'
import type {
  ThematicBreakSequence,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../thematic-break.mts'

describe('unit-d:content/thematicBreak', () => {
  describe('ThematicBreakContent', () => {
    it('should equal ThematicBreakContentMap[keyof ThematicBreakContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ThematicBreakContentMap
      type Expect = TestSubject.ThematicBreakContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ThematicBreakContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('ThematicBreakContentMap', () => {
    it('should match NodeObject<ThematicBreakSequence>', () => {
      expectTypeOf<TestSubject.ThematicBreakContentMap>()
        .toExtend<NodeObject<ThematicBreakSequence>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.ThematicBreakContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
