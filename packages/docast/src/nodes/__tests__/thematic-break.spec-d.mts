/**
 * @file Type Tests - ThematicBreak
 * @module docast/nodes/tests/unit-d/ThematicBreak
 */

import type {
  Data,
  Parent,
  ThematicBreakContent,
  ThematicBreakSequence
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../thematic-break.mts'

describe('unit-d:nodes/ThematicBreak', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.ThematicBreakData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [ThematicBreakSequence, ...ThematicBreakContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[ThematicBreakSequence, ...ThematicBreakContent[]]>()
  })

  it('should match [data?: ThematicBreakData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "thematicBreak"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'thematicBreak'>()
  })

  describe('ThematicBreakData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
