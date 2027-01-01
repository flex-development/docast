/**
 * @file Type Tests - summary
 * @module docast/content/tests/unit-d/summary
 */

import type {
  BlockContentMap,
  DefinitionContentMap,
  FrontmatterContentMap,
  PhrasingContentMap
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../summary.mts'

describe('unit-d:content/summary', () => {
  describe('SummaryContent', () => {
    it('should equal SummaryContentMap[keyof SummaryContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.SummaryContentMap
      type Expect = TestSubject.SummaryContentMap[K]

      // Expect
      expectTypeOf<TestSubject.SummaryContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('SummaryContentMap', () => {
    it('should extend BlockContentMap', () => {
      expectTypeOf<TestSubject.SummaryContentMap>()
        .toExtend<BlockContentMap>()
    })

    it('should extend DefinitionContentMap', () => {
      expectTypeOf<TestSubject.SummaryContentMap>()
        .toExtend<DefinitionContentMap>()
    })

    it('should extend FrontmatterContentMap', () => {
      expectTypeOf<TestSubject.SummaryContentMap>()
        .toExtend<FrontmatterContentMap>()
    })

    it('should extend PhrasingContentMap', () => {
      expectTypeOf<TestSubject.SummaryContentMap>()
        .toExtend<PhrasingContentMap>()
    })
  })
})
