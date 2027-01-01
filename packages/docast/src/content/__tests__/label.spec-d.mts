/**
 * @file Type Tests - label
 * @module docast/content/tests/unit-d/label
 */

import type { PhrasingContentMap } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../label.mts'

describe('unit-d:content/label', () => {
  describe('LabelContent', () => {
    it('should equal LabelContentMap[keyof LabelContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.LabelContentMap
      type Expect = TestSubject.LabelContentMap[K]

      // Expect
      expectTypeOf<TestSubject.LabelContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('LabelContentMap', () => {
    it('should extend PhrasingContentMap', () => {
      expectTypeOf<TestSubject.LabelContentMap>()
        .toExtend<PhrasingContentMap>()
    })
  })
})
