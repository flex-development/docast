/**
 * @file Type Tests - headingLine
 * @module docast/content/tests/unit-d/headingLine
 */

import type NodeObject from '#tests/types/node-object'
import type { LineSuffix } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../heading-line.mts'

describe('unit-d:content/headingLine', () => {
  describe('HeadingLineContent', () => {
    it('should equal HeadingLineContentMap[keyof HeadingLineContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.HeadingLineContentMap
      type Expect = TestSubject.HeadingLineContentMap[K]

      // Expect
      expectTypeOf<TestSubject.HeadingLineContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('HeadingLineContentMap', () => {
    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.HeadingLineContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })
  })
})
