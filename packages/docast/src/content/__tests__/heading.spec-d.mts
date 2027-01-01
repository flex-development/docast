/**
 * @file Type Tests - heading
 * @module docast/content/tests/unit-d/heading
 */

import type { PhrasingContentMap } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../heading.mts'

describe('unit-d:content/heading', () => {
  describe('HeadingContent', () => {
    it('should equal HeadingContentMap[keyof HeadingContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.HeadingContentMap
      type Expect = TestSubject.HeadingContentMap[K]

      // Expect
      expectTypeOf<TestSubject.HeadingContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('HeadingContentMap', () => {
    it('should extend PhrasingContentMap', () => {
      expectTypeOf<TestSubject.HeadingContentMap>()
        .toExtend<PhrasingContentMap>()
    })
  })
})
